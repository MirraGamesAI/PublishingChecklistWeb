### About ValidateChecklists

Validator for the checklist files under `Checklists/`. It enforces the grammar in [FORMAT.md](../../Documentation/FORMAT.md) through the shared parser `Tools/Common/parse-checklist.mjs`. Node.js 18 or newer, 0 dependencies.

### Usage

```text
node Tools/ValidateChecklists/validate.mjs [--root DIR] [--parity] [--fact-checks] [--all] [--self-test]
```

| Option | Check |
| --- | --- |
| none | Grammar and provenance rules of every checklist in both languages. |
| `--parity` | Adds English against Russian: same files, sections, item IDs, tags, references, sub-lines, facts, and sources. |
| `--fact-checks` | Adds English against `Documentation/FactChecks/`: every sourced item and fact maps to accepted ledger rows that cite the same source URLs. |
| `--all` | Both additions. |
| `--root DIR` | Validates another tree that holds `Checklists/` and `Documentation/FactChecks/`. |
| `--self-test` | Runs the fixtures and compares the samples in `FORMAT.md` with them. |

Output is one line per violation, `path:line: [rule] message`, then a summary. Exit code `0` is clean, `1` means violations, `2` means an error such as a missing `Checklists/` tree.

### Rules

| Rule | Violation |
| --- | --- |
| `title`, `missing-lead`, `missing-checked-on` | The opening lines are missing or name another checklist. |
| `grammar`, `structure`, `checked-box`, `unknown-tag` | A line or heading the grammar does not allow. |
| `section-order`, `unknown-section`, `empty-section`, `empty-checklist` | Section letters with gaps, a title outside the vocabulary, or no items. |
| `duplicate-id`, `id-order`, `id-section-mismatch` | Item IDs that repeat, fall, or carry another section's letter. |
| `item-too-long`, `text-end` | A line over 220 characters or without a closing period. |
| `missing-reference` | A `Required` item, `Recommended` item, or fact without a reference. |
| `practice-reference`, `gap-reference` | A `Practice` item or a not-documented bullet with a reference. |
| `unresolved-reference`, `reference-order` | A reference without a source, or references out of order. |
| `orphan-source`, `duplicate-source`, `source-numbering`, `source-url` | A source nobody cites, a repeated URL, a numbering gap, or a non-https URL. |
| `unknown-file` | A platform file whose name is not a known key. |
| `parity` | The Russian file differs from the English master. |
| `fact-check` | A sourced line without accepted proof in its report. |

### Fixtures

`Fixtures/valid-english.md`, `valid-russian.md`, and `valid-fact-check.md` pass every mode. Each other fixture breaks exactly one contract and must fail with the rule its name states.
