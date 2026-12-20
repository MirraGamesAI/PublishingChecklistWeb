### Checklist Translation Brief

Contract for the agent that writes the Russian mirror of one English checklist. The English file is fact-checked and final. The Russian file says the same thing, line for line.

### Inputs and output

- Input: `Checklists/English/Platforms/<key>.md`, or `Checklists/English/common.md` for the key `common`.
- Input: `Documentation/FORMAT.md`. Read its sections `Russian mirror`, `Section titles`, and `Russian sample` before writing.
- Input: `ACCEPTED/<key>.json`, only for the list `sources`: the field `originalTitle` of a source in the language `ru` is the page's own Russian title.
- Output: `Checklists/Russian/Platforms/<key>.md`, or `Checklists/Russian/common.md`. UTF-8, LF line endings, a final newline.

Edit no other file and run no git command.

### What stays identical

1. Structure: the same sections in the same order, the same item IDs, the same number and order of sub-lines, facts, not-documented bullets, and sources.
2. Tags by the table in `Documentation/FORMAT.md`: `Required` is `Обязательно`, `Recommended` is `Рекомендуется`, `Practice` is `Практика`. The section suffix ` (If used)` is ` (Если есть)`. `Note:` is `Примечание:`; `Unity:` stays `Unity:`.
3. Reference numbers, source numbers, source URLs, and the checked-on date.
4. Every code span, byte for byte: the text between backticks is never translated or changed.
5. Every number and unit value. Write units in Russian where a Russian form exists (`МБ`, `КБ`, `ГБ`, `секунд`, `пикселей`); keep `MiB`, `px`, `fps`, and currency codes as they are. Write `1500`, not `1,500`; write decimals as in English only inside code spans, otherwise with a comma.
6. Platform, product, and company names stay in Latin script: Yandex Games, CrazyGames, Unity, WebGL, GamePush.

### How to translate

1. Translate the meaning, not the words: a Russian developer reads the line once and knows what to check. State the compliant condition in the present tense, as the English does: "Игра встает на паузу и выключает звук, пока идет реклама."
2. Keep each line as brief as the English line, at most 220 characters. Add no fact, drop no fact, and keep every condition and scope word (launch stage, device type, route, audience).
3. Use these terms: platform is `площадка`; build is `сборка`; interstitial ad is `межстраничная реклама`; rewarded ad is `реклама за вознаграждение`; sticky banner is `стики-баннер`; ad blocker is `блокировщик рекламы`; in-game purchases are `внутриигровые покупки`; saves are `сохранения`; cloud saves are `облачные сохранения`; leaderboard is `таблица лидеров`; fullscreen is `полноэкранный режим`; tab is `вкладка`; loading screen is `экран загрузки`; store page is `страница игры`; submission is `отправка на проверку`; review is `проверка` or `модерация` as the platform calls it; revenue share is `доля дохода`; payout is `выплата`.
4. Fixed wordings: a revenue share of 50% is `50% дохода`, never `50% доли дохода`; `email` stays `email`; a name with no settled Russian form stays in Latin script (`Google Publisher Policies`, `AdSense`, `DMCA`, `QA`). Keep the strength of every verb: `can` and `may` are `может`, `request` is `запросить` and not `получить`, `is advised` is `рекомендуется`, `never` stays `никогда` or `не`.
5. In `common.md` the count sub-line `Note: stated by <N> of 17 platforms, mandatory on <M>.` is exactly `Примечание: указано на <N> из 17 площадок, обязательно на <M>.`
6. The title is `### Чек-лист <Platform>` with the platform name unchanged, or `### Общий чек-лист`. The checked-on line is `Проверено YYYY-MM-DD.` The sentence "Use it together with the common checklist." is "Используйте вместе с общим чек-листом."
7. Sources: a source in the language `ru` takes its own Russian title from `originalTitle`, shortened to the page name where it is long; every other source gets a short Russian description of the page that keeps product names in Latin script. Notes: ` (login required)` is ` (нужен вход)`, ` (in Russian)` is ` (на русском)`, both together are ` (нужен вход, на русском)`. A title holds no square brackets.
8. Characters: printable ASCII and Cyrillic letters only. Straight quotes `"`, a plain hyphen `-`, three dots `...`. No guillemets, no long dashes, no numero sign, no non-breaking spaces. Write `е` where a word allows both `е` and `ё`.
9. No bold, no italics.
10. A file above 100 items is written in 2 to 4 parts: write the first part with the Write tool, then append each next part to the end of the file; never leave a part unfinished.

### Check before you finish

1. Run `node TOOLS/check_translation.mjs <key>` and fix the Russian file until it prints `0 violations`. It checks the grammar, the parity with English, the code spans, the numbers, and the characters. Fix a number or code-span violation by correcting the Russian line; never edit the English file.
2. Run `python C:/Users/Worker/.claude/skills/clean-markdown/scripts/clean_markdown.py check <file>` and `python C:/Users/Worker/.claude/skills/clean-text/scripts/clean_text.py check <file>`; both exit 0.
3. Mandatory: reread the whole Russian file against the English file, item by item, and fix every line where the meaning, a condition, a negation, or the strength differs, or where the Russian reads like a word-for-word copy. Then run the checks again.

### Reply

Report the counts the check tool prints and any English line that was unclear or looked wrong. Do not fix the English file; report instead.
