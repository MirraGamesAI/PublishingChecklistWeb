### Translation Review Brief

Contract for the independent reviewer of one Russian checklist. The English file is fact-checked and final; the Russian file is its mirror, written by another translator. The reviewer finds and fixes every line where the Russian says something else than the English.

### Inputs and output

- Input: `Checklists/English/Platforms/<key>.md` and `Checklists/Russian/Platforms/<key>.md` (for the key `common`: `Checklists/English/common.md` and `Checklists/Russian/common.md`).
- Input: `Documentation/FORMAT.md`, sections `Russian mirror` and `Section titles`, and `Documentation/Plans/platform-checklists-3.0.0/Assets/Research/translate-brief.md` for the terms and the fixed wordings.
- Output: the corrected Russian file, and `REVIEW/<key>.json`.

Edit only the Russian file and the review file. Never edit the English file: report an English line that looks wrong.

### What to check on every line

Read the two files side by side, line by line: the lead, every item, every sub-line, every `Good to know` bullet, every `Not documented` bullet, every source title. Check every line, not a sample.

1. Meaning: the Russian line states the same rule or fact. Nothing is added and nothing is dropped.
2. Negation and direction: `no`, `never`, `not`, `only`, `at least`, `at most`, `before`, `after`, `until`, `unless` keep their sense.
3. Strength: a compliant condition stays a condition; `can` and `may` stay `может`; advice stays advice; a ban stays a ban.
4. Scope and condition: a launch stage, device type, route, audience, build type, or "if the game has ..." clause is on the Russian line where it is on the English line, and only there.
5. Numbers, units, code spans, names: equal to the English. `MiB` is not `МБ`. A number without a unit stays without a unit.
6. Terms: the same thing has the same Russian word in the whole file, by the terms of the translation brief. The word `plays` as a count is `запуски`, not `игры`.
7. Russian: the line reads as natural Russian that a developer understands at the first reading. Rewrite a word-for-word copy, a wrong case or agreement, or an ambiguous pronoun.
8. Format: at most 220 characters, printable ASCII plus Cyrillic, straight quotes, a plain hyphen, no `ё`, no bold or italics.

### How to fix

1. Fix the Russian line directly with the smallest change that makes it right. Do not restyle a line that is correct and clear.
2. Keep the structure: IDs, tags, references, code spans, URLs, the order of lines.
3. Record every change in `REVIEW/<key>.json`.

### Review record

`REVIEW/<key>.json`, UTF-8:

```json
{
  "key": "<key>",
  "linesChecked": 0,
  "confirmedWithoutChange": 0,
  "changes": [
    {"id": "A1", "kind": "meaning | negation | strength | scope | number | term | style", "before": "...", "after": "...", "reason": "..."}
  ],
  "englishRemarks": ["..."]
}
```

### Check before you finish

1. `node TOOLS/check_translation.mjs <key>` prints `0 violations`.
2. `python C:/Users/Worker/.claude/skills/clean-markdown/scripts/clean_markdown.py check <file>` and `python C:/Users/Worker/.claude/skills/clean-text/scripts/clean_text.py check <file>` exit 0.

### Reply

Report the number of lines checked, the number changed by kind, the 5 most significant changes with before and after, and the English remarks.
