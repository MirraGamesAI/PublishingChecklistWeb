### Fact-Check Review Summary

- Audit Date: 2026-12-19
- Scope: 18 fact-check reports in `Documentation/FactChecks/` (17 platforms and `common`), all at `Step Status: Awaiting User Review`
- Result: 3251 researched claims from 490 official sources: 3034 `Verified`, 211 `Needs Qualification`, 6 `Contradicted`, 0 `Unverified`
- Files under `Checklists/`: 0, by the review-stop rule

### Method

1. Research: 18 Opus agents read the official pages and wrote one claim per rule, each with a verbatim quote, its page, and its section.
2. Quote test by script: every public page was fetched again and every quote searched in the fresh text: 3206 of 3206 found. The other 45 claims come from pages behind a sign-in and were compared with the signed-in page by a verifier.
3. First check: 34 independent Opus verifiers, which never saw the research notes, judged every claim against its page for scope, values, and strength of obligation, and added rules the research missed.
4. Second check: 546 statements were written by the verifiers themselves (211 corrected claims and 335 added rules), so a second set of independent verifiers judged them: 546 judged, 481 `Verified`, 62 narrowed again, 3 `Contradicted`.
5. Shipping rule: a line reaches a checklist only when an independent checker marked exactly its claim text `Verified`. A statement narrowed in the second check gets one more check; whatever is still not `Verified` ships nothing.

### Results per checklist

`Score` is the Step-1 score of the researched claims, capped at 64 by any contradicted row. `Second check` counts verifier-written statements as verified / narrowed / contradicted. `Conflicts` are pairs of official pages of the same platform that disagree. `Gaps` are topics the public pages do not cover.

| Checklist | Sources | Claims | Verified | Qualified | Contradicted | Score | Second check | Result | Conflicts | Gaps |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Coolmath Games | 5 | 47 | 46 | 1 | 0 | 99 (High) | 2 | 1 / 1 / 0 | 0 | 2 |
| CrazyGames | 30 | 286 | 264 | 22 | 0 | 97 (High) | 53 | 46 / 6 / 1 | 4 | 2 |
| GameDistribution | 39 | 214 | 205 | 9 | 0 | 98 (High) | 33 | 26 / 7 / 0 | 6 | 4 |
| GameMonetize | 21 | 104 | 92 | 12 | 0 | 95 (High) | 24 | 19 / 5 / 0 | 5 | 6 |
| GamePix | 7 | 143 | 134 | 9 | 0 | 97 (High) | 26 | 22 / 4 / 0 | 1 | 1 |
| Kongregate | 34 | 126 | 116 | 10 | 0 | 97 (High) | 22 | 21 / 1 / 0 | 6 | 3 |
| Lagged | 6 | 43 | 42 | 1 | 0 | 99 (High) | 8 | 6 / 2 / 0 | 0 | 4 |
| OK | 24 | 187 | 173 | 14 | 0 | 97 (High) | 37 | 36 / 1 / 0 | 5 | 4 |
| Pikabu Games | 34 | 204 | 199 | 5 | 0 | 99 (High) | 29 | 26 / 3 / 0 | 6 | 4 |
| Playgama | 38 | 322 | 306 | 16 | 0 | 98 (High) | 44 | 37 / 7 / 0 | 4 | 2 |
| Poki | 33 | 204 | 195 | 9 | 0 | 98 (High) | 33 | 27 / 6 / 0 | 3 | 3 |
| Portal Games | 28 | 117 | 115 | 2 | 0 | 99 (High) | 14 | 14 / 0 / 0 | 1 | 3 |
| VK | 16 | 202 | 201 | 1 | 0 | 100 (High) | 23 | 21 / 2 / 0 | 3 | 3 |
| WG Playground | 7 | 121 | 117 | 3 | 1 | 64 (Remediation Required) | 12 | 10 / 2 / 0 | 4 | 4 |
| Y8 | 28 | 207 | 202 | 3 | 2 | 64 (Remediation Required) | 27 | 22 / 3 / 2 | 2 | 4 |
| Yandex Games | 55 | 337 | 316 | 21 | 0 | 98 (High) | 56 | 50 / 6 / 0 | 2 | 2 |
| YouTube Playables | 23 | 253 | 243 | 7 | 3 | 64 (Remediation Required) | 25 | 24 / 1 / 0 | 5 | 3 |
| Common | 62 | 134 | 68 | 66 | 0 | 80 (Conditional) | 78 | 73 / 5 / 0 | 2 | 2 |

### Contradicted claims

These 6 research claims ship nothing. Each is replaced by a correct claim that is already in the ledger.

1. WG Playground `C92`: The Use worker property belongs to Construct 3 (the public SDK page places it under Construct 3 export settings); it does not apply to a Unity WebGL build.
2. Y8 `C94`: The passage governs the JavaScript SDK tab and is not stated for the Unity package; the claim does not carry over to a Unity WebGL game as written.
3. Y8 `C114`: The rule governs the JavaScript SDK playerName option, which the Unity API does not expose, so it is not an obligation for a Unity WebGL game.
4. YouTube Playables `C10`: Taken from the auto-generated summary; the body makes 15 MiB a SHOULD, the hard initial limit is 30 MiB, and the 5 MB and 15 MB ideals are absent.
5. YouTube Playables `C35`: The auto-generated summary claims ads are prohibited; the body permits YouTube-provided ads and bans only off-platform ads.
6. YouTube Playables `C36`: The auto-generated summary says monetization is unsupported; the body supports monetization via YouTube ads and rules out only off-platform services.

### What the sources say against 2.0.3

The 2.0.3 checklist had 219 items: 166 written for every platform and 53 with a platform prefix. Official sources contradict 35 of them on at least 1 platform. This is the confusion the per-platform layout removes: each rule below now appears only in the files of the platforms whose pages state it, with that platform's own value.

| 2.0.3 item | Rule in 2.0.3 | Stated by | Sources of these platforms say otherwise |
| --- | --- | --- | --- |
| `A6` | Initial download is 20 MB or less, as served (compressed). | 6 of 17 | Poki, YouTube Playables |
| `A10` | The game runs on any domain: no sitelock or URL checks. | 3 of 17 | CrazyGames, GameMonetize |
| `A11` | The build loads on hosts that send no compression headers. | 3 of 17 | Poki, Portal Games, YouTube Playables |
| `B2` | The first ad shows only after the player has played. | 7 of 17 | WG Playground, Yandex Games, YouTube Playables |
| `B4` | Input is blocked from the ad request until the ad closes. Gameplay and audio pause when the ad starts. | 13 of 17 | Y8 |
| `B10` | Games without levels show them at natural moments, such as a death or round end, never on a timer. | 11 of 17 | Pikabu Games, WG Playground, Y8 |
| `B11` | Interstitials never show during active play, and never from menu, settings, shop or inventory buttons. | 12 of 17 | GameDistribution |
| `B19` | No in-game banners by default. Sticky banners are turned on in the platform console, not in the game. | 6 of 17 | VK |
| `B21` | In-game banners, if used, go only on non-gameplay screens that stay open 5+ seconds. Max 2 per screen, never over the... | CrazyGames, GameDistribution | GameDistribution |
| `B24` | A cooldown in the game keeps interstitials at least 3 minutes apart. It is configurable per platform. | 7 of 17 | CrazyGames, Playgama, YouTube Playables |
| `C8` | No purchases. | Coolmath Games, Poki, YouTube Playables | GameDistribution |
| `D7` | Guest progress carries over at login, and synced progress follows the player across devices. | 6 of 17 | Yandex Games |
| `D21` | Progress is saved locally only. Server saves need a separate agreement with GameDistribution and must follow privacy... | GameDistribution | GameDistribution |
| `F7` | Esc does nothing in the game: no pause, no menu, no cursor toggle. | 3 of 17 | CrazyGames, YouTube Playables |
| `F21` | No vibration. | 0 of 17 | YouTube Playables |
| `G2` | Each device type keeps its aspect ratio, centered, with a cover background or black bars filling the rest. On desktop... | 5 of 17 | Playgama |
| `G8` | No fullscreen button. | 5 of 17 | Kongregate |
| `H12` | The language is saved only when the player changes it in the game. Until then, it comes from the platform at every la... | 2 of 17 | YouTube Playables |
| `H4` | The whole interface is in Russian. | OK | OK |
| `H5` | English is included and is the fallback language. | 11 of 17 | OK, VK |
| `H7` | The language comes from the platform first, then the system language, then English. | 8 of 17 | OK, Playgama, VK |
| `H11` | The language comes from the platform, then English. The system language is never read. | CrazyGames, Playgama, Poki, Yandex Games, YouTube Playables | YouTube Playables |
| `I2` | Settings have separate music and sound effect toggles, and there is no "mute all" button. | 5 of 17 | Playgama |
| `I4` | All audio stops whenever the game pauses (see J). | 8 of 17 | Y8 |
| `J1` | The game pauses when the tab is hidden or minimized, an ad or purchase window opens, or the platform sends a pause ev... | 7 of 17 | Y8 |
| `K10` | Share, rate, leaderboards, achievements and invites use only the platform SDK. | 2 of 17 | Portal Games |
| `M1` | Content is family-friendly and suits all ages, but the game isn't made or labeled for children. | 7 of 17 | Pikabu Games |
| `M2` | No graphic violence or blood, sustained horror, or realistic violence toward animals, children or the elderly. | 11 of 17 | Pikabu Games |
| `M3` | No politics, war, religion, black magic, fortune telling, gambling or cheating. | 9 of 17 | Yandex Games |
| `M4` | No drugs, alcohol, tobacco, sexual content or discrimination. | 11 of 17 | Yandex Games |
| `M6` | No interactive AI in the game. Assets generated with AI in advance are fine, with no watermarks or leftover prompt text. | 6 of 17 | Kongregate |
| `M8` | No real money, prizes, promo codes or tradable items. Rewards have value only inside the game. | 7 of 17 | Portal Games, Yandex Games |
| `M9` | No extra user agreements, terms or consent popups in the game. | 4 of 17 | Playgama, Yandex Games |
| `M14` | No outgoing links of any kind: websites, social media, stores, other games, surveys, QR codes. | 13 of 17 | CrazyGames, GameMonetize, Pikabu Games |
| `M15` | No studio logos, contact details or social handles. A credits screen is allowed only for license attributions. | 6 of 17 | GameDistribution, GameMonetize, Pikabu Games, VK, Yandex Games |

Two platform-prefixed items found no support on their own platform: `A24` (GameDistribution, page title equals game title) and `D20` (CrazyGames, unneeded SDK calls rejected). They stay in those files as `Practice`.

### Findings that change scope

1. Pikabu Games has two publishing routes. GamePush documents a Pikabu integration, and Pikabu runs its own developer site with its own SDK, Studio, technical requirements, and a public offer. The two sets disagree in 6 places, for example the revenue split, cloud saves (featuring condition on one, mandatory on the other), and the title limit (48 against 50 characters). The direct route has JavaScript-only documentation.
2. OK states that new games are now created through VK Mini Apps. The OK pages still govern games shown in OK: rules, ads, payments, and the mobile launch checklist. The OK checklist keeps those and says so in its lead.
3. GamePix publishes its guidelines and both SDK guides without a login. Only 5 claims rest on signed-in pages.
4. Kongregate accepts HTML5 and WebGL uploads through its Developer Portal, and a notice of 14 December 2026 says its ad APIs are unavailable for now.
5. YouTube Playables pages open with an automatic summary box that contradicts the page body in 3 places (bundle size, ads, monetization). All 3 are rejected; the body is the source.
6. GameDistribution sources allow purchases, studio branding in set places, and mid-game ads at breaks, against 2.0.3 items `C8`, `M15`, and `B11`.
7. GameMonetize states most of its rules in its own blog posts, several of them written for games made with AI tools. Those rules keep that scope.
8. Coolmath Games and Lagged publish few rules (47 and 43 claims). Their files are short and list the missing topics under `Not documented`.
9. Portal Games pages disagree on the Unity version: Unity 6 or newer recommended on one page, 2022.3 LTS as the prerequisite on another, `2021.0` in the package manifest.

### Conflicts between official pages

59 pairs of official pages of the same platform disagree, for example WG Playground revenue share (up to 80% on the developers page, 50% in the terms) and CrazyGames payment terms (NET 60 on the payouts page, 30 days in the developer terms). Handling: the item states the stricter or more recent value, and a `Note:` line gives the other value with its own reference. Neither value is dropped.

### Proposed common checklist

`common.md` gets 3 kinds of lines:

1. Engineering rules with an engine or browser source: Unity Manual, WHATWG, W3C, Chrome for Developers, WebKit, and MDN. 134 claims are ready; they cover 45 of the 166 general 2.0.3 items.
2. Rules that most platforms state and none contradicts. With the threshold at 9 of 17 platforms, 22 general 2.0.3 items qualify (table below). Each such line says how many platforms state it and cites every one of those pages. Platform values, such as size limits, stay in the platform files.
3. Engineering practice with no source: 34 general 2.0.3 items that no page states but that describe a working build, for example saving after each meaningful action or a fresh start on a broken save. Tagged `Practice`, no reference.

Everything else from the general 2.0.3 list is policy that only some platforms state. It leaves `common.md` and appears only in the files of the platforms whose pages state it.

| 2.0.3 item | Rule | Platforms stating it |
| --- | --- | --- |
| `M11` | All code, art, music, fonts and names are original or licensed, with proof ready on request. No clones, reskins or barely changed templates. | 15 of 17 |
| `B9` | Interstitials show only when the player continues into play after a break: Next level, Retry or Play. | 14 of 17 |
| `A3` | The game runs in current Chrome, Edge, Firefox, Safari and Yandex Browser, on desktop and mobile. | 13 of 17 |
| `B12` | A rewarded ad starts only from a button with a video icon that names the exact reward. The button is never green. | 13 of 17 |
| `B14` | The reward is given only after the ad completes, never after an error or early close, and it is shown clearly. | 13 of 17 |
| `B23` | Ads come only from the platform SDK, with no other ad networks. | 12 of 17 |
| `C12` | Purchases go only through the platform SDK. No outside payment pages or stores. | 11 of 17 |
| `D12` | All saves go through one save layer. It uses the platform's save API wherever one exists, and PlayerPrefs only where there is none. | 11 of 17 |
| `D4` | Guest play is the default, and no login is needed to start or play. | 11 of 17 |
| `G1` | The game fills the available area and adapts to resize and rotation without stretching. | 11 of 17 |
| `M12` | No well-known names or trademarks in the title or the game. | 11 of 17 |
| `A12` | The platform SDK loads before any other script inside the iframe. | 10 of 17 |
| `A4` | No crashes, freezes or error messages on rotate, resize, minimize, ads, or browser back and forward. | 10 of 17 |
| `A7` | Total build is 100 MB or less on disk, with at most 1,500 files and no file over 30 MB. | 10 of 17 |
| `B6` | If an ad fails or isn't available, the game continues normally, with no penalty. | 10 of 17 |
| `D3` | No personal data fields: age, email, location. Name input is allowed only with a profanity filter. | 10 of 17 |
| `F6` | Controls are explained in the game before or during the first play. | 10 of 17 |
| `B13` | The reward is a bonus. Every level can be finished without watching ads. | 9 of 17 |
| `B7` | The game is fully playable with an ad blocker. Rewarded buttons with no ad behind them are hidden or disabled. | 9 of 17 |
| `G13` | Complex mechanics get a short, visual tutorial at the start that players can skip. | 9 of 17 |
| `G3` | Nothing is cut off, overlapping or off-screen at any size, and nothing sits under a phone notch. | 9 of 17 |
| `M10` | Updates keep the same game. A different game is a new submission. | 9 of 17 |

### Decisions taken without a question

1. Public files carry no verbatim quotes. Reports and checklists paraphrase and cite page title, URL, and section; the quotes stay in git-ignored working files.
2. A checklist may end with `### Not documented`: topics the official pages do not cover, to confirm with the platform manager.
3. A rule from a JavaScript SDK page counts for Unity only when the platform's Unity plugin or bridge passes through the same call; the report row says so. 3 claims failed this test and ship nothing.
4. MDN is used for browser facts in `common.md` and is marked `Tier 3` in the report; specifications and vendor pages are `Tier 1`.
5. The official name `Coolmath Games` is used; the file key stays `coolmath-games`.
6. After authoring, one more independent pass compares every checklist line with the claims it maps to, for all 18 files, not a sample.

### Open questions

1. Approval of the fact-check results, so that authoring can start.
2. The scope of `common.md`: the threshold for rules stated by most platforms.
3. Pikabu Games: which publishing route the checklist covers.
