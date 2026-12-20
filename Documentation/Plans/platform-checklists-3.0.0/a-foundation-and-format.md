### A. Foundation and Format Contract (Independent | Est: 1h 45m)

### Context and Approach

Scope `A` locks every contract the later waves consume: reachable official sources per platform, the checklist grammar, the shared parser plus validator, and the `2.0.3` items re-keyed by platform as claims to test. `A1` probes the one external assumption disk cannot prove: each platform's official rules are readable without a login. `A1`, `A2`, and `A4` are write-disjoint and start together; `A3` follows `A2`.

- [x] A1. Probe official sources for 17 platforms (Independent | Tier: Middle | Effort: Medium | Est: 20m)
  - Context: A reachability probe ran on 2026-12-19 during planning, at the user's request to learn which platforms lack public documentation; its per-platform findings are in the hub `### Notes`. GamePix rules are private and readable only through the user's signed-in tab at `my.gamepix.com`. The result decides which sources enter the `Manual Download Queue`.
  - Scope & Entry: `Scope: Documentation/Plans/platform-checklists-3.0.0/Assets/Research/`, `Entry: Documentation/Plans/platform-checklists-3.0.0/Assets/Research/seed-urls.json` (new), `.gitignore`
  - Action: Persist the probe as JSON: per platform every official URL with `status` (`reachable`, `image-only`, `private-signed-in`, `login-gated`, `not-found`, `blocked`), `language`, and `title`, plus the topics with no public page; add `Documentation/Plans/platform-checklists-3.0.0/Assets/Private/` to `.gitignore` for text captured from signed-in sessions; re-fetch any URL the probe did not reach.
  - Verify: `seed-urls.json` parses as JSON with 17 platform keys plus `common`, each holding `>= 1` URL with `status: reachable`, `private-signed-in`, or an explicit `login-gated` entry (`0` empty keys), and `git check-ignore` matches a file under `Assets/Private/`.

- [x] A2. Write the checklist format specification (Independent | Tier: Top | Effort: Medium | Est: 25m)
  - Context: Locks the grammar chosen in `Question 2`, `Question 3`, and `Question 5` so authors, translators, the validator, and the PDF builder share one contract; replaces the editing rules in `README.md` and the grammar notes in `Tools/PrintPDF/README.md`.
  - Scope & Entry: `Scope: Documentation/`, `Entry: Documentation/FORMAT.md` (new)
  - Action: Specify the title line, lead, `Checked on` line, lettered topic sections with the optional `(If used)` suffix, the item line (checkbox, permanent ID, one backticked tag, text, bracketed reference numbers), the tag set (`Required`, `Recommended`, `Practice`) with Russian equivalents, `Note:` and `Unity:` sub-lines, `### Good to know` fact bullets, `### Sources` numbered links, the `<= 220`-character item bound, reference and parity rules, and the file-key table for 17 platforms.
  - Verify: `clean_markdown.py check Documentation/FORMAT.md` and `clean_text.py check Documentation/FORMAT.md` exit `0`, and the sample block embedded in the file equals `Tools/ValidateChecklists/Fixtures/valid-english.md` once `A3` lands (`0` validator errors).

- [x] A3. Build shared parser and checklist validator (Depends on: A2 | Tier: Middle | Effort: High | Est: 45m)
  - Context: Turns the provenance promise into a machine gate: no sourced item ships without a reference, no reference without a source, no Russian file drifts from English. `F1` reuses the parser.
  - Scope & Entry: `Scope: Tools/`, `Entry: Tools/Common/parse-checklist.mjs` (new), `Tools/ValidateChecklists/validate.mjs` (new), `Tools/ValidateChecklists/README.md` (new), `Tools/ValidateChecklists/Fixtures/` (new)
  - Action: Node `>= 18`, ES modules, `0` dependencies. `parseChecklist(markdown, language)` returns `{ title, checkedOn, sections, facts, sources }`. Validator modes: default grammar and provenance rules, `--parity` (English against Russian: same files, IDs, tags, references, source URLs), `--fact-checks` (every sourced item ID and source URL appears in the platform report on a `Verified` or `Needs Qualification` row). Output `path:line: [rule] message`; exit `0` clean, `1` violations, `2` error.
  - Verify: `node Tools/ValidateChecklists/validate.mjs --self-test` exits `0`, with fixtures proving exit `1` on each of 7 cases: missing reference on a `Required` item, reference on a `Practice` item, orphan source, unresolved reference, duplicate ID, Russian file missing an item, item over 220 characters.

- [x] A4. Re-key 2.0.3 items by platform as claims (Independent | Tier: Low | Effort: Low | Est: 15m)
  - Context: The 219 items of `2.0.3` are inputs to verify, never facts. Research agents receive only the items naming their platform; items naming no platform seed `common`.
  - Scope & Entry: `Scope: Documentation/Plans/platform-checklists-3.0.0/Assets/Research/`, `Entry: Documentation/Plans/platform-checklists-3.0.0/Assets/Research/legacy-claims.json` (new)
  - Action: Scratch script parses `Markdown/publishing-checklist.md`; items with a platform prefix map to every named platform key, all others to `common`; each entry keeps the `2.0.3` ID, text, and hint lines.
  - Verify: The JSON holds 219 distinct item IDs with `0` unassigned, and per-platform counts equal the `grep` baseline (CrazyGames 12, YouTube Playables 13, GameDistribution 10, Poki 9, Yandex Games 9).
