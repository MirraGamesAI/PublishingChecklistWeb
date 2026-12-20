### GamePix Checklist

Requirements of GamePix for a Unity WebGL game, built with the GamePix Unity plugin or calling the GamePix JavaScript SDK. Items that name the JavaScript SDK hold only for a build that calls it. Use it together with the common checklist.

Checked on 2026-12-19.

### A. Build

- [ ] A1. `Required` Unity is installed with WebGL Build support. [1]
  - Note: the Unity plugin supports Unity 2019.x to 2023.x and 6000.0 to 6000.6.
- [ ] A2. `Required` The Unity console shows no errors before the build. [1]
- [ ] A3. `Required` The game loads its resources from relative paths. [2]
- [ ] A4. `Recommended` The project uses the latest supported Unity release, not 2021.1 or older and not 2021.2. [1]
- [ ] A5. `Recommended` The project uses the latest GamePix plugin build for its Unity version range. [1]
  - Note: the plugin is installed in `Assets/Plugins/GamePix`.
- [ ] A6. `Recommended` All Unity packages are updated to recent versions before the build. [1]
- [ ] A7. `Recommended` The project is backed up or under version control before a plugin build. [1]
  - Note: the plugin build overrides WebGL texture and sound import settings for maximum quality and clears the `html5` folder.
- [ ] A8. `Recommended` The build does not use the Safe build option that keeps the project's own WebGL texture and sound settings. [1]
  - Note: for a too large WebGL data file, a compressed safe build lossy-compresses textures and sounds, or GamePix support helps.
- [ ] A9. `Recommended` Unused assets and packages are deleted from the `Assets` and `Packages` folders. [1]
- [ ] A10. `Recommended` The project adds no extra Unity packages. [1]
- [ ] A11. `Recommended` The project has no fonts, font assets, or font packages. [1]
- [ ] A12. `Recommended` The default Unity WebGL frame is removed. [2]
- [ ] A13. `Recommended` The viewport meta tag sets `user-scalable=NO`. [2]
- [ ] A14. `Recommended` After the plugin build opens the game in the browser, the game works correctly there. [1]

### B. Loading and performance

- [ ] B1. `Required` A loading screen shows during the initial game load. [2]
  - Unity: the GamePix Unity plugin adds the loading screen automatically.
- [ ] B2. `Recommended` The game runs no long-running background tasks. [1]
- [ ] B3. `Recommended` The game has no busy-wait loops, such as waiting on a `WWW` request. [1]
- [ ] B4. `Recommended` The code has no try-catch blocks. [1]

### C. Browser behavior

- [ ] C1. `Recommended` The game targets a default mobile browser (Safari, Android WebView) and tries to use only WebGL 1 without extensions. [1]

### D. SDK integration

- [ ] D1. `Required` The game uses no third-party SDKs; only the GamePix SDK and Xsolla SDKs, such as Xsolla Login, Pay Station, and Xsolla ID, are allowed. [2]
  - Note: a game with no SDK at all is also allowed.
- [ ] D2. `Required` In Unity, the GamePix plugin links the SDK and runs the lifecycle (loading, loaded, gameStart) and pause and resume; the game does not integrate them manually. [1]
- [ ] D3. `Required` A build that calls the JavaScript SDK loads it before the game bundle or framework starts. [3]
- [ ] D4. `Required` A build that calls the JavaScript SDK registers pause and resume handlers with `GamePix.events.on`. [3, 4]
- [ ] D5. `Recommended` A new build that calls the JavaScript SDK uses the modern APIs, not the legacy flat aliases or `sendScore`, `sendLevel`, `gameStop`, and `gameAction`. [3]

### E. Game events

- [ ] E1. `Required` The game sends no external analytics, such as Google Analytics, Universal Analytics, or Tag Manager. [2]
- [ ] E2. `Required` In manual lifecycle, the game calls `GamePix.lifecycle.loaded()` when it can be shown and `GamePix.lifecycle.gameStart()` when real gameplay starts. [3]
  - Note: `loaded()` resolves even when no GamePix Player is present or answering, so it never blocks the game.
- [ ] E3. `Recommended` A build that calls the JavaScript SDK uses manual lifecycle: `window.GamePixConfig = { lifecycle: 'manual' }`. [3]
- [ ] E4. `Recommended` In a build that calls the JavaScript SDK, `GamePix.lifecycle.loading(percentage)` reports integer progress from 0 to 100 that only increases. [3]
- [ ] E5. `Recommended` The game signals positive and negative moments: `Gpx.Events.HappyMoment` and `Gpx.Events.SadMoment` in Unity, or `GamePix.happyMoment()` and `GamePix.sadMoment()` after `loaded()`. [1, 3]
  - Note: signal types use short snake_case names that stay the same across game versions. [3]
- [ ] E6. `Recommended` A new Unity game does not call the deprecated `Gpx.Events.UpdateScore`. [1]

### F. Ads

- [ ] F1. `Required` All ads come through the GamePix ad APIs; the game shows no external ads. [2]
- [ ] F2. `Required` No ad is triggered by a timer. [2]
- [ ] F3. `Required` In Unity, an interstitial or rewarded ad is never requested again before the previous one shows; no `[GPX] Interstitial ad already called` or `[GPX] Reward ad already called` message remains. [1]
  - Note: a Unity ad call made while an ad of the same type is in progress runs its `onFail` callback at once. [5]
- [ ] F4. `Required` A build that calls the JavaScript SDK makes ad calls only after `loaded()` has completed. [3]
- [ ] F5. `Required` Before a rewarded ad, the game clearly states the required action and the reward. [2]
- [ ] F6. `Required` Icons for rewarded actions and rewards are easy to recognize and understand. [2]
- [ ] F7. `Required` The player is never forced into a rewarded ad and can always skip or dismiss it. [2, 3]
  - Note: a build that calls the JavaScript SDK calls `GamePix.ads.reward()` only when the player explicitly chooses to watch an ad for a reward. [3]
- [ ] F8. `Required` The reward is granted only on success: in `onSuccess` of `Gpx.Ads.RewardAd` in Unity, after the full ad, or when the JavaScript SDK reward Promise resolves with `success` true. [1, 3]
- [ ] F9. `Recommended` Interstitial ads show at natural breaks, for example after a completed level, at game over, on return to the menu, or between sessions, and not during gameplay. [2, 3]
  - Unity: call `Gpx.Ads.InterstitialAd`, for example when the player finishes a level. [1]
- [ ] F10. `Recommended` The game does not trigger several ads at the same time and does not show ads too often. [2]
- [ ] F11. `Recommended` A build that calls the JavaScript SDK waits for the interstitial Promise before requesting another interstitial. [3]
  - Note: a new call cancels the earlier one.
- [ ] F12. `Recommended` In Unity, the `prompt` argument of `Gpx.Ads.RewardAd` stays false when the game has its own reward button and is used only when the ad starts without a player choice. [1]

### G. Purchases (If used)

- [ ] G1. `Recommended` While the non-modal Xsolla Backpack card from `GamePix.user.showBackpack()` is open, the game pauses itself if needed. [3]
  - Note: the card opens from a player action and does not pause the game.

### H. Saves and accounts

- [ ] H1. `Required` In a build that calls the JavaScript SDK, saves are read by known key names with `getItem`, never by enumerating `localStorage`. [3]
  - Note: progress in `localStorage` syncs with the GamePix Player automatically; anything written there before the SDK loads is lost.
- [ ] H2. `Required` A guest can always play; the login flow starts only when the player chooses to log in. [1, 3]
- [ ] H3. `Required` Login is requested only from a click or tap handler, never at startup or from a timer: `Gpx.User.RequestLogin` in Unity, `GamePix.user.requestLogin()` in the JavaScript SDK. [1, 3]
- [ ] H4. `Required` In a build that calls the JavaScript SDK, the game keeps running and is not paused while the player logs in. [3]
- [ ] H5. `Required` A game with its own backend keys players by the stable user id, never by `user.username`; with the JavaScript SDK, the backend takes the id from the verified token `sub`. [1, 3]
- [ ] H6. `Required` With the JavaScript SDK, a backend that accepts the GamePix Game Token verifies it as an RS256 JWT against the GamePix JWKS, checking `iss`, `aud` (`gpx:game:<gameId>`), and `exp`. [3]
- [ ] H7. `Required` With the JavaScript SDK, the backend takes player identity only from the verified token, never from a value the game sends. [3]
- [ ] H8. `Required` The token goes only to the game's own backend over HTTPS and is never logged, stored in `localStorage`, cookies, or `PlayerPrefs`, or sent to third parties. [1, 3]
  - Note: the Unity plugin guide also allows sending the token to Xsolla APIs. [1]
- [ ] H9. `Recommended` In a build that calls the JavaScript SDK, critical progress is saved in `localStorage`; IndexedDB storage is not synchronized. [3]
- [ ] H10. `Recommended` In a build that calls the JavaScript SDK, complex or structured data goes to the developer's own backend, keyed by the GamePix user id. [3]
- [ ] H11. `Recommended` The game gets the token from `getUser()`, or `Gpx.User.GetUser` in Unity, each time it needs it instead of storing it. [1, 3]
  - Note: the token is valid for 15 minutes, and the SDK renews it. [3]
- [ ] H12. `Recommended` In a build that calls the JavaScript SDK, when the backend rejects the token as expired, the game calls `getUser()` again and retries once; on 401 it treats the player as a guest. [3]

### I. Controls

- [ ] I1. `Recommended` The CSS `body` sets `-ms-touch-action: none` and `touch-action: none`. [2]

### J. Screen and interface

- [ ] J1. `Required` The game resizes to fit the iframe and is tested in an iframe of at least 640x480 px. [2]
  - Unity: the default canvas width and height set the aspect ratio, which stays constant while the canvas resizes. [1]
- [ ] J2. `Required` The main menu has no quit (X) button. [2]
- [ ] J3. `Required` The game shows no system popups. [2]
- [ ] J4. `Recommended` The canvas is always centered. [2]
- [ ] J5. `Recommended` If the game does not fit in fullscreen, a full-background sprite is added to the `canvas-working-area`. [2]
- [ ] J6. `Recommended` Screen size is read from `window.innerWidth` and `window.innerHeight`. [2]
- [ ] J7. `Recommended` Rotation is detected with the `resize` event, not native rotation events. [2]
- [ ] J8. `Recommended` Gameplay works in both orientations, with no "Rotate Your Device" prompt. [2]

### K. Localization

- [ ] K1. `Required` English is the default when the user's language is not supported. [2]
- [ ] K2. `Recommended` The game automatically displays the user's system language. [2]
  - Note: the JavaScript SDK guide uses the language chosen by the GamePix Player, from `GamePix.lang()`, with English for unsupported languages. [3]
  - Unity: `Gpx.CurrentLanguage` gives the player's preferred language. [1]

### L. Audio and pause

- [ ] L1. `Required` The game and its music and sound effects pause while an ad plays; audio resumes after the ad ends. [2]
  - Unity: the plugin pauses Unity time-dependent events and sounds during ads. [1]
- [ ] L2. `Required` Audio stops automatically on an incoming phone call, when the browser is paused, or when the user starts a call. [2]
- [ ] L3. `Required` In a build that calls the JavaScript SDK, the pause handler mutes game audio, and resume restores it by the game's own mute setting. [3]
  - Note: the SDK calls the pause handlers when an ad is requested and the resume handlers when it ends.
  - Note: browser audio-unlock policies are the game's or engine's job; the SDK only detects the first interaction.
- [ ] L4. `Required` In a build that calls the JavaScript SDK, pause and resume handlers are idempotent and safe to call more than once in a row. [3]
- [ ] L5. `Recommended` In Unity, time-independent logic checks the read-only `Gpx.IsGamePaused` flag during ads. [1]
- [ ] L6. `Recommended` The game pauses and resumes on document visibility changes only; clicks outside the iframe do not stop it. [2]

### M. Social features

- [ ] M1. `Required` The game contains no social media SDKs. [2]

### N. Multiplayer (If used)

- [ ] N1. `Required` An online multiplayer game reports the room with `updateRoom()` on every room change and calls `leftRoom()` when the player leaves. [2]
  - Note: a game that uses GamePix invites keeps making these calls for guest players too. [3]
- [ ] N2. `Required` The `roomId` passed to `updateRoom()` is a non-empty string of 128 characters or less. [3]
- [ ] N3. `Required` `inviteParams` is a flat object of 16 keys or less and 1 KB or less as JSON; keys use `A-Z`, `a-z`, `0-9`, and `_`, 32 characters or less. [3]
  - Note: values are strings of 256 characters or less, finite numbers, or booleans.
- [ ] N4. `Required` A room reported as joinable carries `inviteParams`. [3]
- [ ] N5. `Required` `inviteParams` holds nothing secret besides the room's join code. [3]
- [ ] N6. `Required` The game treats `inviteParams` as untrusted input and never inserts it into HTML without escaping. [3]
- [ ] N7. `Required` At startup, before creating a room, the game checks `inviteParams` and takes an invited player straight to the inviter's room. [2, 3]
- [ ] N8. `Required` The backend checks that an invited room exists and is not full, and handles a room that is gone or full. [2]
- [ ] N9. `Required` The multiplayer backend accepts guests with its own anonymous identity, or the game shows a message or a Log in button. [2]
- [ ] N10. `Required` For guests, the buttons for `getFriends()`, `showInvite()`, and `joinFriend()` are hidden or become Log in; these calls return 401 for guests. [3]
- [ ] N11. `Required` An in-game invite button calls `showInvite()` only on the player's press and only in a joinable room; elsewhere it is hidden or disabled. [2]
  - Note: an own invite button is optional, since the GamePix Player has one.
- [ ] N12. `Recommended` When started with `isInstantMultiplayer`, the game skips menus and opens a private room or the room-creation screen. [2]
  - Note: optional; a game without this support starts normally.

### O. Content

- [ ] O1. `Required` The game contains no malicious code. [2]
- [ ] O2. `Required` The game has no explicit or suggestive content. [2]
- [ ] O3. `Required` The game and its assets contain no religious symbols or content. [2]
- [ ] O4. `Required` The game infringes no trademarks or copyrights; the developer is fully responsible for this. [2]
- [ ] O5. `Required` All images in the game and its promotion, including banners and icons, respect image rights and others' IP. [2]
- [ ] O6. `Required` Code and assets from a game template are licensed for publishing on GamePix. [2]

### P. Links and branding

- [ ] P1. `Required` The game has no external links of any form. [2]
- [ ] P2. `Required` The game has no "More Games" or "Rate Us" buttons. [2]
- [ ] P3. `Required` The game has no privacy policy links. [2]
- [ ] P4. `Required` The game has no logos with readable URLs. [2]

### Q. Store page

- [ ] Q1. `Required` The game name is the same in the namespace and in the display. [2]
- [ ] Q2. `Required` The icon and cover represent the game. [2]
  - Note: the guidelines also ask for good quality.
- [ ] Q3. `Required` The cover shows the game title; a title on the icon is optional and matches the game title. [2]
- [ ] Q4. `Required` The description matches the game, covers its theme, mission, characters, and how to play, and the title in it matches the game title. [2]

### R. Submission and review

- [ ] R1. `Required` Only a complete game is submitted; drafts and demos are not approved. [2]
- [ ] R2. `Required` A Unity plugin build is submitted as a single `.gpx` file. [2]
  - Note: the file is a `CompanyName_GameName_GameVersion.gpx` archive that GamePix optimizes and minifies after upload. [1]
- [ ] R3. `Required` A game built with the GamePix Unity plugin is tested in Unity, not in the my.gamepix testkit. [2]
  - Note: the signed-in SDK Testing Toolkit checks a GamePix SDK integration from an online game address or an uploaded local build. [6]
- [ ] R4. `Required` A multiplayer game checks "SDK integration" and "Multiplayer SDK integration" in its game info on the dashboard. [2]

### Good to know

- A submitted game that is already in the GamePix catalog can be refused approval. [2]
- With Allow Distribution on, the game is also distributed on third-party sites for extra revenue; without it, only on gamepix.com. [2]
- GamePix provides a dashboard to monitor game performance and earnings. [2]
- Unauthorized websites may still embed the game in an iframe without permission. [2]
- GamePix currently offers the languages en, bg, de, el, fi, fr, it, nl, pl, and pt. [3]
- Accurate lifecycle data leads to a better evaluation and future ranking of the game. [3]
- Outside the GamePix Player, the JavaScript SDK simulates the Player, and `gpx_` URL parameters choose the simulated results. [3]
- The Unity plugin guide calls its best-practice tips optional. [1]
- The Unity plugin ships build instructions for AI agents in `Assets/Plugins/GamePix/GamePix.md`. [5]
- GamePix publishes an official YouTube playlist of SDK integration tutorials. [2]

### Not documented

- Revenue share.
- Payout threshold and schedule.
- Review time.
- Maximum build or data file size.
- Share buttons and share prompts.

### Sources

1. [Unity Plugin Integration Guide](https://partners.gamepix.com/sdk/doc/unity-plugin)
2. [Game Submission Guidelines](https://partners.gamepix.com/guidelines/submission)
3. [GamePix SDK Integration Guide v3 (JavaScript)](https://partners.gamepix.com/sdk/doc/javascript)
4. [SDK JS Doc](https://my.gamepix.com/sdk/doc) (login required)
5. [Unity Plugin Doc](https://my.gamepix.com/sdk/doc/unity-plugin) (login required)
6. [SDK Testing Toolkit](https://my.gamepix.com/sdk/toolkit) (login required)
