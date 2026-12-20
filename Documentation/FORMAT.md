### Checklist Format

Grammar of every file under `Checklists/`. `Tools/Common/parse-checklist.mjs` implements it, `Tools/ValidateChecklists/validate.mjs` enforces it, and `Tools/PrintPDF/build.mjs` renders it. A file that breaks a rule below fails validation.

### Files

- `Checklists/English/common.md`: engine and browser rules for any Unity WebGL game, rules that most platforms state and none contradicts, and engineering practice.
- `Checklists/English/Platforms/<key>.md`: one platform, complete on its own official sources. Values are never merged, averaged, or aligned across platforms.
- `Checklists/Russian/`: the same tree, mirrored item for item.
- `Documentation/FactChecks/<key>-fact-check.md`: the proof behind every sourced line of `<key>.md`, with `common` as the key of the common checklist.

| Key | Platform |
| --- | --- |
| `coolmath-games` | Coolmath Games |
| `crazygames` | CrazyGames |
| `gamedistribution` | GameDistribution |
| `gamemonetize` | GameMonetize |
| `gamepix` | GamePix |
| `kongregate` | Kongregate |
| `lagged` | Lagged |
| `odnoklassniki` | OK |
| `pikabu-games` | Pikabu Games |
| `playgama` | Playgama |
| `poki` | Poki |
| `portal-games` | Portal Games |
| `vkontakte` | VK |
| `wg-playground` | WG Playground |
| `y8` | Y8 |
| `yandex-games` | Yandex Games |
| `youtube-playables` | YouTube Playables |

### File structure

Parts appear in this order; only `###` headings are used.

1. Title: `### <Platform> Checklist`, or `### Common Checklist`.
2. Lead: 1 or more plain paragraphs.
3. Checked-on line: `Checked on YYYY-MM-DD.`, the date the sources were last read.
4. Sections: `### <Letter>. <Title>`, lettered `A`, `B`, `C` without gaps. A section that applies only when the game has the feature ends with ` (If used)`. Titles come from the vocabulary below.
5. `### Good to know`: facts that are not checks, such as review time or revenue share. Omitted when empty.
6. `### Not documented`: topics the platform's official pages do not cover. Omitted when empty.
7. `### Sources`: numbered links. Omitted only when the file has 0 references.

### Items

```text
- [ ] <Letter><Number>. `<Tag>` <Text ending with a period.> [<reference>, <reference>]
```

- ID: the section letter plus a number that rises within the section. IDs are permanent from `3.0.0`: a removed item retires its ID, a new item takes the next free number.
- Checkbox: stored unchecked.
- Tag: exactly 1 per item, in backticks.
- Text: 1 brief checkable statement of at most 220 characters, with the exact value and unit the source gives.
- References: numbers of entries in `### Sources`, ascending, at the end of the line.

| Tag | Meaning | References |
| --- | --- | --- |
| `Required` | An official source states it as mandatory, forbidden, or a rejection reason. | 1 or more |
| `Recommended` | An official source advises it or calls it optional. | 1 or more |
| `Practice` | No official source of this platform states it; kept from publishing experience. | 0 |

### Sub-lines

An item may carry comment lines, indented by 2 spaces, each at most 220 characters and ending with a period.

- `Note:` a condition, exception, or measurement detail.
- `Unity:` how to satisfy the item in Unity.

A sub-line may end with references. A `Practice` item and its sub-lines carry 0 references.

### Closing sections

- `### Good to know`: plain bullets, each ending with 1 or more references.
- `### Not documented`: plain bullets with 0 references. Each names a topic to confirm with the platform manager.
- `### Sources`: `<Number>. [<Title>](<https URL>)`, numbered from 1 without gaps, each URL once, each entry referenced at least once. An optional note follows in parentheses: `login required` for a page behind a sign-in, `in Russian` for a page with no English version, or both separated by a comma.

### Common checklist

`common.md` holds only what applies on every platform, in 3 kinds of lines. A value that differs per platform never appears in it.

1. Engine and browser rules, sourced from the Unity Manual, web specifications, and browser vendor documentation. `Required` marks a hard technical limit or a failure the source documents; `Recommended` marks what the source advises.
2. Cross-platform rules, stated by at least 9 of the 17 platforms and contradicted by none. The item cites the page of every platform counted, and its first sub-line is `Note: stated by <N> of 17 platforms, mandatory on <M>.` The tag is `Required` when `M` is 9 or more, otherwise `Recommended`. A platform counts when its page states the rule itself or a wider rule that fully contains it; a narrower case, a different rule on the same topic, a rule that only follows by implication, and a description of what the platform does are not counted. Pikabu Games counts when both of its routes state the rule, and is mandatory when both require it. A rule stated by fewer than 9 platforms stays only in the files of those platforms.
3. `Practice` rules: engineering practice that no source states.

### Section titles

| English | Russian |
| --- | --- |
| Build | Сборка |
| Loading and performance | Загрузка и производительность |
| Browser behavior | Поведение в браузере |
| SDK integration | Интеграция SDK |
| Game events | Игровые события |
| Ads | Реклама |
| Purchases | Покупки |
| Saves and accounts | Сохранения и аккаунты |
| Controls | Управление |
| Screen and interface | Экран и интерфейс |
| Localization | Локализация |
| Audio and pause | Звук и пауза |
| Social features | Социальные функции |
| Multiplayer | Мультиплеер |
| Content | Контент |
| Links and branding | Ссылки и брендинг |
| Store page | Страница игры |
| Submission and review | Отправка и проверка |
| Testing | Тестирование |

A checklist uses any subset in any order. A new title is added to this table and to `SECTION_TITLES` in the parser in the same change.

### Provenance

1. Sources are official only: the platform's documentation, help center, policy files, terms, and SDK repositories. `common.md` cites engine and browser primary sources and, for a cross-platform rule, the official page of every platform counted.
2. Every `Required` item, `Recommended` item, and fact maps to 1 or more rows of the `### Claim Verification Ledger` in the platform's fact-check report, each with the verdict `Verified` or `Needs Qualification`. A `Contradicted` or `Unverified` row backs nothing.
3. The report section `### Checklist Mapping` holds the map: a 2-column table of `Item` (an item ID, or `Fact <N>` for the N-th fact) and `Claims` (ledger IDs).
4. Each source a line cites appears as a URL in the evidence of a claim mapped to that line.
5. Checklists and reports paraphrase their sources. A page behind a sign-in is cited by title and URL with the note `login required`.

### Russian mirror

English is the fact-checked master. The Russian file keeps the same sections, item IDs, tags, references, sub-line kinds, fact count, not-documented count, source numbers, source URLs, and checked-on date. Section letters, item IDs, and platform names stay in Latin script.

| English | Russian |
| --- | --- |
| `### <Platform> Checklist` | `### Чек-лист <Platform>` |
| `### Common Checklist` | `### Общий чек-лист` |
| `Checked on YYYY-MM-DD.` | `Проверено YYYY-MM-DD.` |
| `Required` | `Обязательно` |
| `Recommended` | `Рекомендуется` |
| `Practice` | `Практика` |
| `(If used)` | `(Если есть)` |
| `Note:` | `Примечание:` |
| `Note: stated by <N> of 17 platforms, mandatory on <M>.` | `Примечание: указано на <N> из 17 площадок, обязательно на <M>.` |
| `Unity:` | `Unity:` |
| `### Good to know` | `### Полезно знать` |
| `### Not documented` | `### Не описано в документации` |
| `### Sources` | `### Источники` |
| `(login required)` | `(нужен вход)` |
| `(in Russian)` | `(на русском)` |

### English sample

```markdown
### Example Games Checklist

Requirements of Example Games for a Unity WebGL game. Use it together with the common checklist.

Checked on 2026-12-19.

### A. Build

- [ ] A1. `Required` The initial download is 50 MB or less. [1]
- [ ] A2. `Recommended` The game is playable within 20 seconds of the first load. [1, 2]
  - Note: measured with an empty cache.
  - Unity: use Brotli compression and move late content to Addressables.
- [ ] A3. `Practice` The build runs from a subfolder, with no absolute URLs.

### B. Purchases (If used)

- [ ] B1. `Required` Every purchase goes through the platform SDK. [2]

### Good to know

- Review takes about 5 working days. [3]

### Not documented

- Maximum total build size.

### Sources

1. [Technical requirements](https://docs.example.com/requirements/technical/)
2. [SDK guide](https://docs.example.com/sdk/)
3. [Submission](https://docs.example.com/submit/) (login required)
```

### Russian sample

```markdown
### Чек-лист Example Games

Требования Example Games к игре на Unity WebGL. Используйте вместе с общим чек-листом.

Проверено 2026-12-19.

### A. Сборка

- [ ] A1. `Обязательно` Первая загрузка не больше 50 МБ. [1]
- [ ] A2. `Рекомендуется` В игру можно играть через 20 секунд после первой загрузки. [1, 2]
  - Примечание: измеряется с пустым кешем.
  - Unity: включите сжатие Brotli и вынесите поздний контент в Addressables.
- [ ] A3. `Практика` Сборка работает из подпапки, без абсолютных URL.

### B. Покупки (Если есть)

- [ ] B1. `Обязательно` Все покупки проходят через SDK платформы. [2]

### Полезно знать

- Проверка занимает около 5 рабочих дней. [3]

### Не описано в документации

- Максимальный полный размер сборки.

### Источники

1. [Technical requirements](https://docs.example.com/requirements/technical/)
2. [SDK guide](https://docs.example.com/sdk/)
3. [Submission](https://docs.example.com/submit/) (нужен вход)
```

### Validation

```text
node Tools/ValidateChecklists/validate.mjs
node Tools/ValidateChecklists/validate.mjs --parity
node Tools/ValidateChecklists/validate.mjs --fact-checks
node Tools/ValidateChecklists/validate.mjs --self-test
```

Exit code `0` is clean, `1` reports violations as `path:line: [rule] message`, and `2` is an error. Both samples above equal `Tools/ValidateChecklists/Fixtures/valid-english.md` and `valid-russian.md`; the self-test fails when they drift.
