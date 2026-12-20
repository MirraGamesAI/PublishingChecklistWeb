### Portal Games Checklist

Requirements of Portal Games for a Unity WebGL game that runs as a Telegram Web Mini App and in the browser. Use it together with the common checklist.

Checked on 2026-12-19.

### A. Build

- [ ] A1. `Required` The main Unity WebGL build is 50 MB or less; larger assets are hosted separately. [1]
- [ ] A2. `Required` The full Unity game is 500 MB or less. [1]
- [ ] A3. `Required` The web build is hosted only on Portal's own hosting. [2]
- [ ] A4. `Required` The project uses Unity 2022.3 LTS, which PortalSDK needs; the setup page names 2022.3.62f3 as the tested version. [3]
  - Note: the requirements page strongly recommends Unity 6 or newer. [1]
  - Note: the package manifest of `com.orbit.portalsdk` 1.7.1 declares Unity 2021.0 as the minimum. [4]
- [ ] A5. `Required` The Unity WebGL Platform module is installed. [3]
- [ ] A6. `Required` The build uses the PortalSDK WebGL Template, imported from the package samples or copied from `Samples~/PortalSDK` into `Assets/WebGLTemplates/`. [3]
  - Unity: the template README says to copy `dist/PortalSDK` into `Assets/WebGLTemplates/` and select the template in Player Settings. [5]
  - Note: a template change reaches the game only when the game is rebuilt with the new template. [5]
- [ ] A7. `Required` In the WebGL Publishing Settings, Compression Format is Brotli. [3]
- [ ] A8. `Required` In the WebGL Publishing Settings, Name Files As Hashes is True. [3]
- [ ] A9. `Required` The build for upload is made with Build, not Build and Run. [3]
  - Note: Build and Run works with PortalSDK only when local testing parameters are set; otherwise the overlay, ads and purchases do not work.

### B. Loading and performance

- [ ] B1. `Required` The game loads in 20 seconds or less, and as fast as possible. [1]
- [ ] B2. `Recommended` The frame rate is stable on mid-range mobile devices, ideally 30-60 FPS. [1]

### C. SDK integration

- [ ] C1. `Required` The `com.orbit.portalsdk` package is added through Package Manager from `https://github.com/orbit-software/com.orbit.portalsdk.git` or from disk. [3]
- [ ] C2. `Required` `PortalSDK.initialize` gets the game's `botId` as its first parameter on every host, Portal hosting included, and the value is never `undefined`. [6, 7]
  - Note: the bot ID is the numeric ID of the game's Telegram bot, not `window.game_id`, the Admin Console game ID used as the ad zone. [7, 8]
- [ ] C3. `Required` `initializeOverlay` gets the same `botId` as `initialize()`. [7]
- [ ] C4. `Required` `PortalSDK.gameReady()` is called once the game is ready and visible to the player. [7]
- [ ] C5. `Required` Before upload, the original initialization code is restored: the local-testing `authData` is removed and the `botId` stays. [9]
- [ ] C6. `Required` The promo code is read only through the SDK method, never from `location.search` and never with `PortalSDK.GetStartParam()`. [10]
  - Unity: read it with `await PortalSDK.GetPromoCode()` in an async `Start()` of a script in the first scene; it returns null when there is no code.
  - Note: a valid code is 1-128 characters of `A-Z`, `a-z`, `0-9`, `_` and `-`, and the method can be called before the SDK is initialized.
- [ ] C7. `Recommended` The SDK is initialized as early as possible in the application lifecycle. [7]
  - Unity: the initialization code lives in the WebGL template `index.html`. [9]

### D. Ads

- [ ] D1. `Required` The player can continue when no ad is shown; a blocked ad fails like any other ad. [2]
  - Note: ads can be blocked in Telegram and on the web, including network-level blockers inside the Telegram app.
  - Unity: `PortalSDK.SetOnAdEnd(OnAdEnd)` registers a callback that gets false when no ad was shown: error, cooldown or ads_free. [11]
- [ ] D2. `Required` Gameplay stops before the ad request, and audio and keyboard input stay off while the ad plays. [6]
  - Unity: a callback registered with `PortalSDK.SetOnAdStart` runs before the ad display begins; both callbacks fire for interstitial and rewarded requests, the end callback in every case. [11]
- [ ] D3. `Required` `none` is never used as a placement ID. [6]
  - Note: the SDK reserves `none` for ads requested without a placement ID.
- [ ] D4. `Recommended` Every `RequestAd` and `RequestRewardAd` call passes a placement ID. [6]
- [ ] D5. `Recommended` Placement IDs are snake_case: lowercase Latin letters, digits and `_`. [6]
- [ ] D6. `Recommended` Each place in the game has exactly one placement name, and no name is reused across places. [6]
- [ ] D7. `Recommended` Placement names stay the same between game versions. [6]
  - Note: a renamed placement starts its statistics again.
- [ ] D8. `Recommended` Placement names describe the place or the reward, such as `level_complete`, `revive` or `double_coins`, not `ad1`, `test` or `placement`. [6]
- [ ] D9. `Recommended` Interstitial ads play at natural breaks in the game. [6]
  - Unity: request one with `await PortalSDK.RequestAd()` after gameplay stops.
- [ ] D10. `Recommended` Before a rewarded ad, the player is told clearly that an ad is about to play. [6]
  - Unity: request one with `await PortalSDK.RequestRewardAd()`; the official sample grants the reward only when it returns true.

### E. Purchases (If used)

- [ ] E1. `Required` Each item ID in the Admin Console matches the ID used in the game code. [12]
  - Unity: read the catalog with `await PortalSDK.GetShopItems()` and start a purchase with `await PortalSDK.OpenPurchaseConfirmModal(itemId)`.
- [ ] E2. `Required` Purchased items reach the player only after the cryptographic signature of the payment webhook is verified. [13]
  - Note: on a successful payment, the platform sends an HTTP POST with `item_id`, `item_name`, `user_id` and `tx_id` to the In-App Callback URL set in the Admin Console. [13]
  - Note: the signature is Ed25519, checked against the platform public key. [13]
- [ ] E3. `Required` Wallet API requests come only from the game server, never from the Unity client. [14]
- [ ] E4. `Required` The Wallet API Signing Secret is never exposed to clients. [14]
- [ ] E5. `Required` Every Wallet API request is signed with HMAC-SHA256. [14]
- [ ] E6. `Required` The Wallet API signing string joins its parts with LF only, never CRLF. [14]
- [ ] E7. `Required` Every Wallet API request body includes `game_id` and `user_id`. [14]
- [ ] E8. `Required` Every Wallet API request carries the `Content-Type: application/json`, `X-Timestamp` and `X-Signature` headers. [14]
- [ ] E9. `Recommended` The in-game store uses the gem icon from the platform's `Icons.zip`. [12]
- [ ] E10. `Recommended` The Wallet API Signing Secret is stored in `.env` or a key vault, not in source code. [14]
- [ ] E11. `Recommended` The game server clock is synchronized via NTP before the game goes to production. [14]
  - Note: Wallet API requests with a timestamp more than 5 minutes off server time are rejected.

### F. Saves and accounts

- [ ] F1. `Recommended` Game state is saved serialized as JSON. [15]
  - Unity: save with `PortalSDK.SetValue`, `PortalSDK.GetValue` and `PortalSDK.RemoveValue`.
  - Note: the cloud key-value storage holds up to 5 MB per player, and saving is asynchronous even though the SDK exposes sync methods as the main ones.

### G. Controls

- [ ] G1. `Required` The Unity game has mobile touch controls. [1]

### H. Screen and interface

- [ ] H1. `Required` The game UI fits the safe area and is not hidden by notches, rounded corners or system bars. [16]
  - Note: the Telegram safe area mostly matches native mobile apps and simulators such as the Unity Editor Simulator.

### I. Localization

- [ ] I1. `Recommended` The game takes the player's language from the SDK and sets it as the game language. [17]
  - Unity: read it with `PortalSDK.GetLocale()`, which returns an IETF language tag such as `en`, `de`, `hy` or `pl`.

### J. Multiplayer (If used)

- [ ] J1. `Required` All network code uses the WebSockets transport. [1]

### K. Store page

- [ ] K1. `Required` The Appearance settings have both gradient colors, Gradient From and Gradient To. [18]
- [ ] K2. `Required` The avatar image is 1 MB or less. [18]
- [ ] K3. `Required` Each screenshot is 1 MB or less. [18]
- [ ] K4. `Required` The vertical (portrait) and horizontal (landscape) cover images are each 1 MB or less. [18]
- [ ] K5. `Required` The animated preview and the header video are each 1.5 MB or less. [18]
- [ ] K6. `Required` The vertical and horizontal gameplay videos are each 32 MB or less. [18]
  - Note: gameplay videos are converted to MP4 automatically and get an auto-generated thumbnail.

### L. Submission and review

- [ ] L1. `Required` The game runs in a Telegram mini app that Portal provides, not in its own Telegram mini app. [2]
- [ ] L2. `Required` The build files are pushed into the `/public/` directory of the game's GitHub repository. [19]

### M. Testing

- [ ] M1. `Required` For local testing, `botId` and `authData` come from the same Telegram mini app. [9]
- [ ] M2. `Recommended` Before a promo link is tested in Telegram, any open Mini App is closed. [10]
  - Note: otherwise the SDK may return the promo code of the previous launch.
  - Note: the link carries `?__portal_promo_code=<code>` encoded with base64url in `startapp`; an unencoded code is ignored.

### Good to know

- Portal runs games as Telegram Web Mini Apps through `@orbit_portal_bot` and in a regular browser at portalgames.com. [2]
- Upload access is granted on request with the developer's GitHub email; the game is available in Portal a few minutes after the push. [19]
- Admin Console access is granted on request with the developer's Telegram nickname; the link comes from sending `/admin` to `@orbit_portal_bot`. [18]
- New games are Hidden from regular users by default; the eye icon in the Admin Console switches a game between Hidden and Public. [18]
- Ads may show automatically when the game starts; `disable_startup_ads: true` in the `PortalSDK.initialize` options turns them off. [6, 20]
- The official Unity WebGL template loads the SDK from `https://sdk.portalapp.games/sdk.umd.js` and starts the Unity loader after `PortalSDK.initialize()`. [5]
- `window.startupConfig`, set in `index.html` or in JS files before `PortalSDK.initialize`, turns full screen off with `isFullscreen: false` and sets the initial overlay position with `overlayPosition`. [20]
- No resolution or aspect ratio is required beyond portrait and/or landscape; orientation is set with the Portrait, Landscape and Fullscreen checkboxes of the Admin Console. [2, 18]
- The SDK handles full-screen mode and shows a system prompt for screen rotation. [18]
- Shop items with IDs, names, descriptions and prices are created in the Admin Console one by one or by CSV batch update; names and descriptions are not shown to players. [12]
- A purchase succeeds only after the player confirms it, and a player without enough balance gets a top-up popup from the platform. [12]
- `PortalSDK.GetPurchasedShopItems()` returns every item the current player bought; the SDK sets no limit on purchased items per player. [12]
- The Wallet API manages only non-withdrawable Portal Coins, through the `*_nw` endpoints. [14]
- Portal can launch a game with a Battle Pass promo code; the game decides and implements the reward for each code. [10]
- External APIs may serve features such as leaderboards or matchmaking, and background network requests have no restrictions. [2]
- The store page holds the game name, description and genres, plus screenshots, an image and avatars. [18]
- The genres are Action, Adventure, Sports, Casual, Racing, Roleplaying, Strategy, Puzzle, Simulation, Board, Card and Word. [18]
- DevTools for the Telegram Mini App are turned on with Enable webview inspecting in the experimental settings of Telegram Desktop Beta. [21]

### Not documented

- Content rules and review criteria.
- Store asset pixel dimensions.
- Whether a game is reviewed before it goes Public, and how long a review takes.
- Revenue share and payout terms.

### Sources

1. [Requirements](https://docs.portalapp.games/introduction/requirments/)
2. [Introduction and FAQ](https://docs.portalapp.games/introduction/)
3. [Unity Engine setup](https://docs.portalapp.games/setup/unity/)
4. [Unity SDK package manifest](https://raw.githubusercontent.com/orbit-software/com.orbit.portalsdk/main/package.json)
5. [Unity WebGL template README](https://github.com/orbit-software/unity-web-template)
6. [Advertisement setup](https://docs.portalapp.games/integration/ad/)
7. [JavaScript setup](https://docs.portalapp.games/setup/0-javascript/)
8. [Finding the game bot ID](https://docs.portalapp.games/integration/telegram-botid/)
9. [Local testing](https://docs.portalapp.games/setup/local-testing/)
10. [Promo codes](https://docs.portalapp.games/integration/promo-codes/)
11. [Ad lifecycle callbacks](https://docs.portalapp.games/integration/ad-callbacks/)
12. [In-game purchases](https://docs.portalapp.games/integration/iap/)
13. [IAP server validation](https://docs.portalapp.games/integration/iap-validation/)
14. [Wallet API integration](https://docs.portalapp.games/integration/wallet_api/)
15. [Persistent game state](https://docs.portalapp.games/integration/persistent-game-state/)
16. [Safe area guide](https://docs.portalapp.games/integration/safe-area-guide/)
17. [Localization](https://docs.portalapp.games/integration/localization/)
18. [Admin Console](https://docs.portalapp.games/upload-game/admin-panel/)
19. [Upload game](https://docs.portalapp.games/upload-game/0-upload-game/)
20. [Startup configuration](https://docs.portalapp.games/integration/startup-configuration/)
21. [Enabling Telegram dev tools](https://docs.portalapp.games/integration/tg-devtools/)
