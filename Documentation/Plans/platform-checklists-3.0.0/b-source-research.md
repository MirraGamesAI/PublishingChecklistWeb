### B. Source Research (Depends on: A1, A4 | Est: 2h 05m)

### Context and Approach

One Opus subagent per ledger (model requested by the user), 18 ledgers, dispatched by the Coordinator in parallel; the 5 batch tasks exist for tracking and resume. Each agent receives its platform's rows of `Assets/Research/seed-urls.json` and `Assets/Research/legacy-claims.json` and writes one JSON ledger. JSON keeps verbatim quotes out of Markdown hooks.

Agent contract:

1. Sources: official platform documentation, official SDK repositories, official help centers, and official policy files only (`Tier 1`); `0` blogs, forums, or third-party tutorials.
2. Claim shape: one atomic requirement or fact with `id`, `topic`, `claim`, `obligation` (`required`, `recommended`, `fact`, taken from the source's own wording), `sourceId`, exact page URL with anchor where one exists, verbatim `quote` in the original language with typographic characters normalized to ASCII, and `legacyItem` when it confirms or contradicts a `2.0.3` item.
3. Coverage: every navigation page under requirements, SDK, ads, purchases, saves, moderation, and submission; `2.0.3` items are claims to test.
4. Context scope: a Unity WebGL game published on that platform; rules for other engines are skipped.
5. Submission facts: submission flow, review time, store assets with sizes, and revenue or payout terms when publicly documented.
6. Gaps: unreachable or gated pages go to `gaps` with URL and reason; `0` login, paywall, or CAPTCHA bypass.

- [x] B1. Research Yandex Games, CrazyGames, Poki, YouTube Playables (Depends on: A1, A4 | Tier: Top | Effort: High | Est: 25m)
  - Context: The four platforms with the largest public rule sets and 43 of the platform-specific `2.0.3` items.
  - Scope & Entry: `Scope: Documentation/Plans/platform-checklists-3.0.0/Assets/Research/`, `Entry: Documentation/Plans/platform-checklists-3.0.0/Assets/Research/yandex-games.json` (new), `Documentation/Plans/platform-checklists-3.0.0/Assets/Research/crazygames.json` (new), `Documentation/Plans/platform-checklists-3.0.0/Assets/Research/poki.json` (new), `Documentation/Plans/platform-checklists-3.0.0/Assets/Research/youtube-playables.json` (new)
  - Action: Dispatch 4 research subagents under the agent contract; each returns a summary with claim count, source count, and gaps.
  - Verify: The scratch ledger check exits `0` on the 4 files: each parses, every claim has a non-empty `quote` and a `sourceId` that resolves, and every `reachable` seed URL appears in `sources` or `gaps`.

- [x] B2. Research GameDistribution, GamePix, Playgama, Kongregate (Depends on: A1, A4 | Tier: Top | Effort: High | Est: 25m)
  - Context: GamePix guidelines and SDK pages are private: the Coordinator captures their text from the user's signed-in tab at `my.gamepix.com` into `Assets/Private/gamepix/` and the ledger paraphrases them with `0` verbatim quotes. The main GameDistribution guidelines page is an image-only document that must be read visually through the built-in browser. Kongregate's developer help center replaced the closed legacy upload flow; its articles answer automated fetches with a bot challenge, so the Coordinator reads them in the built-in browser and the user passes any challenge shown there.
  - Scope & Entry: `Scope: Documentation/Plans/platform-checklists-3.0.0/Assets/Research/`, `Entry: Documentation/Plans/platform-checklists-3.0.0/Assets/Research/gamedistribution.json` (new), `Documentation/Plans/platform-checklists-3.0.0/Assets/Research/gamepix.json` (new), `Documentation/Plans/platform-checklists-3.0.0/Assets/Research/playgama.json` (new), `Documentation/Plans/platform-checklists-3.0.0/Assets/Research/kongregate.json` (new)
  - Action: Dispatch 4 research subagents under the agent contract; the Kongregate agent also records whether new submissions are accepted and through which portal.
  - Verify: The scratch ledger check exits `0` on the 4 files with the same 3 conditions as `B1`.

- [x] B3. Research VK, OK, Pikabu Games, Portal Games (Depends on: A1, A4 | Tier: Top | Effort: High | Est: 25m)
  - Context: Russian-language sources for VK, OK, and Pikabu Games. The `2.0.3` VK source (`games-catalog-rules`) is marked outdated by VK and replaced by the VK Mini Apps placement rules; OK states that new games are created through VK Mini Apps, and its rules PDF uses CID fonts, so it is read through the built-in browser. Pikabu Games is published only through GamePush and has no rules page of its own, so its ledger joins the GamePush Pikabu page with the GamePush SDK requirements it depends on. Portal Games documents Telegram and web targets with its own SDK.
  - Scope & Entry: `Scope: Documentation/Plans/platform-checklists-3.0.0/Assets/Research/`, `Entry: Documentation/Plans/platform-checklists-3.0.0/Assets/Research/vkontakte.json` (new), `Documentation/Plans/platform-checklists-3.0.0/Assets/Research/odnoklassniki.json` (new), `Documentation/Plans/platform-checklists-3.0.0/Assets/Research/pikabu-games.json` (new), `Documentation/Plans/platform-checklists-3.0.0/Assets/Research/portal-games.json` (new)
  - Action: Dispatch 4 research subagents under the agent contract; conflicting official statements (for example two revenue splits or two Unity versions) are recorded as separate claims with both quotes.
  - Verify: The scratch ledger check exits `0` on the 4 files with the same 3 conditions as `B1`.

- [x] B4. Research CoolMath Games, Y8, Lagged, WG Playground (Depends on: A1, A4 | Tier: Top | Effort: High | Est: 25m)
  - Context: Platforms that publish only part of their rules; short ledgers are expected and unsourced `2.0.3` items stay candidates for the `Practice` tag.
  - Scope & Entry: `Scope: Documentation/Plans/platform-checklists-3.0.0/Assets/Research/`, `Entry: Documentation/Plans/platform-checklists-3.0.0/Assets/Research/coolmath-games.json` (new), `Documentation/Plans/platform-checklists-3.0.0/Assets/Research/y8.json` (new), `Documentation/Plans/platform-checklists-3.0.0/Assets/Research/lagged.json` (new), `Documentation/Plans/platform-checklists-3.0.0/Assets/Research/wg-playground.json` (new)
  - Action: Dispatch 4 research subagents under the agent contract; each lists every `2.0.3` item for its platform that no reachable official page supports.
  - Verify: The scratch ledger check exits `0` on the 4 files with the same 3 conditions as `B1`; a ledger with `0` claims is valid only with `>= 1` documented gap.

- [x] B5. Research GameMonetize and common engineering sources (Depends on: A1, A4 | Tier: Top | Effort: High | Est: 25m)
  - Context: GameMonetize documentation was not found by search and may sit behind the developer login. The `common` ledger covers general web and Unity WebGL engineering: Unity Manual WebGL pages, MDN, WHATWG and W3C specifications, and browser vendor policy pages.
  - Scope & Entry: `Scope: Documentation/Plans/platform-checklists-3.0.0/Assets/Research/`, `Entry: Documentation/Plans/platform-checklists-3.0.0/Assets/Research/gamemonetize.json` (new), `Documentation/Plans/platform-checklists-3.0.0/Assets/Research/common.json` (new)
  - Action: Dispatch 2 research subagents under the agent contract; the `common` agent tests the `2.0.3` items that name no platform against technical primary sources and marks the rest as unsourced.
  - Verify: The scratch ledger check exits `0` on the 2 files with the same 3 conditions as `B1`; `common.json` classifies 100% of its seeded `2.0.3` items as sourced or unsourced.
