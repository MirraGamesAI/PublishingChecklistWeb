### CrazyGames Checklist

Requirements of CrazyGames for a Unity WebGL game, covering both Basic Launch and Full Launch (Full Implementation) rules. Use it together with the common checklist.

Checked on 2026-12-19.

### A. Build

- [ ] A1. `Required` The initial download is 50 MB or less. [1]
  - Note: with the SDK, it is measured from load start to the first gameplay start event; without the SDK, total file size is used.
- [ ] A2. `Required` For mobile homepage eligibility, the initial download is 20 MB or less. [1]
- [ ] A3. `Required` Total file size is 250 MB or less. [1]
- [ ] A4. `Required` The build has 1500 files or less. [1]
- [ ] A5. `Required` The build is compressed with Brotli or Gzip and is not a development build. [2]
- [ ] A6. `Required` Files in the bundle are referenced by relative paths only, never by absolute paths. [1]
- [ ] A7. `Required` Addressable files are uploaded with the build, not hosted elsewhere. [3]
  - Note: Addressables and StreamingAssets loading is supported only for Unity 2020 and newer.
- [ ] A8. `Required` The external asset folder keeps the name `StreamingAssets`. [3]
- [ ] A9. `Required` `Name Files As Hashes` stays disabled when progressive asset loading is used. [3]
  - Note: progressive asset loading is supported from Unity 6.6. [4]
- [ ] A10. `Required` A game that loads externally hosted files reaches gameplay within 20 seconds. [1]
- [ ] A11. `Required` A sitelock, if present, whitelists every CrazyGames domain and the origins of the CrazyGames iOS and Android apps. [1]
  - Note: the Unity SDK sitelocks the game automatically on start. [2]
- [ ] A12. `Required` An iframed game sitelocked with a CSP `frame-ancestors` header lists the app origins explicitly. [5]
- [ ] A13. `Recommended` The submitted build does not use the exception support setting `Full With Stacktrace`. [3]
- [ ] A14. `Recommended` With the CrazyGames custom build tool, every file from `Builds/CrazyGamesRelease` is uploaded. [6]

### B. Loading and performance

- [ ] B1. `Required` The game loads quickly and plays without errors or crashes. [7]
- [ ] B2. `Required` Physics behave the same at different refresh rates, such as 144 Hz and 165 Hz. [7]
- [ ] B3. `Recommended` Main-game content keeps loading while the player is in the tutorial. [8]
- [ ] B4. `Recommended` `Application.targetFrameRate` stays at its default `-1` on WebGL. [3]

### C. Browser behavior

- [ ] C1. `Required` The game works on Chrome and Edge. [1]
- [ ] C2. `Recommended` The game also runs well in Safari and Firefox. [4]
  - Note: a game that does not work well on Safari is disabled on Safari. [1]
- [ ] C3. `Required` The game runs smoothly on a Chromebook with 4 GB RAM. [1]
  - Note: otherwise the game is disabled on Chromium OS.

### D. SDK integration

- [ ] D1. `Required` For Full Launch, the game integrates the CrazyGames SDK and meets all integration requirements. [4, 9]
  - Note: in Basic Launch the SDK is optional.
- [ ] D2. `Required` SDK functionality is called only when `CrazySDK.IsAvailable` is true. [2]
  - Note: `CrazySDK.IsAvailable` does not work for iframed games.
- [ ] D3. `Required` No SDK method is called before the `CrazySDK.Init` callback. [2]
- [ ] D4. `Required` For compensation, the SDK is integrated for ads and kept on the latest supported version. [10]
- [ ] D5. `Recommended` SDK init runs in a separate loading scene, not in `RuntimeInitializeOnLoadMethod` methods. [2]
- [ ] D6. `Recommended` The SDK loading scene is the first scene in the build, with `nextSceneName` set on the `CrazySDKLoadingScene` object. [2]

### E. Game events

- [ ] E1. `Required` In Basic Launch with the SDK, a gameplay start event fires from the Game module when the player reaches game state. [1]
  - Note: the first gameplay start fires at a playable state, excluding menus and extra loading steps.
- [ ] E2. `Required` For Full Launch, the game sends gameplay start and stop events. [1]
- [ ] E3. `Required` `gameplayStart` is called whenever play starts or resumes: start, resume, revive, and next level. [11]
- [ ] E4. `Required` `gameplayStop` is called on every break, such as a menu, a level end, or a pause. [11]
- [ ] E5. `Required` `gameplayStop` is not called on focus loss or when the player leaves the game area. [11]
- [ ] E6. `Recommended` `happytime()` is used sparingly, for special achievements. [11]
- [ ] E7. `Recommended` `reportGameCompletedPercentage` reports 100 only when the player reaches a meaningful completion point. [11]
  - Note: the value is between 0 and 100.

### F. Ads

- [ ] F1. `Required` The game shows only ads requested through the CrazyGames SDK. [10, 12]
- [ ] F2. `Required` With the ads SDK integrated in Basic Launch, the game runs smoothly while ads are disabled. [12]
  - Note: ads are not allowed in Basic Launch and stay disabled even when integrated. [1]
- [ ] F3. `Required` Video ads never interrupt gameplay and appear at logical points. [12]
- [ ] F4. `Required` No midgame ad is tied to a navigational button such as main menu, settings, or shop. [12]
- [ ] F5. `Required` An unfilled ad call (`adError`) is handled and the game continues. [12, 13]
- [ ] F6. `Recommended` The first midgame ad waits until the tutorial ends or 3-5 minutes of play. [14]
  - Note: CrazyGames allows 1 midgame every 3 minutes at most; an earlier request returns `adError` with the code `adCooldown`. [12]
- [ ] F7. `Recommended` Ads and purchases appear only after a reasonable amount of gameplay. [12]
- [ ] F8. `Required` No level can be completed only by watching a rewarded ad. [12]
- [ ] F9. `Required` Rewarded ads are not offered too often or promoted too aggressively; a timer or a hidden request button limits them. [12]
- [ ] F10. `Required` One reward never needs more than one rewarded ad. [12]
- [ ] F11. `Required` The rewarded ad button never appears on an active gameplay screen. [12]
- [ ] F12. `Required` The rewarded ad button is easy to reach, in a consistent location. [12]
- [ ] F13. `Required` The continue-without-ad option has the same size, font, and color as the rewarded button. [12]
- [ ] F14. `Required` The skip or close button of a reward offer is never hidden or delayed. [12]
- [ ] F15. `Required` The offer shows that the reward needs an ad, for example with a video icon. [12]
- [ ] F16. `Required` An alternative to the ad is offered, such as buying the reward with coins. [12]
- [ ] F17. `Required` After `adFinished`, the game makes clear that the player got the reward. [12]
- [ ] F18. `Required` Every rewarded ad request passes an `adError` callback, and no reward is given on `adError`. [12, 13]
- [ ] F19. `Required` Out-of-lives rewarded ads are not offered on every death. [12]
- [ ] F20. `Required` Between two levels, the game offers a midgame ad or a rewarded continue, never both. [12]
- [ ] F21. `Recommended` When no rewarded ad is available, the game asks players to try again later. [12]
- [ ] F22. `Required` No in-game banner shows during gameplay. [12, 15]
- [ ] F23. `Required` In-game banners appear only on useful screens that stay open 5 seconds or more on average. [12]
- [ ] F24. `Required` The game shows 2 in-game banners per screen or less. [12]
- [ ] F25. `Required` Banners are fully inside the game window. [16]
- [ ] F26. `Required` In-game banners never block game UI at any game size, including mobile. [12]
- [ ] F27. `Required` In-game banners are clearly distinguishable from game content. [12]
- [ ] F28. `Recommended` Banners sit on a solid, neutral background container. [15]
  - Note: the ad requirements state that no background container or Advertisement label is needed. [12]
- [ ] F29. `Recommended` A margin of 10-15 px separates banners from clickable game UI. [15]
- [ ] F30. `Required` `CrazySDK.Banner.RefreshBanners()` runs after banners are shown or hidden, when a scene with visible banners loads, and after moving to another scene. [16]
  - Note: Unity supports static banners of 728x90, 300x250, 320x50, 468x60, and 320x100; responsive banners are not available.
- [ ] F31. `Required` Players with an ad blocker can play normally and are never penalized. [12, 13]
- [ ] F32. `Required` A feature blocked for ad-blocker users shows a notice that explains why. [12]
- [ ] F33. `Required` With an ad blocker, rewarded ad buttons are not left clickable without effect. [12]
- [ ] F34. `Required` The game uses no popup to handle ad blockers. [12]
- [ ] F35. `Recommended` Progress is saved, so a page refresh after turning off an ad blocker loses nothing. [13]

### G. Purchases (If used)

- [ ] G1. `Required` In-game purchases have CrazyGames approval and run in a Full Implementation with Xsolla as payment provider. [9, 10]
  - Note: in-game purchases and the store module are invite only. [17, 18]
- [ ] G2. `Required` Xsolla or other payment flows show only when `store.isAvailable` is true. [17]
- [ ] G3. `Required` Orders reference the CrazyGames `userId`. [17]
- [ ] G4. `Required` The PayStation widget has a working close button, and the session resumes after it closes. [17]
  - Unity: `paystation.jslib` sets `closeByClick` and `closeByKeyboard` to false.
- [ ] G5. `Required` If PayStation opens in a new tab, the shop tells players to allow popups. [17]
- [ ] G6. `Required` Any Back to the game link after payment is hidden. [17]
- [ ] G7. `Required` Payment statuses are handled so that no player is charged without being credited. [17]
- [ ] G8. `Required` Valuable items are granted only after the server or inventory confirms ownership. [18]
- [ ] G9. `Required` With client-side order tracking, the game stays on the shop screen until the purchase is attributed. [17]
  - Note: order tracking through the SDK is optional.
- [ ] G10. `Required` Inside the CrazyGames App, a mobile-friendly game hides or disables its web purchase UI and shows no purchase button or payment flow that cannot complete there. [5, 17]
- [ ] G11. `Required` Purchases in the CrazyGames mobile app use the store module `buyItem` method. [18]
- [ ] G12. `Required` Sandbox orders are disabled at submission. [17]
- [ ] G13. `Recommended` Displayed prices come from `GetCatalogItems` and are never cached or hard-coded. [18]
- [ ] G14. `Recommended` Purchases are offered only to signed-in users, not to guests. [17]

### H. Saves and accounts

- [ ] H1. `Required` Data module storage is 1 MB or less. [19]
- [ ] H2. `Required` For Full Launch, unless progress does not apply, the game saves progress in the cloud with an offered method, preferably the Data module. [1, 20]
- [ ] H3. `Required` With the Data module, saves rely on it fully for guests and logged-in users, not on local saves. [19]
- [ ] H4. `Required` When the Data module is used, the Progress Save toggle is selected in the submission flow. [19]
  - Note: without the toggle, Data module methods throw `dataModuleDisabled`.
- [ ] H5. `Required` A game with in-game purchases does not use Automatic Progress Save (APS). [20, 21]
  - Note: for other games, APS syncs Unity `PlayerPrefs` (IndexedDB) automatically.
- [ ] H6. `Recommended` Data is read before it is written. [19]
- [ ] H7. `Recommended` A published Unity game copies its existing `PlayerPrefs` keys into the Data module. [19]
- [ ] H8. `Recommended` Progress saving handles one user on several devices and several accounts on one device. [20]
- [ ] H9. `Required` A not-logged-in user can always start playing as a guest. [20]
- [ ] H10. `Required` In Basic Launch, a game that saves profiles or progress on its own back-end lets guests and logged-in CrazyGames users play as guests by default. [20]
- [ ] H11. `Required` The only login option is Login with CrazyGames; external options such as Facebook, Google, or email are disabled. [20]
- [ ] H12. `Required` A Login with CrazyGames button is never the main call to action. [20]
  - Note: a login button for guests fits best in the top right corner.
- [ ] H13. `Required` A login button for guests triggers the SDK auth prompt method. [20]
- [ ] H14. `Required` The auth prompt is never triggered automatically. [20]
- [ ] H15. `Required` Game accounts link by the unique `userId`, not by username. [20]
- [ ] H16. `Required` A game that stores the CrazyGames username and avatar on its back-end updates them. [20]
- [ ] H17. `Required` When the game shows the CrazyGames profile, a `null` user result lets the player continue as a guest. [20]
  - Note: `getUser` returns `null` when the user is not logged in. [22]
- [ ] H18. `Required` In Full Launch, a game with in-game accounts on a custom back-end registers and logs in new and returning logged-in CrazyGames users automatically. [20]
- [ ] H19. `Required` In Full Launch, a game with in-game accounts requests the current CrazyGames user at every start. [20]
- [ ] H20. `Required` In Full Launch, a game with in-game accounts verifies the `getUserToken` JWT on its server, including that its `gameId` matches the game ID. [20, 22]
- [ ] H21. `Required` The user token is never decrypted on the client. [22]
- [ ] H22. `Required` In Full Launch, a game with in-game accounts detects a guest logging in during play with an Auth Listener and then runs the logged-in flow. [20]
  - Note: with the Data module or APS, the game reloads automatically on login. [22]
- [ ] H23. `Required` In Full Launch, a game with in-game accounts offers no in-game logout and no external login options. [20]
- [ ] H24. `Required` A game that offers account import or export migrates progress correctly. [20]
- [ ] H25. `Recommended` The user token is not stored; `GetUserToken` is called each time the token is needed. [22]
  - Note: the token lives 1 hour and the SDK refreshes it.
- [ ] H26. `Recommended` `__dangerousUserId` is not used for authentication. [22]
- [ ] H27. `Recommended` User account availability is checked before account features are used. [22]
- [ ] H28. `Recommended` No in-game account is created for CrazyGames guests. [20]
- [ ] H29. `Recommended` When in-game accounts are created for guests, linking uses the SDK account link prompt, not a custom one. [20, 22]

### I. Controls

- [ ] I1. `Required` The game supports mouse and keyboard, plus touch if it supports mobile. [1]
- [ ] I2. `Required` Controls are intuitive on each type of device the game supports. [7]
- [ ] I3. `Required` Mobile controls do not depend on touch detection such as `ontouchstart` or `navigator.maxTouchPoints`. [1]
  - Note: device-specific experience relies on the SDK system info.
- [ ] I4. `Required` A top-view game controlled by mouse gestures locks and confines the mouse to the game area. [23]
  - Note: click-based games with limited mouse movement need no confinement.
- [ ] I5. `Required` A mouse-gesture game offers a keyboard shortcut that unlocks the mouse, such as Escape or Tab. [23]
  - Note: the quality guidelines advise against Escape as a game key because it closes fullscreen. [24]
- [ ] I6. `Required` A mouse-gesture game shows a custom pointer or another display of the mouse position. [23]
- [ ] I7. `Required` In a mouse-gesture game, UI buttons shown during gameplay are clickable or have an indicated keyboard shortcut. [23]
- [ ] I8. `Recommended` Cursor locking waits until after user interaction. [25]
- [ ] I9. `Recommended` Controls are shown with a keyboard overlay or mouse gestures. [24]
- [ ] I10. `Recommended` Key bindings adapt to the keyboard layout, such as AZERTY. [24]
  - Note: Ctrl/Cmd+W closes the tab and can be disabled only in fullscreen.

### J. Screen and interface

- [ ] J1. `Required` Text and images are legible at `devicePixelRatio` 1 and on 16:9 iframe sizes, and on mobile screens if the game supports mobile. [7]
  - Note: key iframe sizes are 907x510 px on desktop without fullscreen and 800x450 px on mobile.
  - Note: CrazyGames sets the Unity DPR to 1 on iOS and on low-memory Android devices. [1]
- [ ] J2. `Required` The game has no custom fullscreen button. [7]
- [ ] J3. `Required` For Full Implementation, new users land in gameplay immediately, or after 1 click at most where that is not feasible. [7]
- [ ] J4. `Recommended` On desktop, the game is playable in landscape mode. [1]
  - Note: portrait games are allowed and shown with black bars or background images on the sides.
  - Note: supported orientations are set in the submission, so the game needs no orientation lock.
- [ ] J5. `Recommended` A mobile game works well inside the CrazyGames App, which is fullscreen and affected by device safe areas. [1]
- [ ] J6. `Recommended` When `applicationType` is `google_play_store` or `apple_store`, important UI gets safe-area padding. [5]
- [ ] J7. `Recommended` In offline mode (`isOfflineMode`), features that need a connection are hidden. [5]
- [ ] J8. `Recommended` Onboarding is skippable. [24]
- [ ] J9. `Recommended` Buttons are not sized to push players toward ads or other behaviors. [24]

### K. Localization

- [ ] K1. `Required` The game has English localization. [4, 7]
- [ ] K2. `Recommended` The game language follows the `systemInfo` locale of the SDK, falling back to English. [7, 22]
- [ ] K3. `Recommended` Included translations are accurate and of high quality. [7]

### L. Audio and pause

- [ ] L1. `Required` The player cannot progress while an ad is requested or shown, and the UI stays blocked until `adFinished` or `adError`. [12]
  - Unity: by default the SDK sets `Time.timeScale` to 0 during an ad and restores it; the `Pause Game During Ad` setting in `CrazyGamesSettings` turns this off. [13]
- [ ] L2. `Required` Game audio mutes when an ad actually starts, not at the ad request, and unmutes when it finishes. [12]
- [ ] L3. `Required` For Full Implementation, the game respects the `muteAudio` setting. [9, 11]
  - Note: for a game submitted as Unity, CrazyGames mutes audio automatically, so this applies to Unity builds submitted as HTML5.
- [ ] L4. `Required` In a Full Implementation submitted as HTML5, `muteAudio` overrides in-game audio settings, so no in-game toggle re-enables sound. [11]
- [ ] L5. `Recommended` Audio levels are consistent. [24]

### M. Multiplayer (If used)

- [ ] M1. `Required` Lobby sizes are submitted with the game build. [26]
- [ ] M2. `Required` For the Multiplayer landing page, the user's room is passed through the SDK to enable Join and Invite. [26]
- [ ] M3. `Required` The reported `roomId` is unique across regions. [11]
- [ ] M4. `Required` For Multiplayer landing page eligibility, players who join through the CrazyGames UI get no onboarding scenes or can skip them. [26]
- [ ] M5. `Required` Instant Multiplayer places the first party player directly in a new private room with default settings. [26]
  - Note: an intermediate configuration screen is acceptable; games with 20 or more players may place the player directly into public gameplay.
- [ ] M6. `Required` The user is joinable immediately after the game launches. [26]
- [ ] M7. `Required` After a match, the same group continues without going back through the CrazyGames UI. [26]
- [ ] M8. `Required` The game displays CrazyGames usernames. [26]
- [ ] M9. `Required` Chat is disabled according to the SDK game setting `disableChat`. [26]
- [ ] M10. `Required` Chat is monitored and has moderation, at least a profanity filter. [4, 26]
- [ ] M11. `Recommended` A room join listener handles joins without a page reload. [26]
  - Unity: on game start, check `CrazySDK.Game.InviteParams` and send the player to the invited room if it is not null. [11]
- [ ] M12. `Recommended` Players can join an existing room at any time and spectate an ongoing round, or the game shows a popup that the room is unavailable. [26]
- [ ] M13. `Recommended` Solo play is as prominent as playing with friends; if solo play is not available, the game says so clearly. [24]

### N. Content

- [ ] N1. `Required` The game is PEGI 12 compliant. [7]
  - Note: CrazyGames targets an audience aged 13 or more.
- [ ] N2. `Required` The game has no content aimed at kids. [4]
- [ ] N3. `Required` The game is not unoriginal content such as a clone or an asset flip. [4]
- [ ] N4. `Recommended` Game names, assets, and content are original. [7]
- [ ] N5. `Required` User generated content, such as uploaded images or drawings, is moderated. [26]
  - Note: the developer terms advise a word filter and active monitoring for player generated content. [10]
- [ ] N6. `Required` Open source code under licenses that bind CrazyGames, such as GPL or LGPL, is not distributed without a separate written agreement. [10]
- [ ] N7. `Recommended` A game that collects personal data beyond SDK events shows new players a simple, non-blocking Terms or Privacy Policy notice. [1]
- [ ] N8. `Recommended` Major features such as the genre do not change after submission. [24]

### O. Links and branding

- [ ] O1. `Required` The game has no cross-promotion of external or internal games or platforms, apart from allowed exceptions such as privacy, community, store, and same-series links. [7]
- [ ] O2. `Required` An allowed link is never a main call to action on the menu. [7]
- [ ] O3. `Required` Community links, such as Discord or the developer website, appear only on the game menu and never lead to a playable web version. [7]
- [ ] O4. `Required` Store links to the game, such as Steam or Epic, appear in desktop games only, on the main menu or at the end of a demo. [7]
- [ ] O5. `Required` The game has no App Store links; they go in the Developer Portal metadata fields. [7]
- [ ] O6. `Required` For revenue eligibility, the game carries no branding of another game portal. [4]

### P. Store page

- [ ] P1. `Required` The submission includes 3 cover images, landscape, portrait, and square, plus preview videos. [27]
- [ ] P2. `Required` The landscape cover is 16:9, 1920x1080 px. [27]
- [ ] P3. `Required` The portrait cover is 2:3, 800x1200 px. [27]
- [ ] P4. `Required` The square cover is 1:1, 800x800 px. [27]
- [ ] P5. `Required` Covers show no text other than the game title. [27]
- [ ] P6. `Required` Covers have no icons or store logos. [27]
- [ ] P7. `Required` Covers have no borders. [27]
- [ ] P8. `Required` Covers use no blurry or pixelated visuals. [27]
- [ ] P9. `Required` Covers use no copyrighted visuals without the rights to them. [27]
- [ ] P10. `Recommended` The three covers share consistent visuals. [27]
- [ ] P11. `Required` Preview videos are 15-20 seconds long. [27]
  - Note: longer videos are cut to 20 seconds.
- [ ] P12. `Required` Each preview video is 50 MB or less. [27]
- [ ] P13. `Required` A landscape preview video at 1080p, 16:9, and a portrait preview video at 1080p, 2:3, are both provided. [27]
- [ ] P14. `Required` The first frame of the preview video is the static cover. [27]
- [ ] P15. `Required` Preview videos are not fast-forwarded. [27]
  - Note: CrazyGames speeds them up slightly.
- [ ] P16. `Required` Preview videos have no black screen or logo transitions, black bars, default mouse cursor, Play Now or promotional text, or app or social icons. [27]

### Q. Submission and review

- [ ] Q1. `Required` The submission includes metadata, the game description and controls, and game covers, images and videos. [9]
- [ ] Q2. `Practice` The game makes no login, token, Xsolla, or multiplayer call it does not need.

### R. Testing

- [ ] R1. `Recommended` Local builds are tested on `localhost` or `127.0.0.1`. [2]
  - Note: the sitelock blocks other hosts.
  - Note: a working Xsolla token is available only in the Preview tool.

### Good to know

- In Basic Launch the SDK is optional, ads are disabled, and no revenue is shared. [1, 9, 12]
- Every submission is reviewed by hand. [4]
- Basic Launch ends after at least 7 days live and 500 plays, or after 21 days. [28]
- Basic Launch can be restarted once per game, within its first 7 days. [4]
- Games that start or restart Basic Launch on or after 23 November 2026 are also scored on click-through rate. [28]
- Conversion counts visits that lead to a play of at least 1 minute. [28]
- A multiplayer game that needs a large audience may skip Basic Launch and go to Full Launch, where it meets the Full Launch integration requirements; the QA team decides. [26]
- Updates are usually processed within the same working day; in Basic Launch they go live instantly. [4]
- An update that violates the Terms and Conditions gets the game terminated immediately. [4]
- Games that break the advertisement requirements are rejected without feedback. [13]
- Developers who repeatedly submit non-compliant games may face submission restrictions. [7]
- Game submission needs a completed payment setup. [29]
- Technical SDK integration support starts once the developer's games reach 50k plays combined. [9]
- Unity games are disabled on iOS by default and evaluated for iOS after enough plays. [1]
- Unity games are stored without `index.html`, so `index.html` edits and extra JavaScript files are not available. [3]
- Uploaded files are served through a CDN, with no cache invalidation needed. [4]
- Reimporting the Unity SDK resets the `CrazyGamesSettings` whitelist. [2]
- Games hosted on competing browser game portals are not iframed; an externally hosted game earns revenue only with the SDK correctly integrated. [4]
- Banners are disabled in Basic Launch, Kids mode, and the CrazyGames mobile app; monetization is disabled on the kids games website. [7, 16]
- Loot box mechanics face sales restrictions in Belgium, China, the Netherlands, Serbia, and Slovakia. [17]
- Compensation is calculated monthly from user traffic and ad performance. [10]
- Opting into 2 months of web exclusivity after Full Launch, with the game hosted by CrazyGames, raises compensation by 50% for those 2 months. [10]
- Payouts are monthly through Tipalti once earnings reach 100 EUR; smaller amounts carry over. [4, 10, 29]
- Invoices need at least 10 EUR; smaller amounts roll over. [29]
- The Payouts page lists wire transfer, direct deposit or ACH, eCheck, and PayPal, subject to country; the FAQ names only wire transfer and PayPal. [4, 29]
- The Payouts page states NET 60 terms, with payment usually by the 10th of the next month; the Developer Terms of 18.08.2025 state payment 30 days after the invoice date. [10, 29]
- FX fees apply when converting from USD or EUR to another currency. [29]
- Unclaimed payment balances are forfeited after at least 24 months: CrazyGames gives notice once a balance is 18 months unclaimed, and the developer then has 6 more months to claim it. [10]
- Developers keep full ownership of their game. [4]
- A CrazyGames logo in the game is not required; backlinks to the CrazyGames home or category page are accepted but not promoted. [4, 7]
- Cover A/B tests run 1 experiment at a time per game, for 14 days at most. [4]
- CrazyGames hosts only game files, not multiplayer servers. [4]

### Not documented

- Fixed revenue share percentage.
- Review time for a new submission.

### Sources

1. [Technical requirements](https://docs.crazygames.com/requirements/technical/)
2. [SDK introduction](https://docs.crazygames.com/sdk/intro/)
3. [Unity optimization tips](https://docs.crazygames.com/resources/optimization-tips/)
4. [FAQ and Contact](https://docs.crazygames.com/faq/)
5. [CrazyGames App](https://docs.crazygames.com/resources/crazygames-app/)
6. [Unity custom build](https://docs.crazygames.com/resources/unity-custom-build/)
7. [Gameplay requirements](https://docs.crazygames.com/requirements/gameplay/)
8. [Getting to the first frame](https://docs.crazygames.com/resources/getting-to-the-first-frame/)
9. [Requirements introduction](https://docs.crazygames.com/requirements/intro/)
10. [Developer Portal Terms and Conditions (18.08.2025)](https://files.crazygames.com/documents/developer_terms_20250818.pdf)
11. [SDK game module](https://docs.crazygames.com/sdk/game/)
12. [Advertisement requirements](https://docs.crazygames.com/requirements/ads/)
13. [SDK video ads](https://docs.crazygames.com/sdk/video-ads/)
14. [Optimizing midgame ads](https://docs.crazygames.com/resources/midgame-ads-pacing/)
15. [Banner ad best practices](https://docs.crazygames.com/resources/banner-ads-best-practices/)
16. [SDK banners](https://docs.crazygames.com/sdk/banners/)
17. [SDK in-game purchases](https://docs.crazygames.com/sdk/in-game-purchases/)
18. [SDK store module](https://docs.crazygames.com/sdk/store/)
19. [SDK data module](https://docs.crazygames.com/sdk/data/)
20. [Account integration requirements](https://docs.crazygames.com/requirements/account-integration/)
21. [Automatic progress save](https://docs.crazygames.com/other/aps/)
22. [SDK user module](https://docs.crazygames.com/sdk/user/)
23. [Mouse control tips](https://docs.crazygames.com/resources/mouse-control/)
24. [Quality guidelines](https://docs.crazygames.com/requirements/quality/)
25. [Unity common issues](https://docs.crazygames.com/resources/issues/)
26. [Multiplayer requirements](https://docs.crazygames.com/requirements/multiplayer/)
27. [Game covers and preview videos](https://docs.crazygames.com/requirements/game-covers/)
28. [Basic Launch guide](https://docs.crazygames.com/resources/basic-launch-metrics/)
29. [Payouts](https://docs.crazygames.com/payouts/)
