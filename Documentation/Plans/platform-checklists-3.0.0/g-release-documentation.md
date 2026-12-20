### G. Release Documentation (Depends on: D6 | Est: 1h 05m)

### Context and Approach

Closes the major version: the unified files leave the repository, the README becomes the hub for 36 checklists and 18 fact-check reports, and the changelog records the breaking change. `G2` starts after `D6` so `F2` can print the version; `G1` waits for the Russian files it links.

- [x] G1. Replace the unified files and rewrite the README (Depends on: E1, E2, E3, E4, E5 | Tier: Middle | Effort: Medium | Est: 30m)
  - Context: `repository_workflow.py check` reports 3 errors on the `2.0.3` README (non-`H3` heading, missing `### License`, missing `LICENSE.md`); `Question 8` fixed the license as all rights reserved, owner `MirraGames`. `line_endings.py check` fails while `.gitattributes` has no eol rule, so each machine's `core.autocrlf` decides checkouts.
  - Scope & Entry: `Scope: repository root`, `Entry: README.md`, `LICENSE.md` (new), `.gitattributes` (new), `Markdown/` (deleted)
  - Action: `git rm -r Markdown`; rewrite `README.md` in the `repository-workflow` section order with a `180-195`-character lead, a table of 18 checklists linking the English file, the Russian file, and the fact-check report, how to read tags and references, editing rules pointing to `Documentation/FORMAT.md`, validator and PDF commands, and `### License`; add `LICENSE.md` from the private template with year 2026; run `line_endings.py init` to add the LF eol rule.
  - Verify: `repository_workflow.py check` prints `0` errors, `line_endings.py check` exits `0`, 54 of 54 table links resolve to existing files, and `git grep -n "Markdown/publishing-checklist"` returns `0` matches outside `Documentation/Changelogs/` and `Documentation/Plans/`.

- [x] G2. Write the 3.0.0 changelog (Depends on: D6 | Tier: Low | Effort: Low | Est: 15m)
  - Context: The first version row of `CHANGELOG.md` supplies the PDF cover version.
  - Scope & Entry: `Scope: Documentation/Changelogs/`, `Entry: CHANGELOG.md`, `Documentation/Changelogs/PublishingChecklistWebGL-3.0.0.md` (new)
  - Action: Add the `3.0.0` row at the top of the table and the leaf file with `### What's new` (per-platform checklists, 4 new platforms, source references, fact-check reports, validator) and `### Important` (unified checklist removed, every item ID changed, paths moved from `Markdown/` to `Checklists/`).
  - Verify: `repository_workflow.py check` reports changelog parity with `0` errors and the first version row reads `3.0.0`.

- [x] G3. Run final gates and close the plan (Depends on: G1, G2, F2 | Tier: Middle | Effort: Medium | Est: 20m)
  - Context: Last task before delivery; it also updates the session memory notes that the split supersedes and offers pruning of the research ledgers.
  - Scope & Entry: `Scope: Documentation/Plans/platform-checklists-3.0.0/`, `Entry: Documentation/Plans/platform-checklists-3.0.0/README.md`
  - Action: Run every checker on every touched file, commit the remaining steps on the branch, set the hub to `Complete`, offer `Assets/` pruning, and offer the queued out-of-scope findings.
  - Verify: `clean_markdown.py check`, `clean_text.py check`, `encode_text.py check`, `line_endings.py check`, `fact_check.py check --strict Documentation/FactChecks`, the validator in its 3 modes, and `solve_together.py check` all exit `0`, and the hub reads `Complete (31/31 tasks complete)`.
