### C. Fact Check and Review Stop (Depends on: B1, B2, B3, B4, B5 | Est: 2h 45m)

### Context and Approach

Each ledger is verified by a fresh Opus subagent that never sees the research agent's reasoning. It re-fetches every cited URL, locates the quote, and judges whether the claim holds under the context scope `Unity WebGL game published on <Platform>`. It then walks the documentation navigation once to add requirements the research missed. Output is one `fact-check` report per ledger at `- Step Status: Awaiting User Review`.

Verdict mapping:

1. `Verified`: the quote is on the page and the claim follows from it without qualification.
2. `Needs Qualification`: the claim is partly true and omits a bound, condition, or exception; the row names the missing qualifier.
3. `Contradicted`: the page states the opposite or a different value; the row quotes the page.
4. `Unverified`: the page is unreachable or gated; the source joins `### Manual Download Queue`.

- [ ] C1. Fact-check Yandex Games, CrazyGames, Poki, YouTube Playables (Depends on: B1 | Tier: Top | Effort: Extra | Est: 30m)
  - Context: Largest ledgers; errors here would reach the most items.
  - Scope & Entry: `Scope: Documentation/FactChecks/`, `Entry: Documentation/FactChecks/yandex-games-fact-check.md` (new), `Documentation/FactChecks/crazygames-fact-check.md` (new), `Documentation/FactChecks/poki-fact-check.md` (new), `Documentation/FactChecks/youtube-playables-fact-check.md` (new)
  - Action: Dispatch 4 verifier subagents; each writes its report from the `fact-check` template with one ledger row per claim and returns the score, verdict counts, contradicted rows, and queue entries.
  - Verify: `fact_check.py check --strict` exits `0` on the 4 reports, and `clean_markdown.py check` plus `clean_text.py check` exit `0` on them.

- [ ] C2. Fact-check GameDistribution, GamePix, Playgama, Kongregate (Depends on: B2 | Tier: Top | Effort: Extra | Est: 30m)
  - Context: Same contract as `C1` on the second batch, with one exception: the GamePix verifier cannot fetch private pages, so it checks each claim against the captured text in `Assets/Private/gamepix/`, and the report cites page titles and section names with `0` verbatim quotes.
  - Scope & Entry: `Scope: Documentation/FactChecks/`, `Entry: Documentation/FactChecks/gamedistribution-fact-check.md` (new), `Documentation/FactChecks/gamepix-fact-check.md` (new), `Documentation/FactChecks/playgama-fact-check.md` (new), `Documentation/FactChecks/kongregate-fact-check.md` (new)
  - Action: Dispatch 4 verifier subagents under the `C1` contract.
  - Verify: `fact_check.py check --strict` exits `0` on the 4 reports, and `clean_markdown.py check` plus `clean_text.py check` exit `0` on them.

- [ ] C3. Fact-check VK, OK, Pikabu Games, Portal Games (Depends on: B3 | Tier: Top | Effort: Extra | Est: 30m)
  - Context: Russian-language quotes stay in Russian in the evidence cell with an English claim; conflicting official statements become `Needs Qualification` rows that cite both pages.
  - Scope & Entry: `Scope: Documentation/FactChecks/`, `Entry: Documentation/FactChecks/vkontakte-fact-check.md` (new), `Documentation/FactChecks/odnoklassniki-fact-check.md` (new), `Documentation/FactChecks/pikabu-games-fact-check.md` (new), `Documentation/FactChecks/portal-games-fact-check.md` (new)
  - Action: Dispatch 4 verifier subagents under the `C1` contract.
  - Verify: `fact_check.py check --strict` exits `0` on the 4 reports, and `clean_markdown.py check` plus `clean_text.py check` exit `0` on them.

- [ ] C4. Fact-check CoolMath Games, Y8, Lagged, WG Playground (Depends on: B4 | Tier: Top | Effort: Extra | Est: 30m)
  - Context: Short ledgers; the completeness pass matters most here because public pages are few.
  - Scope & Entry: `Scope: Documentation/FactChecks/`, `Entry: Documentation/FactChecks/coolmath-games-fact-check.md` (new), `Documentation/FactChecks/y8-fact-check.md` (new), `Documentation/FactChecks/lagged-fact-check.md` (new), `Documentation/FactChecks/wg-playground-fact-check.md` (new)
  - Action: Dispatch 4 verifier subagents under the `C1` contract.
  - Verify: `fact_check.py check --strict` exits `0` on the 4 reports, and `clean_markdown.py check` plus `clean_text.py check` exit `0` on them.

- [ ] C5. Fact-check GameMonetize and common engineering sources (Depends on: B5 | Tier: Top | Effort: Extra | Est: 30m)
  - Context: The `common` report verifies technical claims against Unity, MDN, specification, and browser vendor pages, with `Model / ID Match` set for Unity version-bound claims.
  - Scope & Entry: `Scope: Documentation/FactChecks/`, `Entry: Documentation/FactChecks/gamemonetize-fact-check.md` (new), `Documentation/FactChecks/common-fact-check.md` (new)
  - Action: Dispatch 2 verifier subagents under the `C1` contract.
  - Verify: `fact_check.py check --strict` exits `0` on the 2 reports, and `clean_markdown.py check` plus `clean_text.py check` exit `0` on them.

- [ ] C6. Present review stop and record decisions (Depends on: C1, C2, C3, C4, C5 | Tier: Top | Effort: High | Est: 15m)
  - Context: The single user checkpoint chosen in `Question 7`; it is the `fact-check` Step-1 review for all 18 reports at once.
  - Scope & Entry: `Scope: Documentation/Plans/platform-checklists-3.0.0/Assets/`, `Entry: Documentation/Plans/platform-checklists-3.0.0/Assets/review-summary.md` (new)
  - Action: Aggregate per platform the `Confidence Score`, verdict counts, contradicted `2.0.3` items, `Manual Download Queue` entries, unsourced `2.0.3` items proposed for the `Practice` tag, and candidate rules for `common.md` with the number of platforms stating each; ask the next `Question <N>` to approve, adjust, or supply gated documents.
  - Verify: The hub `### Notes` records the user's answer, the summary lists 18 reports, and `0` files exist under `Checklists/` before the answer.
