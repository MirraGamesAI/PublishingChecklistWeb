#!/usr/bin/env node
// Checklist validator: grammar and provenance rules, English and Russian parity,
// and the mapping of every sourced item to a fact-check report row.
// Usage: node Tools/ValidateChecklists/validate.mjs [--root DIR] [--parity] [--fact-checks] [--all] [--self-test]
// Exit codes: 0 clean, 1 violations, 2 error.

import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  COMMON_KEY,
  ITEM_TEXT_LIMIT,
  LANGUAGES,
  PLATFORM_KEYS,
  PLATFORM_NAMES,
  parseChecklist,
  textLength,
} from '../Common/parse-checklist.mjs';

const TOOL_DIRECTORY = dirname(fileURLToPath(import.meta.url));
const REPOSITORY_ROOT = resolve(TOOL_DIRECTORY, '..', '..');
const ACCEPTED_VERDICTS = new Set(['Verified', 'Needs Qualification']);

function readText(path) {
  return readFileSync(path, 'utf8').replace(/^\uFEFF/, '');
}

function isAscending(numbers) {
  return numbers.every((value, index) => index === 0 || value > numbers[index - 1]);
}

/**
 * Grammar and provenance rules for one parsed checklist.
 * @returns {{ line: number, rule: string, message: string }[]}
 */
export function validateChecklist(checklist, key, platformNames = PLATFORM_NAMES) {
  const violations = checklist.problems.map((problem) => ({ ...problem }));
  const report = (line, rule, message) => violations.push({ line, rule, message });

  if (checklist.title === null) report(1, 'title', 'the file has no ### title');
  if (key === COMMON_KEY && checklist.title !== null && !checklist.isCommon) {
    report(1, 'title', 'the common checklist must use the common title');
  }
  if (key !== COMMON_KEY && checklist.name !== null && checklist.name !== platformNames[key]) {
    report(1, 'title', `title names '${checklist.name}', expected '${platformNames[key]}'`);
  }
  if (key !== COMMON_KEY && checklist.isCommon) report(1, 'title', 'a platform file uses the common title');
  if (checklist.checkedOn === null) report(1, 'missing-checked-on', 'the lead has no checked-on line');
  if (checklist.lead.length === 0) report(1, 'missing-lead', 'the lead paragraph is missing');
  if (checklist.sections.length === 0) report(1, 'empty-checklist', 'the file has no sections');

  const sourceNumbers = new Set(checklist.sources.map((source) => source.number));
  const usedReferences = new Set();
  const checkReferences = (line, references) => {
    if (!isAscending(references)) report(line, 'reference-order', 'references must ascend without repeats');
    for (const reference of references) {
      usedReferences.add(reference);
      if (!sourceNumbers.has(reference)) {
        report(line, 'unresolved-reference', `reference [${reference}] has no entry in the sources`);
      }
    }
  };
  const checkText = (line, text, what) => {
    if (textLength(text) > ITEM_TEXT_LIMIT) {
      report(line, 'item-too-long', `${what} is ${textLength(text)} characters, limit ${ITEM_TEXT_LIMIT}`);
    }
    if (!text.endsWith('.')) report(line, 'text-end', `${what} must end with a period`);
  };

  const seenIds = new Set();
  checklist.sections.forEach((section, index) => {
    const expectedLetter = String.fromCharCode(65 + index);
    if (section.letter !== expectedLetter) {
      report(section.line, 'section-order', `section letter '${section.letter}', expected '${expectedLetter}'`);
    }
    if (section.canonicalTitle === null) {
      report(section.line, 'unknown-section', `section title '${section.title}' is not in the vocabulary`);
    }
    if (section.items.length === 0) report(section.line, 'empty-section', 'the section has no items');
    let previousNumber = 0;
    for (const item of section.items) {
      if (seenIds.has(item.id)) report(item.line, 'duplicate-id', `item ID '${item.id}' is used twice`);
      seenIds.add(item.id);
      if (item.letter !== section.letter) {
        report(item.line, 'id-section-mismatch', `item '${item.id}' sits in section '${section.letter}'`);
      }
      if (item.number <= previousNumber) report(item.line, 'id-order', `item '${item.id}' is out of order`);
      previousNumber = Math.max(previousNumber, item.number);
      checkText(item.line, item.text, `item '${item.id}'`);
      checkReferences(item.line, item.references);
      const noteReferenceCount = item.notes.reduce((sum, note) => sum + note.references.length, 0);
      if (item.tag === 'practice' && item.references.length + noteReferenceCount > 0) {
        report(item.line, 'practice-reference', `practice item '${item.id}' carries a reference`);
      }
      if ((item.tag === 'required' || item.tag === 'recommended') && item.references.length === 0) {
        report(item.line, 'missing-reference', `${item.tag} item '${item.id}' has no reference`);
      }
      for (const note of item.notes) {
        checkText(note.line, note.text, `sub-line of '${item.id}'`);
        checkReferences(note.line, note.references);
      }
    }
  });

  for (const fact of checklist.facts) {
    checkText(fact.line, fact.text, 'fact');
    checkReferences(fact.line, fact.references);
    if (fact.references.length === 0) report(fact.line, 'missing-reference', 'fact has no reference');
  }
  for (const gap of checklist.gaps) {
    checkText(gap.line, gap.text, 'gap');
    if (gap.references.length > 0) report(gap.line, 'gap-reference', 'a not-documented bullet carries a reference');
  }

  const seenUrls = new Set();
  checklist.sources.forEach((source, index) => {
    if (source.number !== index + 1) {
      report(source.line, 'source-numbering', `source number ${source.number}, expected ${index + 1}`);
    }
    if (!source.url.startsWith('https://')) report(source.line, 'source-url', 'source URLs use https');
    if (seenUrls.has(source.url)) report(source.line, 'duplicate-source', `source URL repeats: ${source.url}`);
    seenUrls.add(source.url);
    if (!usedReferences.has(source.number)) {
      report(source.line, 'orphan-source', `source ${source.number} is never referenced`);
    }
  });

  return violations.sort((left, right) => left.line - right.line);
}

/**
 * Parity of a Russian checklist against its English master.
 * @returns {{ line: number, rule: string, message: string }[]} Lines refer to the Russian file.
 */
export function compareParity(english, russian) {
  const violations = [];
  const report = (line, message) => violations.push({ line, rule: 'parity', message });
  const sameList = (left, right) => left.length === right.length && left.every((value, index) => value === right[index]);

  if (english.checkedOn !== russian.checkedOn) report(1, 'the checked-on dates differ');
  if (english.isCommon !== russian.isCommon || english.name !== russian.name) report(1, 'the titles name different checklists');

  if (english.sections.length !== russian.sections.length) {
    report(1, `sections: ${russian.sections.length}, English has ${english.sections.length}`);
  }
  english.sections.forEach((section, index) => {
    const mirror = russian.sections[index];
    if (!mirror) return;
    if (section.letter !== mirror.letter || section.isConditional !== mirror.isConditional) {
      report(mirror.line, `section '${mirror.letter}' differs from English '${section.letter}' in letter or condition`);
    }
    if (section.canonicalTitle !== mirror.canonicalTitle) {
      report(mirror.line, `section '${mirror.letter}' title does not translate '${section.title}'`);
    }
    const mirrorItems = new Map(mirror.items.map((item) => [item.id, item]));
    const englishIds = section.items.map((item) => item.id);
    if (!sameList(englishIds, mirror.items.map((item) => item.id))) {
      const missing = englishIds.filter((id) => !mirrorItems.has(id));
      const extra = mirror.items.map((item) => item.id).filter((id) => !englishIds.includes(id));
      report(mirror.line, `section '${mirror.letter}' items differ: missing [${missing.join(', ')}], extra [${extra.join(', ')}]`);
    }
    for (const item of section.items) {
      const twin = mirrorItems.get(item.id);
      if (!twin) continue;
      if (item.tag !== twin.tag) report(twin.line, `item '${item.id}' tag differs from English`);
      if (!sameList(item.references, twin.references)) report(twin.line, `item '${item.id}' references differ from English`);
      const kinds = (notes) => notes.map((note) => `${note.kind}[${note.references.join(',')}]`);
      if (!sameList(kinds(item.notes), kinds(twin.notes))) report(twin.line, `item '${item.id}' sub-lines differ from English`);
    }
  });

  const referenceLists = (entries) => entries.map((entry) => entry.references.join(','));
  if (!sameList(referenceLists(english.facts), referenceLists(russian.facts))) {
    report(russian.facts[0]?.line ?? 1, 'facts differ from English in count or references');
  }
  if (english.gaps.length !== russian.gaps.length) {
    report(russian.gaps[0]?.line ?? 1, 'not-documented bullets differ from English in count');
  }
  const sourceKeys = (sources) => sources.map((source) => `${source.number} ${source.url} ${[...source.notes].sort().join('+')}`);
  if (!sameList(sourceKeys(english.sources), sourceKeys(russian.sources))) {
    report(russian.sources[0]?.line ?? 1, 'sources differ from English in number, URL, or note');
  }
  return violations;
}

function splitTableRow(line) {
  if (!line.startsWith('|')) return null;
  return line.replace(/^\|/, '').replace(/\|\s*$/, '').split(/(?<!\\)\|/).map((cell) => cell.trim());
}

/** Read the claim ledger and the checklist mapping of one fact-check report. */
export function parseFactCheckReport(markdown) {
  const claims = new Map();
  const mapping = new Map();
  let heading = '';
  markdown.replace(/\r\n?/g, '\n').split('\n').forEach((line, index) => {
    const headingMatch = /^### (.+)$/.exec(line);
    if (headingMatch) {
      heading = headingMatch[1];
      return;
    }
    const cells = splitTableRow(line);
    if (!cells || cells.every((cell) => /^:?-{3,}:?$/.test(cell))) return;
    const first = cells[0].replace(/`/g, '');
    if (heading === 'Claim Verification Ledger' && cells.length === 6 && /^C[1-9]\d*$/.test(first)) {
      claims.set(first, {
        line: index + 1,
        verdict: cells[2].replace(/`/g, ''),
        urls: [...cells[5].matchAll(/https?:\/\/[^\s)]+/g)].map((match) => match[0]),
      });
    } else if (heading === 'Checklist Mapping' && cells.length === 2 && first !== 'Item') {
      mapping.set(first, { line: index + 1, claims: cells[1].replace(/`/g, '').split(',').map((id) => id.trim()).filter(Boolean) });
    }
  });
  return { claims, mapping };
}

/**
 * Every sourced item and fact maps to accepted report rows that cite the same source URLs.
 * @returns {{ line: number, rule: string, message: string }[]} Lines refer to the checklist.
 */
export function compareFactCheck(checklist, report) {
  const violations = [];
  const fail = (line, message) => violations.push({ line, rule: 'fact-check', message });
  const urlOf = new Map(checklist.sources.map((source) => [source.number, source.url]));
  const used = new Set();

  const checkEntry = (label, line, references) => {
    const entry = report.mapping.get(label);
    if (references.length === 0) {
      if (entry) fail(line, `'${label}' has no reference but is mapped in the report`);
      return;
    }
    if (!entry || entry.claims.length === 0) {
      fail(line, `'${label}' has no row in the report's checklist mapping`);
      return;
    }
    used.add(label);
    const provenUrls = new Set();
    for (const claimId of entry.claims) {
      const claim = report.claims.get(claimId);
      if (!claim) fail(line, `'${label}' maps to '${claimId}', which is not in the ledger`);
      else if (!ACCEPTED_VERDICTS.has(claim.verdict)) fail(line, `'${label}' maps to '${claimId}' with verdict '${claim.verdict}'`);
      else claim.urls.forEach((url) => provenUrls.add(url));
    }
    for (const reference of references) {
      const url = urlOf.get(reference);
      if (url && !provenUrls.has(url)) fail(line, `'${label}' cites [${reference}], but no mapped claim cites ${url}`);
    }
  };

  for (const section of checklist.sections) {
    for (const item of section.items) {
      const references = [...new Set([...item.references, ...item.notes.flatMap((note) => note.references)])];
      checkEntry(item.id, item.line, references);
    }
  }
  checklist.facts.forEach((fact, index) => checkEntry(`Fact ${index + 1}`, fact.line, fact.references));
  for (const label of report.mapping.keys()) {
    if (!used.has(label)) fail(1, `the report maps '${label}', which is not a sourced entry of the checklist`);
  }
  return violations;
}

function discoverChecklists(root, language) {
  const folder = join(root, 'Checklists', language);
  const found = [];
  if (!existsSync(folder)) return found;
  const commonPath = join(folder, `${COMMON_KEY}.md`);
  if (existsSync(commonPath)) found.push({ key: COMMON_KEY, path: commonPath });
  const platformFolder = join(folder, 'Platforms');
  if (existsSync(platformFolder)) {
    for (const name of readdirSync(platformFolder).sort()) {
      if (name.endsWith('.md')) found.push({ key: name.slice(0, -3), path: join(platformFolder, name) });
    }
  }
  return found;
}

function runValidation(root, options) {
  const output = [];
  const emit = (path, violation) => output.push(`${relative(root, path).replace(/\\/g, '/')}:${violation.line}: [${violation.rule}] ${violation.message}`);
  const parsed = { English: new Map(), Russian: new Map() };
  let fileCount = 0;

  for (const language of Object.keys(LANGUAGES)) {
    for (const { key, path } of discoverChecklists(root, language)) {
      fileCount += 1;
      if (key !== COMMON_KEY && !PLATFORM_KEYS.includes(key)) {
        emit(path, { line: 1, rule: 'unknown-file', message: `'${key}' is not a platform file key` });
        continue;
      }
      const checklist = parseChecklist(readText(path), language);
      parsed[language].set(key, { path, checklist });
      validateChecklist(checklist, key).forEach((violation) => emit(path, violation));
    }
  }
  if (fileCount === 0) throw new Error(`no checklist files under ${join(root, 'Checklists')}`);

  if (options.parity) {
    for (const [key, { path, checklist }] of parsed.English) {
      const mirror = parsed.Russian.get(key);
      if (!mirror) emit(path, { line: 1, rule: 'parity', message: 'the Russian file is missing' });
      else compareParity(checklist, mirror.checklist).forEach((violation) => emit(mirror.path, violation));
    }
    for (const [key, { path }] of parsed.Russian) {
      if (!parsed.English.has(key)) emit(path, { line: 1, rule: 'parity', message: 'the English file is missing' });
    }
  }

  if (options.factChecks) {
    for (const [key, { path, checklist }] of parsed.English) {
      const reportPath = join(root, 'Documentation', 'FactChecks', `${key}-fact-check.md`);
      if (!existsSync(reportPath)) {
        emit(path, { line: 1, rule: 'fact-check', message: `report Documentation/FactChecks/${key}-fact-check.md is missing` });
        continue;
      }
      compareFactCheck(checklist, parseFactCheckReport(readText(reportPath))).forEach((violation) => emit(path, violation));
    }
  }

  output.forEach((line) => console.log(line));
  console.log(`checked ${fileCount} files: ${output.length} violations`);
  return output.length === 0 ? 0 : 1;
}

function runSelfTest() {
  const fixtures = join(TOOL_DIRECTORY, 'Fixtures');
  const load = (name) => readText(join(fixtures, name));
  const rulesOf = (violations) => [...new Set(violations.map((violation) => violation.rule))];
  const failures = [];
  const expect = (name, condition, detail) => {
    console.log(`${condition ? 'pass' : 'FAIL'} ${name}`);
    if (!condition) failures.push(`${name}: ${detail}`);
  };
  const key = 'example-games';
  const names = { 'example-games': 'Example Games' };

  const english = parseChecklist(load('valid-english.md'), 'English');
  const russian = parseChecklist(load('valid-russian.md'), 'Russian');
  const report = parseFactCheckReport(load('valid-fact-check.md'));
  let found = validateChecklist(english, key, names);
  expect('valid English fixture is clean', found.length === 0, JSON.stringify(found));
  found = validateChecklist(russian, key, names);
  expect('valid Russian fixture is clean', found.length === 0, JSON.stringify(found));
  found = compareParity(english, russian);
  expect('valid fixtures are in parity', found.length === 0, JSON.stringify(found));
  found = compareFactCheck(english, report);
  expect('valid fixture maps to its report', found.length === 0, JSON.stringify(found));

  const failing = [
    ['missing-reference.md', 'missing-reference'],
    ['practice-reference.md', 'practice-reference'],
    ['orphan-source.md', 'orphan-source'],
    ['unresolved-reference.md', 'unresolved-reference'],
    ['duplicate-id.md', 'duplicate-id, id-order'],
    ['item-too-long.md', 'item-too-long'],
  ];
  for (const [name, expected] of failing) {
    const rules = rulesOf(validateChecklist(parseChecklist(load(name), 'English'), key, names)).sort().join(', ');
    expect(`${name} raises [${expected}]`, rules === expected, `got [${rules}]`);
  }
  found = compareParity(english, parseChecklist(load('russian-missing-item.md'), 'Russian'));
  expect('russian-missing-item.md raises [parity]', found.some((violation) => violation.message.includes('missing [A3]')), JSON.stringify(found));
  found = compareFactCheck(english, parseFactCheckReport(load('rejected-fact-check.md')));
  expect('rejected-fact-check.md raises [fact-check]', found.length === 2, JSON.stringify(found));

  const specification = readText(join(REPOSITORY_ROOT, 'Documentation', 'FORMAT.md')).replace(/\r\n?/g, '\n');
  const samples = [...specification.matchAll(/```markdown\n([\s\S]*?)```/g)].map((match) => match[1]);
  expect('FORMAT.md English sample equals valid-english.md', samples[0] === load('valid-english.md').replace(/\r\n?/g, '\n'), 'sample 1 differs');
  expect('FORMAT.md Russian sample equals valid-russian.md', samples[1] === load('valid-russian.md').replace(/\r\n?/g, '\n'), 'sample 2 differs');

  failures.forEach((failure) => console.log(failure));
  console.log(`self-test: ${failures.length} failures`);
  return failures.length === 0 ? 0 : 1;
}

function main(argv) {
  const options = { root: REPOSITORY_ROOT, parity: false, factChecks: false, selfTest: false };
  for (let index = 0; index < argv.length; index += 1) {
    const argument = argv[index];
    if (argument === '--parity') options.parity = true;
    else if (argument === '--fact-checks') options.factChecks = true;
    else if (argument === '--all') options.parity = options.factChecks = true;
    else if (argument === '--self-test') options.selfTest = true;
    else if (argument === '--root' && argv[index + 1]) options.root = resolve(argv[(index += 1)]);
    else throw new Error(`unknown argument '${argument}'`);
  }
  return options.selfTest ? runSelfTest() : runValidation(options.root, options);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    process.exitCode = main(process.argv.slice(2));
  } catch (error) {
    console.error(`error: ${error.message}`);
    process.exitCode = 2;
  }
}
