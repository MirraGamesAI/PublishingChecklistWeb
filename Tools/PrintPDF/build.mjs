#!/usr/bin/env node
// Renders checklist files into print-ready HTML pages and A4 PDFs with headless Chrome or Edge.
// Usage: node Tools/PrintPDF/build.mjs [checklist.md ...] [--language English|Russian] [--output DIR]
// With no file it builds every checklist under Checklists/<Language>/ into Output/<Language>/ next to this script.
// Exit codes: 0 built, 1 a document failed or no browser was found, 2 bad arguments.

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { LANGUAGES, parseChecklist } from '../Common/parse-checklist.mjs';

const BRAND = 'Mirra Games';
const SCRIPT_DIRECTORY = path.dirname(fileURLToPath(import.meta.url));
const REPOSITORY_DIRECTORY = path.resolve(SCRIPT_DIRECTORY, '..', '..');
const CHECKLIST_DIRECTORY = path.join(REPOSITORY_DIRECTORY, 'Checklists');
const CHANGELOG_PATH = path.join(REPOSITORY_DIRECTORY, 'CHANGELOG.md');
const LOGO_PATH = path.join(SCRIPT_DIRECTORY, 'Assets', 'MirraGames.png');
const DEFAULT_OUTPUT = path.join(SCRIPT_DIRECTORY, 'Output');
const BROWSER_TIMEOUT_MILLISECONDS = 120000;
const PARALLEL_BROWSERS = 4;
const TAG_ORDER = ['required', 'recommended', 'practice'];

/** Interface text per language. The checklist file supplies everything else. */
const STRINGS = {
  English: {
    locale: 'en-GB',
    version: 'Version',
    checkedOn: 'Checked on',
    howToRead: 'How to read',
    sections: 'Sections',
    checkForms: { one: 'check', other: 'checks' },
    sectionForms: { one: 'section', other: 'sections' },
    tags: { required: 'Required', recommended: 'Recommended', practice: 'Practice' },
    legend: {
      required: 'An official source states it as mandatory, forbidden, or a rejection reason.',
      recommended: 'An official source advises it or calls it optional.',
      practice: 'No official source states it; kept from publishing experience.',
    },
    references: 'A number in brackets points to the entry in Sources that states the rule.',
    sourceNotes: { login: 'login required', russian: 'in Russian' },
  },
  Russian: {
    locale: 'ru-RU',
    version: 'Версия',
    checkedOn: 'Проверено',
    howToRead: 'Как читать',
    sections: 'Разделы',
    checkForms: { one: 'проверка', few: 'проверки', many: 'проверок', other: 'проверки' },
    sectionForms: { one: 'раздел', few: 'раздела', many: 'разделов', other: 'раздела' },
    tags: { required: 'Обязательно', recommended: 'Рекомендуется', practice: 'Практика' },
    legend: {
      required: 'Официальный источник называет это обязательным, запрещенным или причиной отказа.',
      recommended: 'Официальный источник советует это или называет необязательным.',
      practice: 'В официальных источниках этого нет; правило из опыта публикаций.',
    },
    references: 'Число в скобках указывает на запись в разделе "Источники", где это правило записано.',
    sourceNotes: { login: 'нужен вход', russian: 'на русском' },
  },
};

const BROWSER_CANDIDATES = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/microsoft-edge',
];

function escapeHtml(text) {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function escapeCssString(text) {
  return text.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
}

function formatCount(strings, count, forms) {
  const category = new Intl.PluralRules(strings.locale).select(count);
  return `${count} ${forms[category] ?? forms.other}`;
}

function formatDate(strings, isoDate) {
  const date = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return isoDate;
  return new Intl.DateTimeFormat(strings.locale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(date);
}

/** Converts the inline markdown a checklist line may hold: code spans. */
function renderInline(text) {
  return escapeHtml(text).replace(/`([^`]+)`/g, '<code>$1</code>');
}

function renderReferences(references) {
  if (references.length === 0) return '';
  return `<span class="references">${references.map((number) => `<a href="#source-${number}">${number}</a>`).join('')}</span>`;
}

function renderTag(tag, text) {
  return `<span class="tag tag-${tag}">${escapeHtml(text)}</span>`;
}

function renderItem(item) {
  const notes = item.notes
    .map((note) => `<p class="hint"><span class="hint-label hint-${note.kind}">${escapeHtml(note.label)}</span>${renderInline(note.text)}${renderReferences(note.references)}</p>`)
    .join('');
  return `<div class="item">
  <span class="box"></span>
  <span class="id">${item.id}</span>
  <div class="text"><p>${renderTag(item.tag ?? 'practice', item.tagText)}${renderInline(item.text)}${renderReferences(item.references)}</p>${notes}</div>
</div>`;
}

function renderConditional(rules) {
  return `<span class="conditional">${escapeHtml(rules.conditionalSuffix)}</span>`;
}

function renderSection(section, rules) {
  return `<section class="section" id="section-${section.letter.toLowerCase()}">
<h2><span class="letter">${section.letter}</span><span>${escapeHtml(section.title)}</span>${section.isConditional ? renderConditional(rules) : ''}</h2>
${section.items.map(renderItem).join('\n')}
</section>`;
}

function renderBullets(title, entries, className) {
  if (entries.length === 0) return '';
  return `<section class="section section-plain">
<h2><span>${escapeHtml(title)}</span></h2>
<ul class="${className}">${entries.map((entry) => `<li>${renderInline(entry.text)}${renderReferences(entry.references)}</li>`).join('')}</ul>
</section>`;
}

function renderSources(title, sources, strings) {
  if (sources.length === 0) return '';
  const entries = sources.map((source) => {
    const notes = source.notes.map((note) => `<span class="source-note">${escapeHtml(strings.sourceNotes[note])}</span>`).join('');
    return `<li id="source-${source.number}" value="${source.number}"><a href="${escapeHtml(source.url)}">${escapeHtml(source.title)}</a>${notes}<span class="url">${escapeHtml(source.url)}</span></li>`;
  });
  return `<section class="section section-plain">
<h2><span>${escapeHtml(title)}</span></h2>
<ol class="sources">${entries.join('')}</ol>
</section>`;
}

/** Reads the logo as a data URI, so the HTML stays self-contained. Returns an empty string if it is missing. */
function readLogo() {
  try {
    return `data:image/png;base64,${fs.readFileSync(LOGO_PATH).toString('base64')}`;
  } catch {
    console.warn(`Logo not found, building without it: ${LOGO_PATH}`);
    return '';
  }
}

/** Reads the version from the changelog index table: the first row that holds one. Returns an empty string if there is none. */
function readVersion() {
  try {
    const row = /^\|[^|\n]*\|\s*(\d+\.\d+\.\d+)\s*\|/m.exec(fs.readFileSync(CHANGELOG_PATH, 'utf8'));
    return row?.[1] ?? '';
  } catch {
    console.warn(`Changelog not found, building without a version: ${CHANGELOG_PATH}`);
    return '';
  }
}

function renderCover(checklist, language, branding) {
  const strings = STRINGS[language];
  const rules = LANGUAGES[language];
  const items = checklist.sections.flatMap((section) => section.items);
  const counts = Object.fromEntries(TAG_ORDER.map((tag) => [tag, items.filter((item) => item.tag === tag).length]));
  const meta = [
    branding.version ? `${strings.version} ${branding.version}` : '',
    formatCount(strings, items.length, strings.checkForms),
    formatCount(strings, checklist.sections.length, strings.sectionForms),
    checklist.checkedOn ? `${strings.checkedOn} ${formatDate(strings, checklist.checkedOn)}` : '',
  ].filter(Boolean);
  const legend = TAG_ORDER
    .map((tag) => `<li>${renderTag(tag, strings.tags[tag])}<span class="legend-count">${counts[tag]}</span><span>${escapeHtml(strings.legend[tag])}</span></li>`)
    .join('');
  const contents = checklist.sections
    .map((section) => `<a href="#section-${section.letter.toLowerCase()}"><span class="letter letter-small">${section.letter}</span><span class="contents-title">${escapeHtml(section.title)}${section.isConditional ? renderConditional(rules) : ''}</span><span class="contents-count">${section.items.length}</span></a>`)
    .join('');

  return `<header class="cover">
  ${branding.logo ? `<img class="logo" src="${branding.logo}" alt="${escapeHtml(BRAND)}">` : ''}
  <div class="brand">${escapeHtml(BRAND)}</div>
  <h1>${escapeHtml(checklist.title ?? '')}</h1>
  ${checklist.lead.map((line) => `<p class="lead">${renderInline(line)}</p>`).join('')}
  <div class="meta">${meta.map((entry) => `<span>${escapeHtml(entry)}</span>`).join('')}</div>
  <div class="cover-bottom">
    <div class="block-title">${escapeHtml(strings.howToRead)}</div>
    <ul class="legend">${legend}<li class="legend-references"><span class="references"><a>1</a></span><span>${escapeHtml(strings.references)}</span></li></ul>
    <div class="block-title">${escapeHtml(strings.sections)}</div>
    <nav class="contents" style="grid-template-rows: repeat(${Math.ceil(checklist.sections.length / 2)}, auto)">${contents}</nav>
  </div>
</header>`;
}

function renderStyles(title) {
  const footerFont = 'font: 500 7pt Inter, "Segoe UI", sans-serif; color: #8a94a2;';
  return `
@page {
  size: A4;
  margin: 16mm 15mm 17mm 15mm;
  @bottom-left { content: "${escapeCssString(BRAND)}"; ${footerFont} font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; }
  @bottom-center { content: "${escapeCssString(title)}"; ${footerFont} }
  @bottom-right { content: counter(page) " / " counter(pages); ${footerFont} }
}
@page :first {
  @bottom-center { content: none; }
}
:root {
  --ink: #1b2430;
  --body: #2f3a48;
  --muted: #6b7685;
  --line: #e6e9ee;
  --accent: #284b63;
  --accent-soft: #eaf0f4;
  --panel: #f5f7f9;
}
* { box-sizing: border-box; }
html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { margin: 0; background: #ffffff; color: var(--body); font-family: Inter, "Segoe UI", sans-serif; font-size: 9.4pt; line-height: 1.45; }
a { color: var(--accent); text-decoration: none; }
code { font-family: "JetBrains Mono", Consolas, monospace; font-size: 0.86em; background: var(--panel); border: 1px solid var(--line); border-radius: 4px; padding: 0 4px; color: var(--ink); overflow-wrap: anywhere; }

/* A minimum height keeps the contents at the page bottom, and lets an overlong cover flow onto a second page instead of overlapping the first section. */
.cover { min-height: 262mm; display: flex; flex-direction: column; break-after: page; }
/* The logo is a full square tile, so its left edge already lines up with the text; the corners are rounded here. */
.logo { display: block; width: 14mm; height: 14mm; margin: 0 0 6mm; border-radius: 3.2mm; }
.brand { font-size: 8pt; font-weight: 700; letter-spacing: 0.18em; text-transform: uppercase; color: var(--accent); }
h1 { margin: 8px 0 12px; font-size: 27pt; line-height: 1.08; letter-spacing: -0.025em; color: var(--ink); font-weight: 700; max-width: 160mm; }
.lead { margin: 0 0 6px; font-size: 10.5pt; line-height: 1.45; color: var(--body); max-width: 155mm; }
.meta { display: flex; flex-wrap: wrap; gap: 4px 13px; margin-top: 10px; font-size: 8.3pt; color: var(--muted); }
.meta span + span { padding-left: 13px; border-left: 1px solid var(--line); }
.cover-bottom { margin-top: auto; padding-top: 14px; }
.block-title { font-size: 7.5pt; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: var(--muted); margin: 0 0 8px; }
.legend { list-style: none; margin: 0 0 16px; padding: 10px 14px; background: var(--panel); border-radius: 10px; }
.legend li { display: grid; grid-template-columns: 114px 26px 1fr; align-items: baseline; font-size: 9.1pt; padding: 2px 0; }
.legend .tag { justify-self: start; }
.legend-count { color: var(--muted); font-size: 8pt; font-variant-numeric: tabular-nums; }
.legend-references { grid-template-columns: 140px 1fr !important; }
.legend-references .references { margin-left: 0; }
.contents { display: grid; grid-template-columns: repeat(2, 1fr); grid-auto-flow: column; gap: 0 22px; }
.contents a { display: flex; align-items: center; gap: 9px; padding: 4px 0; border-bottom: 1px solid var(--line); color: var(--ink); font-size: 9.5pt; }
.contents-title { flex: 1; }
.contents-count { color: var(--muted); font-size: 8pt; font-variant-numeric: tabular-nums; }

.section { margin: 0 0 16px; }
.section h2 { display: flex; align-items: center; gap: 10px; margin: 0 0 4px; padding: 10px 0 8px; border-bottom: 2px solid var(--accent); font-size: 13.5pt; font-weight: 700; color: var(--ink); letter-spacing: -0.01em; break-after: avoid; }
.letter { flex: none; width: 24px; height: 24px; border-radius: 6px; background: var(--accent); color: #ffffff; display: inline-flex; align-items: center; justify-content: center; font-size: 11pt; font-weight: 700; }
.letter-small { width: 18px; height: 18px; border-radius: 5px; font-size: 8pt; }
.conditional { display: inline-block; margin-left: 8px; padding: 0 7px; border: 1px solid #c3cad3; border-radius: 999px; color: var(--muted); font-size: 6.8pt; font-weight: 600; letter-spacing: 0.06em; line-height: 1.7; text-transform: uppercase; vertical-align: 1px; }
.section h2 .conditional { margin-left: 0; }
.item { display: grid; grid-template-columns: 12px 32px 1fr; column-gap: 9px; padding: 4px 0; border-bottom: 1px solid var(--line); break-inside: avoid; }
.box { width: 11px; height: 11px; margin-top: 2.5px; border: 1.4px solid #9aa5b1; border-radius: 3px; }
.id { font-size: 8.4pt; font-weight: 700; color: var(--accent); padding-top: 0.5px; font-variant-numeric: tabular-nums; }
.text p { margin: 0; }
.hint { margin-top: 3px !important; font-size: 8.2pt; color: var(--muted); }
.hint-label { display: inline-block; margin-right: 6px; padding: 0 5px; border-radius: 4px; background: var(--panel); color: var(--muted); font-size: 6.8pt; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; vertical-align: 1px; }
.hint-unity { background: var(--accent-soft); color: var(--accent); }
.tag { display: inline-block; margin-right: 6px; padding: 0 6px; border-radius: 4px; font-size: 6.8pt; font-weight: 700; letter-spacing: 0.05em; line-height: 1.65; text-transform: uppercase; white-space: nowrap; vertical-align: 1px; }
.tag-required { background: #fdeceb; color: #b42318; }
.tag-recommended { background: #e4eefb; color: #1f5fa8; }
.tag-practice { background: #eceff3; color: #475467; }
.references { margin-left: 5px; white-space: nowrap; }
.references a { display: inline-block; min-width: 13px; margin-right: 2px; padding: 0 3px; border: 1px solid #c9d3dc; border-radius: 4px; color: var(--accent); font-size: 6.8pt; font-weight: 600; line-height: 1.5; text-align: center; font-variant-numeric: tabular-nums; vertical-align: 1px; }

.section-plain h2 { border-bottom-color: var(--line); }
.facts, .gaps { margin: 6px 0 0; padding-left: 18px; }
.facts li, .gaps li { padding: 2px 0; break-inside: avoid; }
.gaps li { color: var(--muted); }
.sources { margin: 0; padding-left: 26px; }
.sources li { padding: 3px 0; break-inside: avoid; }
.sources .url { display: block; font-size: 7.8pt; color: var(--muted); word-break: break-all; }
.source-note { margin-left: 7px; padding: 0 6px; border: 1px solid #c3cad3; border-radius: 999px; color: var(--muted); font-size: 6.8pt; font-weight: 600; letter-spacing: 0.04em; text-transform: uppercase; vertical-align: 1px; }
`;
}

function renderDocument(checklist, language, branding) {
  const strings = STRINGS[language];
  const rules = LANGUAGES[language];
  const title = checklist.title ?? '';
  return `<!doctype html>
<html lang="${rules.code}">
<head>
<meta charset="utf-8">
<title>${escapeHtml(title)}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500&display=block" rel="stylesheet">
<style>${renderStyles(title)}</style>
</head>
<body>
${renderCover(checklist, language, branding)}
<main>
${checklist.sections.map((section) => renderSection(section, rules)).join('\n')}
${renderBullets(rules.factsTitle, checklist.facts, 'facts')}
${renderBullets(rules.gapsTitle, checklist.gaps, 'gaps')}
${renderSources(rules.sourcesTitle, checklist.sources, strings)}
</main>
</body>
</html>
`;
}

function findBrowser() {
  return BROWSER_CANDIDATES.find((candidate) => fs.existsSync(candidate)) ?? null;
}

/** Prints the HTML page to PDF in a throwaway browser profile, so a running browser is never touched. */
function printToPdf(browser, htmlPath, pdfPath) {
  const profileDirectory = fs.mkdtempSync(path.join(os.tmpdir(), 'checklist-pdf-'));
  const cleanUp = () => fs.rmSync(profileDirectory, { recursive: true, force: true, maxRetries: 3 });
  return new Promise((resolve, reject) => {
    let errorOutput = '';
    const child = spawn(browser, [
      '--headless=new',
      '--disable-gpu',
      '--no-first-run',
      '--no-default-browser-check',
      `--user-data-dir=${profileDirectory}`,
      '--no-pdf-header-footer',
      '--virtual-time-budget=20000',
      `--print-to-pdf=${pdfPath}`,
      pathToFileURL(htmlPath).href,
    ], { stdio: ['ignore', 'ignore', 'pipe'] });
    const timer = setTimeout(() => child.kill(), BROWSER_TIMEOUT_MILLISECONDS);
    child.stderr.on('data', (chunk) => { errorOutput += chunk; });
    child.on('error', (error) => {
      clearTimeout(timer);
      cleanUp();
      reject(error);
    });
    child.on('close', () => {
      clearTimeout(timer);
      cleanUp();
      if (fs.existsSync(pdfPath)) resolve();
      else reject(new Error(`The browser did not write ${pdfPath}:\n${errorOutput}`));
    });
  });
}

function listMarkdown(folder) {
  if (!fs.existsSync(folder)) return [];
  return fs.readdirSync(folder).filter((name) => name.endsWith('.md')).sort().map((name) => path.join(folder, name));
}

/** Every checklist of every language, each with the folder its output goes to. */
function discoverDocuments(output) {
  const documents = [];
  for (const language of Object.keys(LANGUAGES)) {
    const folder = path.join(CHECKLIST_DIRECTORY, language);
    for (const markdown of [...listMarkdown(folder), ...listMarkdown(path.join(folder, 'Platforms'))]) {
      documents.push({ markdown, language, output: path.join(output, language) });
    }
  }
  return documents;
}

function parseArguments(argumentList) {
  const options = { files: [], language: null, output: DEFAULT_OUTPUT };
  for (let index = 0; index < argumentList.length; index += 1) {
    const argument = argumentList[index];
    if (argument === '--language') options.language = argumentList[(index += 1)];
    else if (argument === '--output') options.output = path.resolve(argumentList[(index += 1)] ?? '');
    else if (argument.startsWith('--')) throw new Error(`Unknown option "${argument}".`);
    else options.files.push(path.resolve(argument));
  }
  if (options.language !== null && !(options.language in LANGUAGES)) {
    throw new Error(`Unknown language "${options.language}". Known: ${Object.keys(LANGUAGES).join(', ')}`);
  }
  return options;
}

/** Parses with the given language, or with no language given keeps the one whose rules fit the file best. */
function parseDocument(markdown, language) {
  if (language) return { language, checklist: parseChecklist(markdown, language) };
  return Object.keys(LANGUAGES)
    .map((candidate) => ({ language: candidate, checklist: parseChecklist(markdown, candidate) }))
    .reduce((best, next) => (next.checklist.problems.length < best.checklist.problems.length ? next : best));
}

async function buildDocument(document, browser, branding) {
  if (!fs.existsSync(document.markdown)) throw new Error(`Checklist file not found: ${document.markdown}`);
  const { language, checklist } = parseDocument(fs.readFileSync(document.markdown, 'utf8'), document.language);
  for (const problem of checklist.problems) {
    console.warn(`Warning: ${document.markdown}:${problem.line}: [${problem.rule}] ${problem.message}`);
  }
  fs.mkdirSync(document.output, { recursive: true });
  const baseName = path.basename(document.markdown, '.md');
  const htmlPath = path.join(document.output, `${baseName}.html`);
  const pdfPath = path.join(document.output, `${baseName}.pdf`);
  fs.writeFileSync(htmlPath, renderDocument(checklist, language, branding), 'utf8');
  if (!browser) {
    console.log(`HTML: ${htmlPath}`);
    return;
  }
  fs.rmSync(pdfPath, { force: true });
  await printToPdf(browser, htmlPath, pdfPath);
  console.log(`PDF: ${pdfPath}`);
}

async function main() {
  let options;
  try {
    options = parseArguments(process.argv.slice(2));
  } catch (error) {
    console.error(error.message);
    return 2;
  }
  const documents = options.files.length > 0
    ? options.files.map((markdown) => ({ markdown, language: options.language, output: options.output }))
    : discoverDocuments(options.output);
  if (documents.length === 0) {
    console.error(`No checklist files under ${CHECKLIST_DIRECTORY}.`);
    return 1;
  }

  const browser = findBrowser();
  const branding = { logo: readLogo(), version: readVersion() };
  let failed = false;
  const queue = [...documents];
  const worker = async () => {
    for (let document = queue.shift(); document; document = queue.shift()) {
      try {
        await buildDocument(document, browser, branding);
      } catch (error) {
        console.error(error.message);
        failed = true;
      }
    }
  };
  await Promise.all(Array.from({ length: Math.min(PARALLEL_BROWSERS, documents.length) }, worker));

  if (!browser) console.error('No Chrome or Edge found, so only HTML was written. Print it to PDF from any browser.');
  console.log(`built ${documents.length} documents`);
  return failed || !browser ? 1 : 0;
}

process.exitCode = await main();
