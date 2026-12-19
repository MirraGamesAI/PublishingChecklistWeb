### F. PDF Builder (Depends on: A3 | Est: 1h 25m)

### Context and Approach

`Tools/PrintPDF/build.mjs` parses the unified `2.x` grammar (bold IDs, automation markers, platform prefixes, `##` sections) and renders 2 documents. The new set is 36 documents in the per-file grammar, one PDF per checklist file per language (`Question 6`). `F1` runs in parallel with scopes `B`-`E` against the validator fixtures; `F2` waits for the real files and the `3.0.0` changelog row that supplies the cover version.

- [ ] F1. Rewrite the builder for the per-file grammar (Depends on: A3 | Tier: Middle | Effort: High | Est: 60m)
  - Context: Reuses `Tools/Common/parse-checklist.mjs` so the builder and validator never disagree on grammar; print layout, fonts, and brand stay as in `2.x`.
  - Scope & Entry: `Scope: Tools/PrintPDF/`, `Entry: Tools/PrintPDF/build.mjs`, `Tools/PrintPDF/README.md`
  - Action: Replace the built-in parser with the shared one; discover every `.md` file under `Checklists/<Language>/`; write `Tools/PrintPDF/Output/<Language>/<name>.html` and `.pdf`; render the cover (brand, title, version from `CHANGELOG.md`, `Checked on` date, counts per tag, legend, section contents), tags as chips, reference numbers as links into `Sources`, `Note:` and `Unity:` hints, `Good to know`, and `Sources` with printed URLs; remove automation markers and the platform tag table.
  - Verify: `node Tools/PrintPDF/build.mjs Tools/ValidateChecklists/Fixtures/valid-english.md --output <scratch>` exits `0`, writes 1 HTML and 1 PDF whose largest `/Count` is `>= 2`, and prints `0` warnings.

- [ ] F2. Build and inspect all 36 PDFs (Depends on: F1, E1, E2, E3, E4, E5, G2 | Tier: Middle | Effort: Medium | Est: 25m)
  - Context: Output is ignored by git, so this task is the visual gate; PDF pages cannot be rasterized on this machine, so inspection uses the generated HTML at the 180 mm print width.
  - Scope & Entry: `Scope: Tools/PrintPDF/Output/`, `Entry: Tools/PrintPDF/Output/` (git-ignored build output)
  - Action: Run the default build; take headless Chrome screenshots at `680 px` width of 2 covers and 2 inner pages per language, covering the longest and the shortest checklist.
  - Verify: `node Tools/PrintPDF/build.mjs` exits `0` and writes 36 PDFs, 8 of 8 screenshots show `0` clipped or overlapping text, and every cover reads version `3.0.0`.
