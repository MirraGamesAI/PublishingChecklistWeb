### D. English Checklists (Depends on: A3, C6 | Est: 3h 25m)

### Context and Approach

English is the fact-checked master. Authoring is the `fact-check` Step-2 remediation: each batch writes its checklists from the approved ledger rows, annotates every shipped row with its checklist item ID, and flips the report to `- Step Status: Remediation Applied`.

Authoring rules:

1. Only `Verified` and `Needs Qualification` rows become `Required` or `Recommended` items or `### Good to know` facts; a qualified row carries its qualifier in the item text or a `Note:` line. `Contradicted` and `Unverified` rows ship nothing.
2. `Practice` items come only from the unsourced rules approved at `C6` and carry `0` reference numbers.
3. Each platform file is complete on its own sources; values are never merged, averaged, or aligned with another platform.
4. Wording: brief points of one or two short sentences, `<= 220` characters; comments appear only as `Note:` or `Unity:` lines where a reader needs them.
5. Sections follow `Documentation/FORMAT.md`; a file carries only the topics its platform has rules for.

- [ ] D1. Author Yandex Games, CrazyGames, Poki, YouTube Playables (Depends on: A3, C6 | Tier: Top | Effort: High | Est: 35m)
  - Context: First batch; its wording sets the phrasing reused by later batches for shared ideas.
  - Scope & Entry: `Scope: Checklists/English/Platforms/`, `Entry: Checklists/English/Platforms/yandex-games.md` (new), `Checklists/English/Platforms/crazygames.md` (new), `Checklists/English/Platforms/poki.md` (new), `Checklists/English/Platforms/youtube-playables.md` (new)
  - Action: Write the 4 files under the authoring rules, then annotate and flip the 4 matching reports written by `C1`.
  - Verify: `node Tools/ValidateChecklists/validate.mjs Checklists/English --fact-checks Documentation/FactChecks` reports `0` violations on the 4 files, and `clean_markdown.py check` plus `clean_text.py check` exit `0` on them.

- [ ] D2. Author GameDistribution, GamePix, Playgama, Kongregate (Depends on: A3, C6 | Tier: Top | Effort: High | Est: 35m)
  - Context: Same contract as `D1` on the second batch.
  - Scope & Entry: `Scope: Checklists/English/Platforms/`, `Entry: Checklists/English/Platforms/gamedistribution.md` (new), `Checklists/English/Platforms/gamepix.md` (new), `Checklists/English/Platforms/playgama.md` (new), `Checklists/English/Platforms/kongregate.md` (new)
  - Action: Write the 4 files under the authoring rules, then annotate and flip the 4 matching reports written by `C2`.
  - Verify: `node Tools/ValidateChecklists/validate.mjs Checklists/English --fact-checks Documentation/FactChecks` reports `0` violations on the 4 files, and `clean_markdown.py check` plus `clean_text.py check` exit `0` on them.

- [ ] D3. Author VK, OK, Pikabu Games, Portal Games (Depends on: A3, C6 | Tier: Top | Effort: High | Est: 35m)
  - Context: Items are written in English from Russian-language sources; source link labels are English descriptions of the page.
  - Scope & Entry: `Scope: Checklists/English/Platforms/`, `Entry: Checklists/English/Platforms/vkontakte.md` (new), `Checklists/English/Platforms/odnoklassniki.md` (new), `Checklists/English/Platforms/pikabu-games.md` (new), `Checklists/English/Platforms/portal-games.md` (new)
  - Action: Write the 4 files under the authoring rules, then annotate and flip the 4 matching reports written by `C3`.
  - Verify: `node Tools/ValidateChecklists/validate.mjs Checklists/English --fact-checks Documentation/FactChecks` reports `0` violations on the 4 files, and `clean_markdown.py check` plus `clean_text.py check` exit `0` on them.

- [ ] D4. Author CoolMath Games, Y8, Lagged, WG Playground (Depends on: A3, C6 | Tier: Top | Effort: High | Est: 35m)
  - Context: Short files are correct here; the lead of each states that the platform publishes only part of its rules.
  - Scope & Entry: `Scope: Checklists/English/Platforms/`, `Entry: Checklists/English/Platforms/coolmath-games.md` (new), `Checklists/English/Platforms/y8.md` (new), `Checklists/English/Platforms/lagged.md` (new), `Checklists/English/Platforms/wg-playground.md` (new)
  - Action: Write the 4 files under the authoring rules, then annotate and flip the 4 matching reports written by `C4`.
  - Verify: `node Tools/ValidateChecklists/validate.mjs Checklists/English --fact-checks Documentation/FactChecks` reports `0` violations on the 4 files, and `clean_markdown.py check` plus `clean_text.py check` exit `0` on them.

- [ ] D5. Author GameMonetize and the common checklist (Depends on: A3, C6 | Tier: Top | Effort: High | Est: 35m)
  - Context: `common.md` holds general web and Unity WebGL engineering plus the cross-platform rules approved at `C6`; it repeats no platform-specific value.
  - Scope & Entry: `Scope: Checklists/English/`, `Entry: Checklists/English/Platforms/gamemonetize.md` (new), `Checklists/English/common.md` (new)
  - Action: Write the 2 files under the authoring rules, then annotate and flip the 2 matching reports written by `C5`; cross-platform rules in `common.md` reference a source entry that names the platform checklists.
  - Verify: `node Tools/ValidateChecklists/validate.mjs Checklists/English --fact-checks Documentation/FactChecks` reports `0` violations on the 2 files, and `clean_markdown.py check` plus `clean_text.py check` exit `0` on them.

- [ ] D6. Review consistency across 18 English files (Depends on: D1, D2, D3, D4, D5 | Tier: Top | Effort: High | Est: 30m)
  - Context: Five batches write in parallel; one pass aligns phrasing for shared ideas without touching platform values.
  - Scope & Entry: `Scope: Checklists/English/`, `Entry: Checklists/English/` (18 files from `D1`-`D5`)
  - Action: Read all 18 files; unify wording where sources agree, remove duplicates inside a file, confirm conditional sections use `(If used)`, and spot-check 3 random sourced items per file against the live source page.
  - Verify: The validator in default and `--fact-checks` modes exits `0` across 18 files, 54 of 54 spot-checked items match their source quote, and `fact_check.py check --strict Documentation/FactChecks` exits `0` with 18 reports at `Remediation Applied`.
