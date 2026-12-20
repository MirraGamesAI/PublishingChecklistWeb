### Poki Checklist

Requirements of Poki for a Unity WebGL game, from the Poki for Developers guide and developer terms, tagged by Poki's own split between hard requirements and advice. Use it together with the common checklist.

Checked on 2026-12-19.

### A. Build

- [ ] A1. `Required` The game makes no requests to third-party URLs unless Poki has approved each one under the external resources policy. [1, 2]
  - Note: Poki blocks external requests by default.
- [ ] A2. `Required` Fonts, assets and libraries are bundled into the build, with no runtime requests to Google Fonts, external images or audio, or CDNs such as jsDelivr. [1, 2]
- [ ] A3. `Required` All development tools, debug code and testing artifacts are removed before publication. [1]
- [ ] A4. `Required` Custom HTML in `index.html` is wrapped in `<!-- poki include body -->` and `<!-- poki include end -->`. [3]
  - Note: Poki's upload system rewrites `index.html`.
- [ ] A5. `Recommended` The build is exported as WebAssembly. [3]
  - Note: this cuts file size by roughly 30%.
- [ ] A6. `Recommended` WebGL compression is set to Disabled. [3]
- [ ] A7. `Recommended` Enable Exceptions is set to None. [3]
  - Note: the Publishing settings part of the same page gives Explicitly Thrown Exceptions Only.
- [ ] A8. `Recommended` Name Files As Hashes is on. [3]
- [ ] A9. `Recommended` Data Caching is enabled, so the browser caches asset files. [3]
- [ ] A10. `Recommended` Strip Engine Code is on and Managed Stripping Level is High, or Medium if High breaks the game. [3]
- [ ] A11. `Recommended` Unused built-in modules such as VR, XR and Terrain, and third-party plug-ins, are disabled. [3]
- [ ] A12. `Recommended` API Compatibility Level is set to the .NET 2.0 subset. [3]
- [ ] A13. `Recommended` URP projects disable post processing. [3]
- [ ] A14. `Recommended` All textures are compressed, with Crunch Compression at 92, or 60 if the quality is too low. [3]
- [ ] A15. `Recommended` Asset Bundles use LZ4 instead of LZMA, or stay uncompressed for Poki's server to compress. [3]

### B. Loading and performance

- [ ] B1. `Recommended` The initial download is 5 MB or less and the total download is 8 MB or less. [4]
  - Note: an unoptimized empty Unity build is around 11 MB.
- [ ] B2. `Recommended` The initial download stays small with progressive loading: the menu, tutorial and first stage load first, and the rest loads in the background. [1, 5]
  - Note: players tend to leave for another game when loading takes more than 10 seconds. [1]
- [ ] B3. `Recommended` The loading screen shows a loading bar. [5]
- [ ] B4. `Recommended` Game objects, particle systems and other entities are pooled instead of being created and destroyed repeatedly. [3]

### C. SDK integration

- [ ] C1. `Required` The SDK is initialized as early as possible with `PokiUnitySDK.Instance.init()`. [3]
- [ ] C2. `Required` `gameLoadingFinished()` fires when loading completes. [6]
- [ ] C3. `Recommended` The game uses the Poki Unity template and C# class instead of calling the JavaScript SDK directly. [3]
  - Note: they cover Unity 5.6+, 2020, 2022 and Unity 6 builds.
- [ ] C4. `Recommended` The game keeps loading when `PokiSDK.init()` fails. [7]

### D. Game events

- [ ] D1. `Required` SDK events are implemented correctly before the web fit test and in every release. [1]
- [ ] D2. `Required` `gameplayStart()` fires on the player's first input, not on load, and on every return to gameplay. [1, 3]
  - Note: conversion to play counts visitors who reach the first `gameplayStart()`, so it is in place before the web fit test. [8]
- [ ] D3. `Required` `gameplayStop()` fires on every gameplay interruption: pause, menu open, level end, cutscene and game over. [1, 3]
  - Note: an ad shown without interrupting gameplay, such as from a menu, needs no `gameplayStop()` or `gameplayStart()` around it. [6]
- [ ] D4. `Required` The same SDK event never fires twice in a row, such as 2 `gameplayStart()` calls. [1]
- [ ] D5. `Required` No SDK event fires during a midroll or a rewarded video. [1]
- [ ] D6. `Required` Pausing and resuming with Esc or Space fires the matching gameplay events. [1]
- [ ] D7. `Required` The game includes no third-party trackers. [9]
- [ ] D8. `Required` No Google product, Google Analytics included, is used as an external resource; Poki cannot approve them. [2]
  - Note: other analytics such as GameAnalytics, ByteBrew or in-house tools are reviewed case by case.
- [ ] D9. `Required` `measure()` values contain no `/` or `^`. [10]
  - Unity: call `PokiUnitySDK.Instance.measure(category, what, action)`.
- [ ] D10. `Required` `measure()` events do not duplicate ad impressions or completions, which the SDK tracks itself. [10]
- [ ] D11. `Recommended` A single progress attempt sends either complete or fail, never both. [10]
- [ ] D12. `Recommended` Progress and interaction event pairs share the same category and what values and differ only in action. [10]
- [ ] D13. `Recommended` The SDK event flow is checked in the Poki Inspector before review. [3]

### E. Ads

- [ ] E1. `Required` The Poki SDK is the only ad system in the game. [1]
- [ ] E2. `Required` The game implements `commercialBreak()`, `rewardedBreak()` or both, as fits the game. [1]
- [ ] E3. `Required` `commercialBreak()` fires only when the player leaves a pause and heads back into gameplay, never from gameplay into a level select. [1]
  - Note: dress-up games may also fire it when switching clothing categories.
  - Note: the SDK overview page calls it at every natural stop where the player is about to head back into gameplay. [6]
- [ ] E4. `Required` The game has no own ad timers or cooldowns. [1]
  - Note: Poki manages ad frequency.
- [ ] E5. `Required` `rewardedBreak()` fires only on the player's explicit choice, and the game makes clear beforehand that an ad follows. [6]
- [ ] E6. `Required` Rewarded videos are optional and never block core gameplay or progress. [1, 11]
  - Note: a game that requires an ad to progress fails review.
- [ ] E7. `Required` One reward never needs more than 1 video. [1]
- [ ] E8. `Required` No reward is granted when the rewarded video was not shown, including when an ad blocker is detected. [1, 7]
- [ ] E9. `Required` The same action is never rewarded twice. [1]
- [ ] E10. `Required` A standard continue button always appears at the same time as the rewarded one. [1]
- [ ] E11. `Required` The standard button is the same size as or larger than the reward button and sits next to or above it. [1]
- [ ] E12. `Required` Rewarded buttons are never green, carry a clear video icon, and are not placed to trick players into clicking. [1]
- [ ] E13. `Required` The game stays fully playable with an ad blocker active and shows no custom ad-blocker message. [1]
  - Note: Poki handles ad-blocker messaging.
- [ ] E14. `Recommended` `commercialBreak()` is called before every `gameplayStart()` once the player shows intent to continue. [3]
- [ ] E15. `Recommended` The game signals as many `commercialBreak()` opportunities as it can; Poki decides which calls show an ad. [6]
- [ ] E16. `Recommended` The non-rewarded option sits in the primary position. [12]
- [ ] E17. `Recommended` A received reward is confirmed with animation, sound or a visual celebration, and is equipped or activated automatically where possible. [1]
- [ ] E18. `Recommended` Rewarded prompts and popups pushing players toward rewarded videos are few. [1, 12]
- [ ] E19. `Recommended` Players can choose between spending earned coins or watching a video for the same reward. [12]
- [ ] E20. `Recommended` During Soft Release, the game reaches at least 1 ad per daily active user with a healthy midroll and rewarded split. [13]

### F. Purchases

- [ ] F1. `Required` The game has no in-game UI for buying currency or removing ads. [1]
  - Note: in-app purchases are not available on Poki; ads are the only monetization.
- [ ] F2. `Recommended` The game uses one simple currency, with no secondary currency such as gems plus coins. [1, 12]

### G. Saves and accounts

- [ ] G1. `Required` `localStorage` calls are wrapped in try/catch, and the game stays playable in incognito mode. [1]
- [ ] G2. `Required` Progress is saved where appropriate, or players are told clearly that progress is not saved on exit. [1]
- [ ] G3. `Required` The game collects no personal information and has no email login or Google or Facebook sign-in. [2]
- [ ] G4. `Required` With Poki User Accounts, `PokiSDK.login()` is called only after a player action that needs an account, never automatically on load. [14]
  - Note: a successful login triggers a full page refresh.
- [ ] G5. `Required` The `getToken()` JWT is used only to verify the player with Poki. [14]
  - Note: the token expires after 1 minute.
- [ ] G6. `Recommended` `getUser()` is called after the game loads to handle logged-in, logged-out and post-refresh states. [14]
  - Note: `getUser()` and `getToken()` throw when User Accounts is disabled or the player opted out, so the calls need error handling.
- [ ] G7. `Recommended` The backend uses the verified `user_id`, unique per game, as its primary user identifier. [14]
- [ ] G8. `Required` For logged-in players, the cloud save is 1 MB or less after gzip compression. [14]
  - Note: the SDK syncs `localStorage` and IndexedDB to the cloud automatically; a save over the limit disables cloud saves for that player.
- [ ] G9. `Recommended` Data that stays out of the cloud save uses keys or stores prefixed with `poki_ignore`. [14]
- [ ] G10. `Required` AUDS updates and deletes send the create secret or the game's admin token; a game that updates with the secret stores it, as it is never returned again. [15]
  - Note: AUDS is a prototype and works only for games live on Poki.

### H. Controls

- [ ] H1. `Required` Controls match the device: mobile controls on phones and tablets, keyboard instructions on desktop. [1]
- [ ] H2. `Required` Keyboard-controlled games pause and resume with Esc or Space. [1]
- [ ] H3. `Required` Scrolling inside the game viewport does not scroll the parent page. [1]
- [ ] H4. `Recommended` Space and arrow keys do not scroll the Poki page around the game. [7]
- [ ] H5. `Recommended` Alternative control methods such as mouse-only input, drag steering, auto acceleration or customizable keys are supported where possible. [16]
- [ ] H6. `Recommended` Menus work with mouse and keyboard: WASD or arrows to move, and Space or Enter for the primary button. [17]

### I. Screen and interface

- [ ] I1. `Required` The game supports desktop, mobile and tablet. [1]
- [ ] I2. `Required` On mobile, the game covers the full screen in portrait, landscape or both. [1]
- [ ] I3. `Required` The game uses a 16:9 aspect ratio and scales to cover the full canvas. [1]
- [ ] I4. `Required` The game scales proportionally to 640x360, 836x470 or 1031x580. [1]
- [ ] I5. `Required` The experience is consistent across screen sizes and input methods. [1]
- [ ] I6. `Required` All cutscenes and intro sequences can be skipped. [1]
- [ ] I7. `Recommended` On mobile, the game supports portrait. [5]
  - Note: portrait-playable games become eligible for Gamebar Display ads in the mobile title bar. [11]
- [ ] I8. `Recommended` Menus and UI screens are few, and first-time players go straight into gameplay without splash screens, title screens or level selects. [1, 5]
- [ ] I9. `Recommended` Tutorials are visual rather than text-heavy, and actions and buttons are introduced over the first few levels. [1, 5]

### J. Localization

- [ ] J1. `Recommended` Text-heavy games offer multiple languages for UI and in-game text. [1]
- [ ] J2. `Recommended` Text fields and layouts fit longer translated strings. [1, 18]
- [ ] J3. `Recommended` All game text lives in one place, such as a single `.json` file. [18]
- [ ] J4. `Recommended` The initial language comes from `PokiSDK.getLanguage()`, and an unsupported language falls back to a supported one. [18]
  - Note: `getLanguage()` returns a lowercase base language code.
- [ ] J5. `Recommended` The detected language is the default, and a manual choice in the menu overrides it. [18]
- [ ] J6. `Recommended` Language priority starts with English, French, Italian, German and Spanish, plus Turkish. [18]
- [ ] J7. `Recommended` Each supported language and the fallback are tested with the Poki Inspector language selector. [18]

### K. Audio and pause

- [ ] K1. `Required` Audio is muted and input is disabled while an ad plays. [1, 3]
- [ ] K2. `Recommended` Audio clips are set to Mono. [3]
- [ ] K3. `Recommended` Redundant audio formats, such as extra `.m4a` copies, are removed. [3]

### L. Multiplayer (If used)

- [ ] L1. `Required` Username input uses strict profanity filtering based on the bad-words list Poki provides. [1]
- [ ] L2. `Required` Externally hosted multiplayer servers are used only after Poki approves them through the CSP request process. [2]
- [ ] L3. `Recommended` Players express themselves through an emoji system. [16]
- [ ] L4. `Recommended` For the web fit test, the game connects to existing servers or adds bots so lobbies fill. [8]

### M. Content

- [ ] M1. `Required` The game has no bullying, abuse, stereotypes or sexism. [16]
- [ ] M2. `Required` The game has no graphic violence, including open or infected wounds and visible body fluids. [16]
- [ ] M3. `Required` The game has no sustained scary themes. [16]
- [ ] M4. `Required` The game has no sexual content or inappropriate clothing. [16]
- [ ] M5. `Required` The game has no cheating, gambling, alcohol, tobacco or other offensive material. [16]
- [ ] M6. `Required` The game has no adult themes and no misused IP. [16]
  - Note: either leads to immediate rejection.
- [ ] M7. `Required` The game has no chat system. [16]
- [ ] M8. `Required` The game is not a direct copy or clone of another game. [16]
- [ ] M9. `Required` The game is not a downloaded template, an asset flip with little modification, or a repackaged APK. [16, 19]
- [ ] M10. `Required` The game, its name and its code infringe no one else's intellectual property rights. [9]
- [ ] M11. `Required` The developer complies with data protection laws, including the GDPR. [9]
- [ ] M12. `Required` For a game made with AI tools, the developer can show the tools used, the creation process, prompts and iterations on request. [16]
- [ ] M13. `Required` For a game made with AI tools, no AI watermark or prompt text is visible anywhere. [16]
- [ ] M14. `Required` For a game made with AI tools, all content is playtested and no untested generated content ships. [16]
- [ ] M15. `Recommended` For a game made with AI tools, visuals are clean, sharp and consistent, and all dialogue is reviewed for grammar, pacing and tone before submission. [16]
- [ ] M16. `Recommended` The game is designed web-first, not as a mobile port. [16]
- [ ] M17. `Recommended` The core loop is around 3 minutes, with about an hour of content. [17]
- [ ] M18. `Recommended` Gameplay lets the player act continuously, without waiting or downtime. [17]
- [ ] M19. `Recommended` Early levels are easy to finish, and difficulty scales up from there. [5]

### N. Links and branding

- [ ] N1. `Required` The game has no splash screens; a studio logo on the loading screen is allowed. [1]
- [ ] N2. `Required` The game opens no outgoing link directly; every button that opens an external link calls `PokiSDK.openExternalLink('URL')`. [1]
- [ ] N3. `Required` A game that links externally or uses approved external services has an accessible in-game privacy policy, publicly hosted, up to date and not a Google Doc. [1, 2]

### O. Store page

- [ ] O1. `Required` A static thumbnail exists before the player fit test starts. [20]
- [ ] O2. `Required` For global release, the game has both a static and an animated thumbnail. [1, 21]
  - Note: the animated thumbnail is added in Soft Release. [21]
- [ ] O3. `Required` The thumbnail is a full-bleed square of at least 628x628 px, with no borders, padding or letterboxing. [20]
  - Note: Poki applies rounded corners.
- [ ] O4. `Required` The thumbnail composition stays legible at both large and small tile sizes. [20]
- [ ] O5. `Recommended` The thumbnail has no title or other text, keeps clear of the Poki background color `#83FFE7`, and closely matches the actual game. [20]
- [ ] O6. `Required` The animated thumbnail is a muted 1:1 square video of 1080x1080 or larger, at 50 fps or higher, lasting 4 to 6 seconds. [21]
- [ ] O7. `Recommended` The animated thumbnail shows 2 to 3 scenes of about 1 to 2 seconds each, with the cursor and non-essential UI hidden and the action centered. [21]

### P. Submission and review

- [ ] P1. `Required` The submission form includes 3 gameplay screenshots in PNG, JPEG or WebP, each 5 MiB or less. [22]
- [ ] P2. `Recommended` The submitted browser build opens without a login. [22]
- [ ] P3. `Required` External resources are requested in the game's CSP settings with the exact links and a short explanation of their use. [2]
- [ ] P4. `Recommended` After the requested external services are reviewed, the latest build is uploaded again so the cache resets and requests unblock. [2]
- [ ] P5. `Required` Every Unexpected Behavior Detected warning in the Poki Inspector is resolved. [23]
- [ ] P6. `Recommended` Every QA module in the Poki Inspector is checked before submitting. [23]
- [ ] P7. `Required` To pass the player fit test, average playtime is over 3 minutes and at least 25% of plays last over 3 minutes. [24]
- [ ] P8. `Recommended` Before a review request, conversion to play is 65% or higher and average playtime is 5+ minutes, or 10+ for management and simulation games. [25]
  - Note: Unity games typically reach about 60 to 65% conversion to play even when well optimized. [19]
- [ ] P9. `Recommended` During Soft Release, the developer is available to ship updates and fixes and monitors the error details section of the dashboard. [13]
- [ ] P10. `Required` Under a web-exclusive deal, the same game is not published on other web portals or aggregators. [26]

### Good to know

- Every new game version passes a content moderation check before testing, unless the game is already in QA, Soft Release or Global Release. [16]
- Buggy or broken gameplay and excessive load size or poor performance are among the most frequent quality reasons Poki declines a game. [16]
- Poki may decline more similar games when a genre or trend is crowded. [16]
- Poki's audience includes kids and is majority mobile; desktop-only games are at a disadvantage. [16, 27]
- Each playtest returns 10 recordings with inputs, console output, duration, country and device type, and can be repeated without limit. [25, 28]
- The player fit test shows the game to 500 players, measures playtime only, unlocks after at least 10 watched playtest recordings, and runs up to 2 times per day. [24]
- The web fit test shows the game on real category pages to around 10,000 players, cannot be stopped once started, and can be repeated. [8, 25]
- The web fit test page gives about 3 to 5 days for the test; the how testing works page gives roughly 7 days. [8, 25]
- Each web fit metric is scored 0 to 5, where 3 means at or above the category average. [8]
- `commercialBreak()` and `rewardedBreak()` are not needed for the web fit test; placeholder ads show if present. [8]
- The final review takes 1 to 2 weeks; after passing it, agreement, QA, Soft Release and Global Release take roughly 2 to 3 months. [29]
- QA checks the game against the requirements and returns a QA report until it passes. [13]
- Soft Release lasts around 2 to 3 weeks and cannot be skipped; updates go up as a new build with a review request, and Poki support publishes the approved version. [13]
- A rewarded break resets Poki's ad timer, so no midroll follows right after it. [6]
- Fullscreen is enabled by Poki case by case; not every game gets it. [21]
- On mobile, the Poki Pill is 46x62 px on screens narrower than 1211 px and 92x64 px on wider screens. [3]
- `movePill(topPercent, topPx)` moves the Poki Pill on mobile, but not below 50% of the game area; the default is `movePill(0, 24)`. [3]
- Up to 4 screenshots in the Unity project's screenshots folder show in the Poki Unity loader. [3]
- After the web fit test, thumbnail changes need sign-off from Poki Developer Support; after release, the thumbnail changes only with a substantial content update. [20]
- Up to 4 suggested categories can be picked for the game. [30]
- Externally hosted leaderboard services are reviewed case by case. [2]
- Poki's Netlib peer-to-peer networking library is in beta, and its API can change. [31]
- Poki prefers web-exclusive deals, which run for 5 years by default; Discord and YouTube Playables count as web, and the real terms are set in the agreement. [32]
- Non-exclusive deals pay a one-time flat license fee with no revenue share. [32]
- The developer gets 100% of revenue from players who come directly to the game, and revenue from players brought by Poki.com or Poki marketing is split 50/50. [26]
- Under the developer terms, Poki pays nothing for distribution during testing; paid partnerships need a separate agreement. [9]
- Poki pays by wire transfer or PayPal in the developer's preferred currency, and billing information cannot change during a payment cycle. [33]

### Not documented

- A hard maximum build size; the 5 MB and 8 MB figures are guidance.
- Minimum payout and payment schedule.
- Target frame rate and memory budget.

### Sources

1. [Requirements](https://developers.poki.com/guide/requirements-quality)
2. [External resources policy](https://developers.poki.com/guide/external-resources-policy)
3. [PokiSDK for Unity](https://developers.poki.com/guide/sdk-unity)
4. [Choosing your web game engine](https://developers.poki.com/guide/web-engine)
5. [Easy access and onboarding](https://developers.poki.com/guide/easy-access)
6. [SDK overview and events](https://developers.poki.com/guide/sdk-overview)
7. [PokiSDK for HTML5](https://developers.poki.com/guide/sdk-html5)
8. [Web fit test](https://developers.poki.com/guide/web-fit-test)
9. [Terms and Conditions Poki for Developers (2024-03-13)](https://app.poki.dev/2024.03.13_Terms_and_Conditions_Poki_for_Developers.pdf)
10. [Game Events](https://developers.poki.com/guide/game-events)
11. [Monetization overview](https://developers.poki.com/guide/how-monetization-works)
12. [Monetization tips](https://developers.poki.com/guide/monetization)
13. [Release process](https://developers.poki.com/guide/release-process)
14. [User Accounts](https://developers.poki.com/guide/accounts)
15. [AUDS: Arbitrary User Data Store](https://developers.poki.com/guide/auds)
16. [Content and player safety](https://developers.poki.com/guide/content-player-safety)
17. [Engagement](https://developers.poki.com/guide/engagement)
18. [Localization](https://developers.poki.com/guide/localization)
19. [Interpreting your test results](https://developers.poki.com/guide/reading-results)
20. [Game thumbnail](https://developers.poki.com/guide/game-thumbnail)
21. [Your game page](https://developers.poki.com/guide/your-game-page)
22. [Submit your game form](https://developers.poki.com/guide/share)
23. [Poki Inspector](https://developers.poki.com/guide/inspector)
24. [Player fit test](https://developers.poki.com/guide/player-fit-test)
25. [How testing works](https://developers.poki.com/guide/how-testing-works)
26. [Working with Poki](https://developers.poki.com/guide/working-with-poki)
27. [What we look for](https://developers.poki.com/guide/what-we-look-for)
28. [Playtesting](https://developers.poki.com/guide/playtesting)
29. [Final review](https://developers.poki.com/guide/final-review)
30. [Poki for Developers platform](https://developers.poki.com/guide/p4d-platform)
31. [Poki Networking Library (Netlib)](https://developers.poki.com/guide/netlib)
32. [How we partner with you](https://developers.poki.com/guide/revenue-deal-types)
33. [Payouts and billing](https://developers.poki.com/guide/payouts-billing)
