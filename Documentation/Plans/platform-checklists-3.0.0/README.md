### Platform Checklists 3.0.0 Plan

- Status: In Progress (15/31 tasks complete | Next: C6)
- Total Estimate: 14h 10m (Remaining: 6h 50m)
- Execution Mode: Parallel waves via Coordinator (`A1`, `A2`, `A4` start together; `B1`-`B5` and `F1` run in parallel after `A`; `C1`-`C5` in parallel; user review at `C6`; `D1`-`D5` in parallel, then `E1`-`E5` in parallel)
- Delivery: 1 PR (`refactor: platform lists` -> `A, B, C, D, E, F, G`)
- Goal: Replace the unified Unity WebGL publishing checklist with one common checklist plus 17 independent platform checklists in English and Russian, where every sourced item carries a reference to an official page proven in a per-platform fact-check report, and unsourced experience rules are tagged `Practice`.

### Stack

- Runtime and Language: Markdown in the `clean-markdown` subset; Node.js `>= 18` ES modules with `0` dependencies; Python `>= 3.9` for skill checkers
- Libraries: None
- Verification: `node Tools/ValidateChecklists/validate.mjs`, `node Tools/PrintPDF/build.mjs`, `fact_check.py check --strict`, `clean_markdown.py check`, `clean_text.py check`, `repository_workflow.py check`, `solve_together.py check`
- Active Skills: `sanity-check`, `fact-check`, `agent-automation`, `clean-markdown`, `clean-text`, `dense-text`, `composite-hierarchy`, `naming-things`, `repository-workflow`, `encode-text`, `line-endings`

### Locked Decisions and Invariants

1. Platform set (17): CoolMath Games, CrazyGames, GameDistribution, GamePix, Lagged, OK, Playgama, Poki, VK, WG Playground, Y8, Yandex Games, YouTube Playables from `2.0.3`, plus GameMonetize, Kongregate, Pikabu Games (published through GamePush), and Portal Games (`docs.portalapp.games`). File keys: `coolmath-games`, `crazygames`, `gamedistribution`, `gamemonetize`, `gamepix`, `kongregate`, `lagged`, `odnoklassniki`, `pikabu-games`, `playgama`, `poki`, `portal-games`, `vkontakte`, `wg-playground`, `y8`, `yandex-games`, `youtube-playables`.
2. Layout: `Checklists/English/common.md` and `Checklists/English/Platforms/<key>.md`, mirrored under `Checklists/Russian/`; `Markdown/` is deleted. Rejected: one unified list with platform prefixes, because merged values blurred what each platform asks.
3. Independence: each platform file is complete on its own official sources; values are never merged, averaged, or aligned across platforms, and overlap with `common.md` is allowed.
4. `common.md` scope: general web and Unity WebGL engineering, plus rules stated by most platforms and contradicted by none, approved by the user at `C6`.
5. Structure (`Question 2`): lettered topic sections; every item carries exactly one tag (`Required`, `Recommended`, `Practice`); feature-conditional sections end with `(If used)`; each file closes with `### Good to know` and `### Sources`.
6. Provenance (`Question 3`, `Question 5`): `Required` and `Recommended` items and every fact carry `>= 1` bracketed reference number into the file's `### Sources`; `Practice` items carry `0`; every sourced item maps to a `Verified` or `Needs Qualification` row in `Documentation/FactChecks/<key>-fact-check.md`; `Contradicted` and `Unverified` rows ship nothing.
7. Sources: `Tier 1` official documentation, SDK repositories, help centers, and policy files only. A page behind a login is read only through a browser session the user has signed in to (GamePix on 2026-12-19); every other gated page enters the `Manual Download Queue`, with `0` login, paywall, or CAPTCHA bypass by an agent.
8. Private sources: text captured from a signed-in session stays in the git-ignored folder `Assets/Private/` and is never committed; checklists and fact-check reports cite such a page by title and URL marked `login required`, paraphrase it, and carry `0` verbatim quotes from it.
9. Fact scope (`Question 4`): build rules, SDK integration, submission flow, review time, store assets, and publicly documented revenue or payout terms, for Unity WebGL only.
10. Languages (`Question 1`): English is the fact-checked master; Russian mirrors it item for item (IDs, tags, references, source URLs).
11. Research and verification run as separate Opus subagents per ledger at the user's request; the verifier re-fetches every cited page and never sees the research reasoning.
12. Review stop (`Question 7`): one user checkpoint at `C6`; `0` files exist under `Checklists/` before it.
13. Wording: brief points of `<= 220` characters; comments only in `Note:` or `Unity:` lines; item IDs are permanent from `3.0.0`; checklist files follow `clean-markdown` (`###` headings, `0` bold, `0` blockquotes).
14. PDF (`Question 6`): one PDF per checklist file per language (36) under `Tools/PrintPDF/Output/<Language>/`.
15. License (`Question 8`): `LICENSE.md` from the private template, all rights reserved, owner `MirraGames`.
16. Line endings: `G1` adds the LF eol rule through `line_endings.py init`; no other repository hardening is included.
17. Out of Scope: the company knowledge-base pages, GitHub Actions CI, compiler or lint hardening, social preview and README hero image, engines other than Unity, and platforms beyond the 17.

### Scoped File Map

- Primary Scope: `Checklists/`, `Documentation/FactChecks/`, `Documentation/Changelogs/`, `Tools/`, `Markdown/` (deleted)
- Entry Points: `README.md`, `LICENSE.md`, `.gitattributes`, `CHANGELOG.md`, `Documentation/FORMAT.md`, `Tools/Common/parse-checklist.mjs`, `Tools/ValidateChecklists/validate.mjs`, `Tools/PrintPDF/build.mjs`

### Automation Tools

- Tools Used: `solve_together.py`, `fact_check.py`, `clean_markdown.py`, `clean_text.py`, `repository_workflow.py`, `Tools/ValidateChecklists/validate.mjs`, Opus subagents through the agent tool, the built-in browser for JavaScript-rendered documentation, and scratch helpers `fetch_page.py`, `check_ledger.py`, `verify_prepare.py`, `make_parts.py`, `check_verdicts.py`, `merge_verdicts.py`, `render_report.py`
- Promotion Candidates: `Tools/ValidateChecklists/validate.mjs` ships as a permanent repository tool; the scratch pair `fetch_page.py` plus `verify_prepare.py` (re-fetch every cited page and test every quote verbatim) is a candidate for the `fact-check` skill scripts
- Bottlenecks and Permission Gaps: `check-permissions --profile delivery` reported `READY` on 2026-12-19; pages rendered by JavaScript, PDF files, and page images cannot be fetched by script and cost one browser pass per agent (VK, Kongregate help center, OK rules, GameDistribution guidelines)

### Priority Scopes

| Scope | File | Dependency | Status | Est | Notes |
| --- | --- | --- | --- | --- | --- |
| `A` | [a-foundation-and-format.md](a-foundation-and-format.md) | `Independent` | `Complete (4/4)` | `1h 45m` | Source probe, format specification, shared parser and validator, `2.0.3` items re-keyed as claims. |
| `B` | [b-source-research.md](b-source-research.md) | `Depends on: A1, A4` | `Complete (5/5)` | `2h 05m` | 18 research ledgers by Opus subagents in 5 batches. |
| `C` | [c-fact-check-and-review.md](c-fact-check-and-review.md) | `Depends on: B1, B2, B3, B4, B5` | `In Progress (5/6)` | `2h 45m` | 18 fact-check reports by independent Opus subagents, then the user review stop at `C6`. |
| `D` | [d-english-checklists.md](d-english-checklists.md) | `Depends on: A3, C6` | `Pending (0/6)` | `3h 25m` | 18 English checklists from approved rows, then a consistency pass. |
| `E` | [e-russian-checklists.md](e-russian-checklists.md) | `Depends on: D6` | `Pending (0/5)` | `1h 40m` | 18 Russian mirrors with parity checks. |
| `F` | [f-pdf-builder.md](f-pdf-builder.md) | `Depends on: A3` | `In Progress (1/2)` | `1h 25m` | Builder rewrite on the shared parser, then 36 PDFs and visual inspection. |
| `G` | [g-release-documentation.md](g-release-documentation.md) | `Depends on: D6` | `Pending (0/3)` | `1h 05m` | README hub, license, `3.0.0` changelog, final gates. |

### Notes

1. Local `main` was fast-forwarded to `835c484` (`2.0.3`) on 2026-12-19; branch `refactor/platform-checklists` starts there.
2. Target SemVer on full delivery: PublishingChecklistWebGL `3.0.0` (lightweight tag `3.0.0`, release title `v3.0.0`).
3. `Assets/Research/*.json` and `Assets/review-summary.md` are transient; pruning is offered before PR delivery.
4. Reachability probe on 2026-12-19, persisted in `Assets/Research/seed-urls.json` (probe-level, to be re-verified in scopes `B` and `C`). Public and broad: Yandex Games, CrazyGames, Playgama, Kongregate, Y8, Poki, YouTube Playables, VK. Private: GamePix (read through the user's signed-in tab). Public with large gaps: GameMonetize (SDK page, FAQ, and SDK READMEs only), CoolMath Games (no SDK documentation or limits), Lagged (SDK page and terms only), WG Playground (SDK guides not public), Portal Games (no content, review, asset, or revenue pages), Pikabu Games (no rules page of its own; GamePush pages only), OK (rules PDF plus short pages; new games go through VK Mini Apps), GameDistribution (main guidelines exist only as page images).
5. Source corrections found by the probe: the `2.0.3` VK source is marked outdated and replaced by the VK Mini Apps placement rules; the `2.0.3` Y8 source redirects to the developer portal while `docs.y8.com` holds the documentation; Kongregate help center articles are public but answer automated fetches with a bot challenge, so they are read in the built-in browser.
6. Working tree files check out with CRLF (`core.autocrlf=true`) and `.gitattributes` is absent, so `line_endings.py check` exits `1` until `G1` adds the eol rule; new files are written with LF throughout.
7. Research wave result on 2026-12-19: 18 ledgers, 3251 claims, every public quote stored with its page text; `check_ledger.py` exits `0` on all 18. Ledgers hold verbatim quotes and stay git-ignored (`Assets/Research/*.json` except `seed-urls.json` and `legacy-claims.json`); committed reports and checklists paraphrase.
8. Findings that change premises: GamePix publishes its guidelines and SDK guides at `partners.gamepix.com` without a login; Pikabu Games has its own SDK, Studio, and public offer at `games.pikabu.ru` beside the GamePush route; OK states that new games are created through VK Mini Apps, so `apiok.ru` governs published games.
9. Fact-check wave: the Coordinator re-fetches every public source and tests every quote by script before 34 independent Opus verifiers judge the claims in parts of at most 134 claims; verdict files stay in `Assets/Private/Verify/`.
10. Fact-check wave result on 2026-12-19: 3251 claims judged as 3034 `Verified`, 211 `Needs Qualification`, 6 `Contradicted`, 0 `Unverified`; 3206 public quotes found verbatim on re-fetched pages and 45 private-source claims checked against signed-in pages; verifiers added 335 rules the research missed, which are rechecked in `D6` before they ship. 18 reports pass `fact_check.py check --strict`.
