### E. Russian Checklists (Depends on: D6 | Est: 1h 40m)

### Context and Approach

Russian files translate the final English files item for item. Translation rules:

1. Item IDs, reference numbers, source URLs, code spans, and SDK identifiers stay byte-identical; tags map to the Russian set in `Documentation/FORMAT.md`.
2. Wording stays as brief as the English item; no facts are added or dropped.
3. Source link labels are Russian descriptions of the page; a Russian-language source keeps its own title.
4. Text passes `clean-text`: straight quotes and hyphens, no typographic characters.

- [x] E1. Translate Yandex Games, CrazyGames, Poki, YouTube Playables (Depends on: D6 | Tier: Middle | Effort: Medium | Est: 20m)
  - Context: Mirrors the `D1` files.
  - Scope & Entry: `Scope: Checklists/Russian/Platforms/`, `Entry: Checklists/Russian/Platforms/yandex-games.md` (new), `Checklists/Russian/Platforms/crazygames.md` (new), `Checklists/Russian/Platforms/poki.md` (new), `Checklists/Russian/Platforms/youtube-playables.md` (new)
  - Action: Translate the 4 files under the translation rules.
  - Verify: `node Tools/ValidateChecklists/validate.mjs --parity Checklists/English Checklists/Russian` reports `0` violations on the 4 pairs, and `clean_markdown.py check` plus `clean_text.py check` exit `0` on the 4 files.

- [x] E2. Translate GameDistribution, GamePix, Playgama, Kongregate (Depends on: D6 | Tier: Middle | Effort: Medium | Est: 20m)
  - Context: Mirrors the `D2` files.
  - Scope & Entry: `Scope: Checklists/Russian/Platforms/`, `Entry: Checklists/Russian/Platforms/gamedistribution.md` (new), `Checklists/Russian/Platforms/gamepix.md` (new), `Checklists/Russian/Platforms/playgama.md` (new), `Checklists/Russian/Platforms/kongregate.md` (new)
  - Action: Translate the 4 files under the translation rules.
  - Verify: `node Tools/ValidateChecklists/validate.mjs --parity Checklists/English Checklists/Russian` reports `0` violations on the 4 pairs, and `clean_markdown.py check` plus `clean_text.py check` exit `0` on the 4 files.

- [x] E3. Translate VK, OK, Pikabu Games, Portal Games (Depends on: D6 | Tier: Middle | Effort: Medium | Est: 20m)
  - Context: Mirrors the `D3` files; items sourced from Russian pages reuse the source's own terms.
  - Scope & Entry: `Scope: Checklists/Russian/Platforms/`, `Entry: Checklists/Russian/Platforms/vkontakte.md` (new), `Checklists/Russian/Platforms/odnoklassniki.md` (new), `Checklists/Russian/Platforms/pikabu-games.md` (new), `Checklists/Russian/Platforms/portal-games.md` (new)
  - Action: Translate the 4 files under the translation rules.
  - Verify: `node Tools/ValidateChecklists/validate.mjs --parity Checklists/English Checklists/Russian` reports `0` violations on the 4 pairs, and `clean_markdown.py check` plus `clean_text.py check` exit `0` on the 4 files.

- [x] E4. Translate CoolMath Games, Y8, Lagged, WG Playground (Depends on: D6 | Tier: Middle | Effort: Medium | Est: 20m)
  - Context: Mirrors the `D4` files.
  - Scope & Entry: `Scope: Checklists/Russian/Platforms/`, `Entry: Checklists/Russian/Platforms/coolmath-games.md` (new), `Checklists/Russian/Platforms/y8.md` (new), `Checklists/Russian/Platforms/lagged.md` (new), `Checklists/Russian/Platforms/wg-playground.md` (new)
  - Action: Translate the 4 files under the translation rules.
  - Verify: `node Tools/ValidateChecklists/validate.mjs --parity Checklists/English Checklists/Russian` reports `0` violations on the 4 pairs, and `clean_markdown.py check` plus `clean_text.py check` exit `0` on the 4 files.

- [x] E5. Translate GameMonetize and the common checklist (Depends on: D6 | Tier: Middle | Effort: Medium | Est: 20m)
  - Context: Mirrors the `D5` files and closes the Russian set at 18 files.
  - Scope & Entry: `Scope: Checklists/Russian/`, `Entry: Checklists/Russian/Platforms/gamemonetize.md` (new), `Checklists/Russian/common.md` (new)
  - Action: Translate the 2 files under the translation rules.
  - Verify: `node Tools/ValidateChecklists/validate.mjs --parity Checklists/English Checklists/Russian` exits `0` across all 18 pairs, and `clean_markdown.py check` plus `clean_text.py check` exit `0` on the 2 files.
