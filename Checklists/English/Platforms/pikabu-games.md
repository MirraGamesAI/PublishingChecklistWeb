### Pikabu Games Checklist

Requirements of Pikabu Games for a Unity WebGL game on both publishing routes: through GamePush, and directly through Pikabu's own SDK and Studio. Use it together with the common checklist.

Checked on 2026-12-19.

### A. Build

- [ ] A1. `Required` GamePush route: the uploaded game archive is 200 MB or less. [1]
- [ ] A2. `Required` GamePush route: the build is a .zip archive uploaded in the Game Hosting section, with `index.html` at the archive root. [2]
- [ ] A3. `Recommended` GamePush route: archive and folder names contain no non-English letters, spaces or special characters. [3]
  - Note: such names can cause endless loading.
- [ ] A4. `Recommended` GamePush route: for mobile devices, the game is built with Unity 2022.3 or later. [3]
  - Note: the GamePush Unity plugin works on Unity 2020 and higher.
- [ ] A5. `Required` Direct route: the build is hosted on the developer's own server, and the game card in Studio links to it. [4, 5]
  - Note: Pikabu Games does not host builds.

### B. Loading and performance

- [ ] B1. `Required` GamePush route: loading takes 30 seconds or less. [6]
- [ ] B2. `Recommended` Direct route: for featuring, loading takes 10 seconds or less on a stable connection. [7]

### C. Browser behavior

- [ ] C1. `Required` GamePush route: the game runs on PC, mobile devices and tablets without hanging or showing errors during gameplay. [2]
- [ ] C2. `Required` Direct route: the game runs in the latest desktop and mobile Google Chrome, Yandex Browser and Safari. [4]
- [ ] C3. `Required` The game works with an ad blocker enabled. [2, 4]
- [ ] C4. `Required` GamePush route: the game works in incognito mode. [6]

### D. SDK integration

- [ ] D1. `Required` GamePush route: the GamePush SDK is integrated after the distribution application is approved. [2]
- [ ] D2. `Required` GamePush route: the Project ID and Public Token from the GamePush panel are set in `Tools > GamePush` before the WebGL build. [3]
- [ ] D3. `Required` GamePush route: the game waits for plugin initialization (`GP_Init`) before it calls GamePush methods. [3]
  - Unity: the GamePush SDK initializes automatically. [8]
- [ ] D4. `Required` Direct route: the Pikabu SDK is integrated; ads, purchases and technical data do not work without it. [9]
- [ ] D5. `Required` Direct route: the game's root HTML file loads the SDK script `https://games.pikabu.ru/sdk/sdk.js`. [10]
  - Note: the SDK works only on the Pikabu Games game page or in the Studio test environment.
- [ ] D6. `Required` Direct route: `PkbSDK.init()` is called only once, when the game initializes. [10]
- [ ] D7. `Required` Direct route: the game uses no third-party advertising, analytics or other SDKs or services without Pikabu's prior written consent. [11]

### E. Game events

- [ ] E1. `Required` Direct route: `sdk.gameStarted()` is called after the main resources load and the first screen is ready for the player. [10]
- [ ] E2. `Recommended` GamePush route: the game calls `GP_Game.GameReady()` after it loads. [3, 12]
  - Note: GamePush lists this call as required by some sites.
  - Unity: the GamePush plugin can call GameReady automatically after a delay set in milliseconds. [3]

### F. Ads

- [ ] F1. `Required` GamePush route: fullscreen ads show only in pauses between game sessions. [13]
- [ ] F2. `Required` GamePush route: the preloader ad shows only before the game starts. [3, 13]
  - Unity: the plugin setting Show Preloader Ad shows an ad as soon as the game opens. [3]
- [ ] F3. `Required` GamePush route: a rewarded video always gives a reward, and its button clearly states that the player watches an ad in exchange for it. [6, 13]
- [ ] F4. `Required` GamePush route: the skip or close button of a rewarded ad offer is not hidden or delayed. [6]
- [ ] F5. `Required` GamePush route: the sticky banner does not cover the play area. [2, 13]
  - Note: on Pikabu Games the sticky banner is available only by approval. [2]
- [ ] F6. `Required` GamePush route: if ads show during gameplay, the `Show countdown before fullscreen ad` switch is on in the GamePush panel. [2]
- [ ] F7. `Required` GamePush route: an ad that starts on a timer without a button press is announced by a warning 5 seconds before it starts. [6]
- [ ] F8. `Required` GamePush route: when an ad fails to show, the game displays a message that no ads were found. [6]
- [ ] F9. `Recommended` GamePush route: the game may limit ads to at most 1 every 3 minutes. [6]
- [ ] F10. `Required` Direct route: `canShow()` is called right before every ad show. [14]
- [ ] F11. `Required` Direct route: a reward is granted only after `show()` returns `reward: true`, never on the button press alone. [14]
- [ ] F12. `Recommended` Direct route: a rewarded ad opens only on an explicit player action, such as a reward button. [14]
- [ ] F13. `Recommended` Direct route: the player can continue without watching ads, and progress is not blocked when an ad is unavailable, fails to load or is blocked. [15]
- [ ] F14. `Recommended` Direct route: when an ad is unavailable, the bonus button is hidden, disabled or replaced by a normal game action. [15]
- [ ] F15. `Recommended` Direct route: technical ad errors are not shown to the player. [14]
- [ ] F16. `Recommended` Direct route: no ad shows during active control, and no fullscreen ad shows in the first seconds after launch or on a fixed timer regardless of game state. [15]
- [ ] F17. `Recommended` Direct route: fullscreen ads follow the game's own frequency logic on top of the platform's 120-second cooldown, for example 1 ad every 2-3 completed levels. [15]
- [ ] F18. `Recommended` Direct route: ad formats are not chained, such as a fullscreen ad right after the preloader or a rewarded ad right after a fullscreen one. [15]
- [ ] F19. `Recommended` Direct route: after a rewarded ad, the player can use the reward before another ad is offered. [15]
- [ ] F20. `Recommended` Direct route: starting a level, saving and opening a mandatory menu are not locked behind rewarded ads. [15]
- [ ] F21. `Recommended` Direct route: a loss, skipped turn or lost resource that happens during an ad is not counted. [15]

### G. Purchases (If used)

- [ ] G1. `Required` GamePush route: purchases and achievements have names, descriptions and icons in the GamePush panel. [2]
- [ ] G2. `Required` GamePush route: consumable purchases are consumed immediately. [16]
- [ ] G3. `Required` GamePush route: purchased game currency is credited right after payment, without a page refresh. [6]
- [ ] G4. `Required` GamePush route: prices are shown in the platform's currency. [6]
- [ ] G5. `Recommended` GamePush route: the game checks `gp.payments.isAvailable` before it shows purchases. [16]
- [ ] G6. `Required` Direct route: every product has an ID, a name, a price and a type, and the developer gives its full and accurate name, description, functionality and usage limits in Studio. [11, 17]
  - Note: the product list is defined in Studio, in the In-game products section. [17]
- [ ] G7. `Required` Direct route: `consumePurchase()` is called only for consumable products, and only after the backend confirms the purchase was processed. [17]
- [ ] G8. `Required` Direct route: a paid but unprocessed consumable purchase is processed at the next game launch. [17]
- [ ] G9. `Required` Direct route: the game backend verifies the JWT signature before it trusts data or grants a purchase, and checks `purchaseId` so no product is granted twice. [18]
- [ ] G10. `Required` Direct route: the secret key is never stored in client game code, and a new key generated in Studio is updated on the backend at once. [18]
- [ ] G11. `Recommended` Direct route: the JWT library used for signature checks is restricted to `HS256`. [18]
- [ ] G12. `Recommended` Direct route: displayed prices come from the SDK through `getProducts()`. [17]
  - Note: prices are in rubles only, and the price field is in kopecks.

### H. Saves and accounts

- [ ] H1. `Required` No registration or authorization in third-party services is needed to launch or play the game. [2, 4]
- [ ] H2. `Required` GamePush route: the game requests no email, passwords, phone numbers, passport data or other personal information. [6]
- [ ] H3. `Required` Direct route: the game collects, processes and stores no personal data of users without Pikabu's prior written approval. [11]
- [ ] H4. `Required` Direct route: the game uses cloud saves. [4, 19]
  - Note: storage is limited to 200 KB, and saving fails with `RATE_LIMIT` above 100 save requests per 5 minutes. [19]
- [ ] H5. `Recommended` GamePush route: for featuring, the game uses cloud saves. [2, 20]
  - Note: saved player data is limited to 1 MB per player. [20]
- [ ] H6. `Required` GamePush route: progress is kept when the player re-enters the game. [6]
- [ ] H7. `Recommended` GamePush route: the player is synced after a level, after rewards and right after important actions such as a purchase. [20]
- [ ] H8. `Recommended` Direct route: the game saves with `sdk.storage.flush()` and checks the result, and it handles `storageSaveError` for automatic saves too. [19]
- [ ] H9. `Recommended` Direct route: on `REVISION_CONFLICT`, the game offers the player a reload. [19]
- [ ] H10. `Required` Direct route: when a player logs in during a session, the game handles the event and updates in-game player data. [21]
  - Note: logging out during the game is not supported.
- [ ] H11. `Required` Direct route: after `openAuthDialog()`, the game checks `sdk.player.isAuthorized`; the player may close the dialog without logging in. [21]
- [ ] H12. `Recommended` Direct route: gameplay needs no authorization; if it does, a welcome level comes first and the authorization window after it. [4]
- [ ] H13. `Recommended` Direct route: progress on the game backend is keyed by `sdk.player.id`, with the updated id used after login. [21]

### I. Controls

- [ ] I1. `Required` Direct route: interface and controls are adapted to desktop and mobile. [4]
- [ ] I2. `Required` GamePush route: on iOS, a long tap on the game field causes no selection highlight or context menu. [6]
- [ ] I3. `Recommended` Direct route: for featuring, controls are clear without external instructions. [7]
- [ ] I4. `Recommended` GamePush route: a challenging game, or one with non-intuitive controls, has a tutorial. [6]

### J. Screen and interface

- [ ] J1. `Required` GamePush route: the interface scales to the screen, and every element stays fully visible, not cropped, at different screen resolutions. [2]
- [ ] J2. `Required` Direct route: interface elements scale correctly, stay inside the screen borders and do not overlap. [4]
- [ ] J3. `Required` GamePush route: every pop-up window has a close button or another way to close it. [6]
- [ ] J4. `Required` GamePush route: the page has no browser scrolling. [6]
- [ ] J5. `Recommended` Direct route: for featuring, the game starts quickly, without long mandatory tutorials or complex intro screens. [7]

### K. Localization

- [ ] K1. `Required` GamePush route: the game has a Russian localization. [2]
- [ ] K2. `Required` Direct route: the interface is in Russian by default, so players see the game in Russian at launch. [4]
- [ ] K3. `Required` GamePush route: all text fits inside buttons, windows and other elements. [6]
- [ ] K4. `Recommended` GamePush route: the game is translated at least into English and Russian. [22]

### L. Audio and pause

- [ ] L1. `Required` GamePush route: sound stops when the game page is minimized, on desktop and mobile. [2]
- [ ] L2. `Required` Direct route: sound turns off in the background, on a tab switch or browser minimize. [4]
- [ ] L3. `Required` GamePush route: the game pauses while an ad shows, and game sound pauses during interstitial and rewarded video ads. [6]
  - Note: the GamePush SDK pauses on its own when an ad starts and resumes when it closes. [12]
- [ ] L4. `Required` Direct route: gameplay and background audio pause before an ad and resume after it. [14]
- [ ] L5. `Required` Direct route: the game pauses on a tab switch, an ad, the authorization window and the payment form. [4]
- [ ] L6. `Required` Direct route: music on the loading screen is paused during a preloader ad. [14, 15]
  - Note: the ad guide advises not starting music until the preloader ad ends. [15]
- [ ] L7. `Recommended` Direct route: the game does not stay paused when an ad did not open. [14]
- [ ] L8. `Required` GamePush route: after a pause, the game resumes with a continue button. [6, 12]
  - Note: the GamePush SDK pauses on its own on a tab switch, browser minimize, app switch or screen lock. [12]
- [ ] L9. `Required` GamePush route: the game offers a way to turn off the music. [6]
- [ ] L10. `Recommended` Direct route: for featuring, music and sounds can be turned off in the game. [7]

### M. Social features

- [ ] M1. `Recommended` Direct route: for featuring, the game has retention systems such as achievements, leaderboards or in-game progress. [7]

### N. Content

- [ ] N1. `Required` GamePush route: the game infringes no copyright and uses no famous characters or elements from other games, and the developer holds the right to distribute it. [2, 22]
- [ ] N2. `Required` Direct route: the game does not infringe copyright. [23]
- [ ] N3. `Required` GamePush route: the game is unique and not primitive; it is not a copy of a game in the Pikabu Games catalog or a complete copy of any other game. [2, 22]
- [ ] N4. `Required` GamePush route: the game contains no nudity, scenes of extreme violence or inappropriate language. [2]
- [ ] N5. `Required` Direct route: the game has no profanity, sexual content, gambling mechanics such as casino, slot, poker or roulette simulators, political propaganda, religious confrontation or incitement of hatred. [23]
- [ ] N6. `Required` GamePush route: the game has no in-game operations with real-world values or real money. [6]
- [ ] N7. `Required` Direct route: total gameplay lasts at least 30 minutes. [7, 23]
  - Note: for featuring, a full playthrough, where the mechanics have one, takes at least 30 minutes. [7]

### O. Links and branding

- [ ] O1. `Required` GamePush route: the game has no links to external resources; links to the developer's social networks are allowed, links to the developer's website are not. [2, 24]
  - Note: the GamePush platform matrix lists Pikabu Games without external link support. [24]
- [ ] O2. `Recommended` GamePush route: for featuring, the game has no external links, including links to the developer's social networks. [2]
- [ ] O3. `Required` Direct route: the game has no third-party links except a link to the game's technical support. [23]

### P. Store page

- [ ] P1. `Required` GamePush route: the game title is 48 characters or less and contains no genre name such as Match 3 or Mahjong. [2]
- [ ] P2. `Required` GamePush route: the short description is 255 characters or less, and the full description and the How to play text are 1,024 characters or less each. [2]
- [ ] P3. `Required` GamePush route: the game has a square icon and a horizontal 16:9 icon with no nudity, extreme violence or inappropriate language. [2]
- [ ] P4. `Required` GamePush route: the icon is 1024x1024 and has no text. [2, 25]
- [ ] P5. `Required` GamePush route: the cover is 1920x1080, includes the game title and has no interface elements. [2]
- [ ] P6. `Required` GamePush route: at least 4 screenshots match the game's orientation: 1280x720 for a horizontal game, 720x1280 for a vertical one. [2]
- [ ] P7. `Required` GamePush route: promotional materials show the gameplay, are sharp without blur or stretching, have no cropped or rounded edges and are not on a white background. [2]
- [ ] P8. `Required` GamePush route: orientation and supported devices are set in the GamePush Project Settings. [2]
- [ ] P9. `Required` Direct route: the game title is 50 characters or less, and the short description is 250 characters or less. [5]
  - Note: About the game and How to play take up to 10,000 characters each.
- [ ] P10. `Required` Direct route: the game and product names use no anglicisms or foreign words, except registered trademarks. [23]
- [ ] P11. `Required` Direct route: a square icon of at least 1024x1024 px and a horizontal 16:9 icon of at least 1920x1080 px are provided. [5, 23]
  - Note: icons are jpg, png or webp, 10 MB or less each. [5]
- [ ] P12. `Required` Direct route: there are 10 screenshots or fewer, ideally up to 5, at 16:9 or 9:16 and at least 1280x720 or 720x1280. [5]
- [ ] P13. `Required` Direct route: graphics contain no nudity, excessive cruelty, clickbait or profanity, and the title, descriptions, screenshots and icons match the game's content. [23]
- [ ] P14. `Required` Direct route: the game card sets the screen orientation, and only device types with an adapted interface are selected as supported. [5]
- [ ] P15. `Recommended` Direct route: the age rating follows the game's strictest element; when unsure, the higher rating is chosen. [26]
  - Note: moderation may change a rating that does not match the content; 18+ covers pronounced violence and naturalistic blood, injury or death.

### Q. Submission and review

- [ ] Q1. `Required` GamePush route: the developer does not publish the hosting draft; GamePush uses the uploaded build for distribution. [2]
- [ ] Q2. `Required` Direct route: the developer is a Russian legal entity, sole proprietor or self-employed person, and payouts go to an account in a Russian bank. [27]
  - Note: developers with a foreign legal entity or no Russian bank account are advised to publish through GamePush.
- [ ] Q3. `Required` Direct route: the public offer is accepted at the first Studio login; Studio and the SDK are unavailable without it. [28]
- [ ] Q4. `Required` Direct route: the game is tested in the Pikabu test environment, and payout details are filled in the team settings before the game goes to moderation. [9, 29]
- [ ] Q5. `Required` Direct route: Pikabu is notified at least 30 calendar days before the game stops being available, unless circumstances require immediate disabling. [11]

### R. Testing

- [ ] R1. `Recommended` Direct route: the game is tested in current Google Chrome, Yandex Browser, Safari and Firefox. [30]
- [ ] R2. `Recommended` Direct route: unauthorized-player scenarios are tested by opening the test link in a private browser window. [30]
- [ ] R3. `Recommended` Direct route: the test link is deleted in Studio once SDK debugging is finished. [30]

### Good to know

- GamePush route: Pikabu Games takes 50%, and the rest is split 80% developer / 20% GamePush, so the self-employed, sole proprietors and LLCs earn 40% of total revenue; individuals earn 30%. [2, 22]
- GamePush route: payouts start from 100 USD total across all platforms, with a payment term of about 30 days. [22]
- Direct route: the developer receives 50% of the game's net income after VAT, acquiring fees and advertising tax, paid as a license fee per reporting month. [11, 27]
- Direct route: payouts are made on weekdays from the 1st to the 10th of each month; a monthly fee under 1,000 rubles excluding VAT may be carried over to the next month within the same quarter. [11, 31]
- GamePush route: GamePush processes a distribution application within 1 business day, and its moderation tests the game on different devices against the platform requirements. [2, 22]
- GamePush route: the free GamePush plan allows 1 game under review at a time, paid plans up to 10. [22]
- Direct route: moderation takes up to 5 working days, and a game that passes is published in the catalog at once. [29]
- Direct route: a game sent to moderation is locked for editing and can be withdrawn only until a moderator takes it; any change in the Information tab sends the card back to moderation. [29]
- Direct route: a game can be unpublished only through Pikabu Games support. [29]
- Direct route: the platform may refuse publication, without giving reasons, if the game does not meet its internal standards and rules. [23]
- GamePush route: Pikabu Games mainly seeks multi-session games monetized through in-game purchases. [2]
- GamePush route: authorization on Pikabu Games is automatic, and third-party authentication providers are not supported. [2, 32]
- Direct route: cloud saves work for guests and authorized players; guest data moves to the account at login if the account has no save for this game. [19]
- Direct route: only authorized players can buy; an unauthorized player sees the login window first. [17]
- Direct route: showing ads is not a condition for publishing, and the SDK offers 3 ad formats: preloader, fullscreen and rewarded. [14]
- Direct route: fullscreen ads are limited to 1 per 120 seconds and close after a 3-second timer; rewarded ads close after a 10-second timer and have no frequency limit. [14]
- Direct route: the preloader ad is available only on mobile devices, before `sdk.gameStarted()`. [14]
- Direct route: accidental ad clicks may be treated as fraud and can lead to ads being disabled for the game. [15]
- Direct route: the New games block shows a game only when it is first added, and manual placement in the Best games block lasts 7 to 12 days. [7]
- GamePush route: sharing is supported on Pikabu Games, without a native platform share function. [33]
- GamePush route: GamePush hosting does not compress `.wasm` files. [1]

### Not documented

- A Unity plugin or Unity WebGL guide for the direct Pikabu SDK route.
- Settings that exist only in the GamePush control panel, such as the Pikabu storage format and ad overlays.
- A load-time limit for publication on the direct route.

### Sources

1. [Game Hosting (GamePush)](https://docs.gamepush.com/docs/hosting/)
2. [Publish Game on Pikabu Games (GamePush)](https://docs.gamepush.com/docs/distribution/pikabu/)
3. [Adding Plugin to a Unity Project (GamePush)](https://docs.gamepush.com/tutorials/adding-plugin-to-a-unity-project/)
4. [Technical Requirements (Pikabu Games SDK)](https://games.pikabu.ru/sdk/docs/requirements/tech) (in Russian)
5. [Adding a game in Studio (Pikabu Games SDK docs)](https://games.pikabu.ru/sdk/docs/studio/adding-game) (in Russian)
6. [Game Testing Checklist (GamePush)](https://docs.gamepush.com/tutorials/game-testing-checklist/)
7. [Requirements for game promotion (Pikabu Games SDK docs)](https://games.pikabu.ru/sdk/docs/requirements/featuring) (in Russian)
8. [Adding a Game (GamePush)](https://docs.gamepush.com/docs/get-start/getting-started/)
9. [Quick Start (Pikabu Games SDK)](https://games.pikabu.ru/sdk/docs/intro/quick-start) (in Russian)
10. [Connecting and Launching (Pikabu Games SDK)](https://games.pikabu.ru/sdk/docs/sdk/init) (in Russian)
11. [Public offer for game developers on Pikabu Games](https://games.pikabu.ru/page/sdk-offer) (in Russian)
12. [Common Features (GamePush)](https://docs.gamepush.com/docs/get-start/common-features/)
13. [Advertising (GamePush)](https://docs.gamepush.com/docs/advertising/)
14. [Ads (Pikabu Games SDK docs)](https://games.pikabu.ru/sdk/docs/sdk/ads) (in Russian)
15. [Ad integration recommendations (Pikabu Games SDK docs)](https://games.pikabu.ru/sdk/docs/requirements/ads) (in Russian)
16. [Payments (GamePush)](https://docs.gamepush.com/docs/purchases/payments/)
17. [In-game purchases (Pikabu Games SDK docs)](https://games.pikabu.ru/sdk/docs/sdk/iap) (in Russian)
18. [Data validation (Pikabu Games SDK docs)](https://games.pikabu.ru/sdk/docs/sdk/verification) (in Russian)
19. [Cloud saves (Pikabu Games SDK docs)](https://games.pikabu.ru/sdk/docs/sdk/storage) (in Russian)
20. [Player Manager (GamePush)](https://docs.gamepush.com/docs/player/player-manager/)
21. [Player and authorization (Pikabu Games SDK docs)](https://games.pikabu.ru/sdk/docs/sdk/player) (in Russian)
22. [Game Distribution (GamePush)](https://docs.gamepush.com/docs/distribution/)
23. [Game Content Requirements (Pikabu Games SDK)](https://games.pikabu.ru/sdk/docs/requirements/content) (in Russian)
24. [Platforms (GamePush)](https://docs.gamepush.com/docs/platforms/)
25. [Publish Game on Pikabu Games, Russian (GamePush)](https://docs.gamepush.com/ru/docs/distribution/pikabu/) (in Russian)
26. [Age rating selection recommendations (Pikabu Games SDK docs)](https://games.pikabu.ru/sdk/docs/requirements/age-rating) (in Russian)
27. [What the SDK Can Do (Pikabu Games SDK)](https://games.pikabu.ru/sdk/docs/intro/what-do) (in Russian)
28. [First Studio login (Pikabu Games SDK docs)](https://games.pikabu.ru/sdk/docs/studio/first-session) (in Russian)
29. [Moderation and publication (Pikabu Games SDK docs)](https://games.pikabu.ru/sdk/docs/studio/moderation) (in Russian)
30. [SDK testing (Pikabu Games SDK docs)](https://games.pikabu.ru/sdk/docs/sdk/testing) (in Russian)
31. [Income and payouts (Pikabu Games SDK docs)](https://games.pikabu.ru/sdk/docs/studio/income) (in Russian)
32. [Authorization (GamePush)](https://docs.gamepush.com/docs/authorization/)
33. [Social Actions (GamePush)](https://docs.gamepush.com/docs/social-actions/)
