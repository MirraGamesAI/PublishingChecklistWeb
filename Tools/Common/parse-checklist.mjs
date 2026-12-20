// Shared checklist grammar: one parser for the validator and the PDF builder.
// The grammar is specified in Documentation/FORMAT.md. Node >= 18, 0 dependencies.

export const ITEM_TEXT_LIMIT = 220;

// File keys of the platform checklists, in file-name order.
export const PLATFORM_KEYS = [
  'coolmath-games',
  'crazygames',
  'gamedistribution',
  'gamemonetize',
  'gamepix',
  'kongregate',
  'lagged',
  'odnoklassniki',
  'pikabu-games',
  'playgama',
  'poki',
  'portal-games',
  'vkontakte',
  'wg-playground',
  'y8',
  'yandex-games',
  'youtube-playables',
];

export const COMMON_KEY = 'common';

// Display names used in checklist titles, identical in both languages.
export const PLATFORM_NAMES = {
  'coolmath-games': 'Coolmath Games',
  'crazygames': 'CrazyGames',
  'gamedistribution': 'GameDistribution',
  'gamemonetize': 'GameMonetize',
  'gamepix': 'GamePix',
  'kongregate': 'Kongregate',
  'lagged': 'Lagged',
  'odnoklassniki': 'OK',
  'pikabu-games': 'Pikabu Games',
  'playgama': 'Playgama',
  'poki': 'Poki',
  'portal-games': 'Portal Games',
  'vkontakte': 'VK',
  'wg-playground': 'WG Playground',
  'y8': 'Y8',
  'yandex-games': 'Yandex Games',
  'youtube-playables': 'YouTube Playables',
};

// Section titles: English, Russian. A checklist uses any subset, in any order.
export const SECTION_TITLES = [
  ['Build', 'Сборка'],
  ['Loading and performance', 'Загрузка и производительность'],
  ['Browser behavior', 'Поведение в браузере'],
  ['SDK integration', 'Интеграция SDK'],
  ['Game events', 'Игровые события'],
  ['Ads', 'Реклама'],
  ['Purchases', 'Покупки'],
  ['Saves and accounts', 'Сохранения и аккаунты'],
  ['Controls', 'Управление'],
  ['Screen and interface', 'Экран и интерфейс'],
  ['Localization', 'Локализация'],
  ['Audio and pause', 'Звук и пауза'],
  ['Social features', 'Социальные функции'],
  ['Multiplayer', 'Мультиплеер'],
  ['Content', 'Контент'],
  ['Links and branding', 'Ссылки и брендинг'],
  ['Store page', 'Страница игры'],
  ['Submission and review', 'Отправка и проверка'],
  ['Testing', 'Тестирование'],
];

export const LANGUAGES = {
  English: {
    code: 'en',
    platformTitle: /^(.+) Checklist$/,
    commonTitle: 'Common Checklist',
    checkedOn: /^Checked on (\d{4}-\d{2}-\d{2})\.$/,
    tags: { Required: 'required', Recommended: 'recommended', Practice: 'practice' },
    conditionalSuffix: 'If used',
    noteLabels: { Note: 'note', Unity: 'unity' },
    factsTitle: 'Good to know',
    gapsTitle: 'Not documented',
    sourcesTitle: 'Sources',
    sourceNotes: { 'login required': 'login', 'in Russian': 'russian' },
    sectionTitles: new Map(SECTION_TITLES.map(([english]) => [english, english])),
  },
  Russian: {
    code: 'ru',
    platformTitle: /^Чек-лист (.+)$/,
    commonTitle: 'Общий чек-лист',
    checkedOn: /^Проверено (\d{4}-\d{2}-\d{2})\.$/,
    tags: { 'Обязательно': 'required', 'Рекомендуется': 'recommended', 'Практика': 'practice' },
    conditionalSuffix: 'Если есть',
    noteLabels: { 'Примечание': 'note', Unity: 'unity' },
    factsTitle: 'Полезно знать',
    gapsTitle: 'Не описано в документации',
    sourcesTitle: 'Источники',
    sourceNotes: { 'нужен вход': 'login', 'на русском': 'russian' },
    sectionTitles: new Map(SECTION_TITLES.map(([english, russian]) => [russian, english])),
  },
};

const HEADING = /^### (.+)$/;
const SECTION_HEADING = /^([A-Z])\. (.+)$/;
const ITEM = /^- \[ \] ([A-Z])([1-9]\d*)\. `([^`]+)` (.+)$/;
const CHECKED_ITEM = /^- \[[^ ]\] /;
const NOTE = /^ {2}- ([^:]+): (.+)$/;
const BULLET = /^- (.+)$/;
const SOURCE = /^([1-9]\d*)\. \[(.+?)\]\((https?:\/\/[^\s)]+)\)(?: \(([^()]+)\))?$/;
const TRAILING_REFERENCES = /^(.*\S) \[(\d+(?:, \d+)*)\]$/;

const STAGES = { lead: 0, sections: 1, facts: 2, gaps: 3, sources: 4 };

function splitReferences(text) {
  const match = TRAILING_REFERENCES.exec(text);
  if (!match) return { text, references: [] };
  return { text: match[1], references: match[2].split(', ').map(Number) };
}

/**
 * Parse one checklist file.
 *
 * Never throws on malformed input: every line the grammar rejects is reported in `problems`
 * as `{ line, rule, message }` with a 1-based line number.
 *
 * @param {string} markdown File content, LF or CRLF.
 * @param {'English'|'Russian'} language Key of LANGUAGES.
 * @returns {{ title: string|null, name: string|null, isCommon: boolean, lead: string[],
 *   checkedOn: string|null, sections: object[], facts: object[], gaps: object[],
 *   sources: object[], problems: object[] }}
 */
export function parseChecklist(markdown, language) {
  const rules = LANGUAGES[language];
  if (!rules) throw new Error(`unknown language '${language}'`);

  const result = {
    title: null,
    name: null,
    isCommon: false,
    lead: [],
    checkedOn: null,
    sections: [],
    facts: [],
    gaps: [],
    sources: [],
    problems: [],
  };
  const report = (line, rule, message) => result.problems.push({ line, rule, message });

  let stage = STAGES.lead;
  let section = null;
  let item = null;
  const lines = markdown.replace(/\r\n?/g, '\n').split('\n');

  lines.forEach((rawLine, index) => {
    const lineNumber = index + 1;
    const line = rawLine.replace(/[ \t]+$/, '');
    if (line === '') return;

    const heading = HEADING.exec(line);
    if (heading) {
      const text = heading[1];
      item = null;
      if (result.title === null) {
        result.title = text;
        if (text === rules.commonTitle) {
          result.isCommon = true;
        } else {
          const platform = rules.platformTitle.exec(text);
          if (platform) result.name = platform[1];
          else report(lineNumber, 'title', `title '${text}' does not match the ${language} title form`);
        }
        return;
      }
      let nextStage;
      if (text === rules.factsTitle) nextStage = STAGES.facts;
      else if (text === rules.gapsTitle) nextStage = STAGES.gaps;
      else if (text === rules.sourcesTitle) nextStage = STAGES.sources;
      else if (SECTION_HEADING.test(text)) nextStage = STAGES.sections;
      else {
        report(lineNumber, 'grammar', `unknown heading '${text}'`);
        return;
      }
      if (nextStage < stage || (nextStage === stage && nextStage !== STAGES.sections)) {
        report(lineNumber, 'structure', `heading '${text}' is out of order or repeated`);
      }
      stage = nextStage;
      section = null;
      if (nextStage === STAGES.sections) {
        const [, letter, rest] = SECTION_HEADING.exec(text);
        const suffix = ` (${rules.conditionalSuffix})`;
        const isConditional = rest.endsWith(suffix);
        const title = isConditional ? rest.slice(0, -suffix.length) : rest;
        section = {
          letter,
          title,
          canonicalTitle: rules.sectionTitles.get(title) ?? null,
          isConditional,
          line: lineNumber,
          items: [],
        };
        result.sections.push(section);
      }
      return;
    }

    if (result.title === null) {
      report(lineNumber, 'title', 'the file must open with a ### title');
      return;
    }

    if (stage === STAGES.lead) {
      const checked = rules.checkedOn.exec(line);
      if (checked) {
        if (result.checkedOn !== null) report(lineNumber, 'structure', 'more than one checked-on line');
        result.checkedOn = checked[1];
      } else if (/^[-#|>]/.test(line) || /^\s/.test(rawLine)) {
        report(lineNumber, 'grammar', 'the lead holds plain paragraphs only');
      } else {
        result.lead.push(line);
      }
      return;
    }

    if (stage === STAGES.sections) {
      const itemMatch = ITEM.exec(line);
      if (itemMatch) {
        const [, letter, number, tagText, rest] = itemMatch;
        const { text, references } = splitReferences(rest);
        const tag = Object.hasOwn(rules.tags, tagText) ? rules.tags[tagText] : null;
        if (tag === null) report(lineNumber, 'unknown-tag', `unknown tag '${tagText}'`);
        item = {
          id: `${letter}${number}`,
          letter,
          number: Number(number),
          tag,
          tagText,
          text,
          references,
          notes: [],
          line: lineNumber,
        };
        section.items.push(item);
        return;
      }
      const noteMatch = NOTE.exec(line);
      if (noteMatch) {
        const [, label, rest] = noteMatch;
        const kind = Object.hasOwn(rules.noteLabels, label) ? rules.noteLabels[label] : null;
        if (kind === null) {
          report(lineNumber, 'grammar', `unknown sub-line label '${label}'`);
        } else if (item === null) {
          report(lineNumber, 'grammar', 'a sub-line must follow an item');
        } else {
          const { text, references } = splitReferences(rest);
          item.notes.push({ kind, label, text, references, line: lineNumber });
        }
        return;
      }
      if (CHECKED_ITEM.test(line)) report(lineNumber, 'checked-box', 'checkboxes are stored unchecked');
      else report(lineNumber, 'grammar', 'expected an item or a sub-line');
      return;
    }

    if (stage === STAGES.facts || stage === STAGES.gaps) {
      const bullet = BULLET.exec(line);
      if (!bullet || /^- \[.\] /.test(line)) {
        report(lineNumber, 'grammar', 'expected a plain bullet');
        return;
      }
      const { text, references } = splitReferences(bullet[1]);
      const target = stage === STAGES.facts ? result.facts : result.gaps;
      target.push({ text, references, line: lineNumber });
      return;
    }

    const source = SOURCE.exec(line);
    if (!source) {
      report(lineNumber, 'grammar', 'expected a numbered source link');
      return;
    }
    const [, number, title, url, noteText] = source;
    const notes = [];
    for (const note of noteText ? noteText.split(', ') : []) {
      if (Object.hasOwn(rules.sourceNotes, note)) notes.push(rules.sourceNotes[note]);
      else report(lineNumber, 'grammar', `unknown source note '${note}'`);
    }
    result.sources.push({ number: Number(number), title, url, notes, line: lineNumber });
  });

  return result;
}

/** Count user-perceived length in code points, the unit of ITEM_TEXT_LIMIT. */
export function textLength(text) {
  return [...text].length;
}
