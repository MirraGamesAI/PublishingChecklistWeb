### Kongregate Checklist

Requirements of Kongregate for a Unity WebGL game, from its docs site, its submission checklists, and its developer help center. Use it together with the common checklist.

Checked on 2026-12-19.

### A. Build

- [ ] A1. `Required` The game upload is 1 GB or less. [1]
- [ ] A2. `Required` A WebGL-only build uses the `HTML5/WebGL` upload option as one `index.html` file or one zip with `index.html` at its root; zip is the only accepted compression. [2]
  - Note: for Unity games the WebGL build is the primary format; a `.unity3d` upload is optional.
- [ ] A3. `Required` The game plays in a web browser, launches reliably, and does not crash during normal play. [3, 4]
- [ ] A4. `Required` The game works in Internet Explorer. [5]
- [ ] A5. `Required` The game works in Safari. [6]
  - Note: the docs checklist marks Safari support optional. [5]
- [ ] A6. `Recommended` A game that cannot support Safari detects the browser and suggests Firefox or Chrome. [5]
- [ ] A7. `Recommended` Every asset, including the Kongregate API script, loads over HTTPS, and every API or service the game calls accepts requests from the game origin (CORS). [7, 8]
- [ ] A8. `Recommended` A self-hosted or iframe game's server sends no `X-Frame-Options` `DENY` or `SAMEORIGIN` header and no CSP `frame-ancestors` rule that blocks embedding on Kongregate. [8]
- [ ] A9. `Recommended` The game is checked in Kongregate Preview mode before it is submitted. [8]

### B. SDK integration

- [ ] B1. `Required` The game waits for `kongregateAPI.loadAPI` to finish before it calls the API. [9]
- [ ] B2. `Recommended` The game loads and initializes the API once per page load, as soon as the game loads. [9, 10]
- [ ] B3. `Recommended` The Unity WebGL build calls the Kongregate JavaScript API through a `.jslib` plugin in the project's `Plugins` folder. [11]
- [ ] B4. `Recommended` The `kongregate_api.js` script tag is in the head of the page that hosts the Unity build, unless the Kongregate Unity Preloader is used. [11]
  - Unity: Kongregate offers a WebGL Template with a Unity Preloader that loads the JavaScript API.
- [ ] B5. `Required` Without the Kongregate WebGL Template, the page sets `window.unityInstance` from `createUnityInstance`, or the API cannot be reached. [11]
- [ ] B6. `Recommended` Server API calls that need the game API key are never made from the game client. [12]
- [ ] B7. `Required` Signed requests from Kongregate are decoded and verified before their parameters are used. [13]
- [ ] B8. `Recommended` Server callbacks from Kongregate that lack a valid game API key are ignored. [12]

### C. Game events

- [ ] C1. `Required` Every statistic value is a non-negative integer. [10]
- [ ] C2. `Recommended` The game sends an `initialized` or `loaded` statistic with the value 1 each time it loads successfully. [5]
  - Note: the Statistics page offers the initialized-stat filter service only to virtual-goods-enabled games. [10]
  - Note: games using the initialized-stat filter are excluded from weekly and monthly contests. [6]
  - Note: the docs checklist names monthly contests only. [5]
- [ ] C3. `Required` When used, the initialized statistic is sent at the title screen, no later than character selection, and never after the tutorial or first level. [5]
- [ ] C4. `Recommended` Each statistic is sent when its event occurs and sent again on every game load. [5]
  - Note: statistics are needed if Kongregate later adds badges to the game.
- [ ] C5. `Recommended` The game tracks 3 to 5 statistics, including a max statistic such as `GameComplete` 1 sent when the game is completed. [10]

### D. Ads

- [ ] D1. `Required` The game contains no third-party advertising, sponsorships, or third-party ad system, and this is confirmed in the upload form. [2, 3]
- [ ] D2. `Required` Only Kongregate ad and monetization systems are used, and they work correctly. [4]
  - Note: as of the 2026-12-14 update, the Reward Video API and Interstitial Ad API are temporarily unavailable; Kongregate aims to restore them in 2027. [3]

### E. Purchases (If used)

- [ ] E1. `Required` In-app purchases use the Kreds (Virtual Goods) API, and every non-Kreds payment method is removed. [14]
  - Note: guests cannot buy items; the game handles them, for example by asking them to sign in. [15]
- [ ] E2. `Required` A game that uses Kreds implements the Virtual Goods API before it is submitted for approval. [2]
  - Note: the older Integration Overview asks for permission by email before integration; the newer help center reviews no submissions sent by email. [3, 14]
- [ ] E3. `Required` A dynamic purchasing item description is 255 characters or less. [16]
- [ ] E4. `Required` Item prices are set server-side, and the prices in the game UI match the server prices. [5, 17]
- [ ] E5. `Required` Unless the game uses the dynamic item purchasing API, it checks for uncredited Kreds purchases every time it starts. [5]
- [ ] E6. `Required` Unless the game uses the Dynamic Purchase API, consumable and credit-once items are consumed with the server-side `use_item` call. [15]
- [ ] E7. `Required` A purchased item shows up quickly after the purchase completes. [5]
- [ ] E8. `Required` In-app purchases are tested thoroughly before submission. [15]
  - Note: test purchases from the developer account cost 0 Kreds and run the full flow.
- [ ] E9. `Recommended` Prices are shown in Kreds, not dollars. [15]
- [ ] E10. `Recommended` Purchase dialog results are verified with a separate API call, server-side where possible. [15]

### F. Saves and accounts

- [ ] F1. `Required` The game has no own account system and does not require players to create an account, give an email, connect through Facebook, or use any non-Kongregate login. [3, 18]
  - Note: the upload form requires confirming that the game has no outside login or microtransaction systems. [2]
- [ ] F2. `Required` A game with server-side accounts uses the full Kongregate Authentication API and does not trust the user ID from the URL. [5, 14]
- [ ] F3. `Required` The game identifies the user correctly and switches to the new user after a logout and a login as someone else. [5]
- [ ] F4. `Recommended` Player records are keyed by the Kongregate user ID, never by the username, which can change. [18]
- [ ] F5. `Recommended` Guests see a landing page with a Register button that calls `kongregate.services.showRegistrationBox()`, and the game logs the player in when the login event fires. [5]
- [ ] F6. `Required` A game that collects player data has a privacy policy in the game and in the game description. [4]
- [ ] F7. `Required` Collected user data is used only to run or improve the game on Kongregate. [19]
- [ ] F8. `Recommended` Core gameplay does not rely on third-party cookies and handles storage restrictions gracefully. [8]

### G. Screen and interface

- [ ] G1. `Recommended` The game UI responds to changes in canvas size and is designed around a minimum size. [20]
  - Note: a game whose max size is wider than the page layout opens in theater mode at full page width.
- [ ] G2. `Recommended` A minimum game frame size set in the upload form's Iframe Settings stays under 1100x700 px; if it has to be larger, it is no more than 1150x750 px. [2]
- [ ] G3. `Recommended` For a portrait game, the minimum frame width set in Iframe Settings is at least 620 px. [2]
- [ ] G4. `Recommended` Fullscreen starts only in response to a player action. [8]

### H. Localization

- [ ] H1. `Required` The game description is in English and the game has an English language option. [4]
  - Note: a single-language game is in English. [21]
- [ ] H2. `Recommended` A multi-language game has a language selector or icon. [21]
- [ ] H3. `Recommended` One language is used consistently across all elements of the game. [21]

### I. Audio and pause

- [ ] I1. `Recommended` Audio starts only after a player action, such as clicking Start or interacting with the canvas. [8]

### J. Content

- [ ] J1. `Required` The game does not target or mainly suit children under 13; Kongregate is for users 13 and older. [22]
- [ ] J2. `Required` The game has no explicit sexual content, pornography, or nudity. [21]
- [ ] J3. `Required` The game has no excessive violence or gore, such as graphic injury, dismemberment, or exposed organs. [21]
- [ ] J4. `Required` The game has no harassment, threats of violence, hate speech, or discrimination. [21]
- [ ] J5. `Required` All content in the game is used with the appropriate rights or licenses. [21]
- [ ] J6. `Required` The game shows no likeness of a real person without approval. [21]
- [ ] J7. `Recommended` A game that uses licensed IP or branding includes the license details with its submission. [4]
- [ ] J8. `Required` The game has no hidden charges, undisclosed purchases, misleading advertising, or manipulative monetization aimed at minors. [21]
- [ ] J9. `Required` Game code installs no software, collects no data without disclosure, does not interfere with devices, and does not exploit the platform. [21]
- [ ] J10. `Recommended` The game collects no unnecessary personal data, accesses no unauthorized system resources, leaves platform security alone, and runs no hidden background processes. [4]
- [ ] J11. `Required` AI-generated content infringes no IP, comes from lawfully obtained training data, and follows the Developer Content Standards. [21]
- [ ] J12. `Recommended` Safeguards such as moderation and filtering are considered for a game that lets players generate AI content. [23]
- [ ] J13. `Required` Blockchain or digital asset features comply with applicable law, disclose asset mechanics to players, and keep smart contracts secure and working. [21]

### K. Links and branding

- [ ] K1. `Required` The game has no links that take players outside Kongregate; referral links point back to Kongregate. [4, 5]
  - Note: `kv_` URL parameters pass into the game iframe. [5]
  - Note: Kongregate may unpublish a game that links to other platforms or stores. [24]
- [ ] K2. `Required` The title uses no existing game name that is not yours, no real person's name, and no unlicensed IP or brand. [2]

### L. Store page

- [ ] L1. `Required` The submission includes a game description, how-to-play instructions, and screenshots. [4]
- [ ] L2. `Required` The game description includes an age suitability guide such as 13+, 16+, or 18+. [22]
- [ ] L3. `Required` A game with in-app purchases says so in its description. [15]
- [ ] L4. `Required` If AI was used to make the game, the description says how. [4]
- [ ] L5. `Recommended` The game icon is at least 500x400 px, in JPG, GIF, or PNG. [2]
  - Note: the older kongregate.com checklist asks virtual goods games after approval for 66x66 and 171x137 spotlight icons. [6]
- [ ] L6. `Recommended` Screenshots are at least 600x400 px, in JPG, GIF, or PNG. [2]
  - Note: up to 5 screenshots can be uploaded.
- [ ] L7. `Recommended` A title on the cover is centered so it is never cropped. [5]
  - Note: the cover also appears as small as 20x20 px.
- [ ] L8. `Recommended` The category chosen in the upload form best fits the game's gameplay genre. [2]

### M. Submission and review

- [ ] M1. `Required` The game is submitted by an approved, registered Kongregate developer through the Developer Portal. [3]
- [ ] M2. `Required` The uploader is a developer of the game with the legal right to publish it on Kongregate. [3]
- [ ] M3. `Required` The developer accepts the Kongregate Game License and Upload Agreement. [3]
- [ ] M4. `Required` The developer's payment information is provided; the game is not published without it. [3]
- [ ] M5. `Recommended` The Kongregate username is chosen with care, since the game is published under it and it cannot be changed later. [3]
- [ ] M6. `Recommended` The game is uploaded to the account it will be published under before it is submitted for approval. [5]
- [ ] M7. `Required` To publish the same game under a new account, the existing game is unpublished first. [4]
  - Note: updates and new versions go to the existing game in the Developer Portal, not a new submission.
- [ ] M8. `Required` Player bug reports that arrive by email get a prompt reply. [2]

### Good to know

- Kongregate accepts HTML5/WebGL games, Unity Web Player games, and an iframe option. [3]
- The Kongregate API works only on kongregate.com; integrating it elsewhere results in errors. [25]
- The Developer Portal appears only on approved developer accounts. [26]
- Up to 3 collaborators and up to 20 testers can play the game in Preview while it is in review. [3]
- Review has no stated duration and may take a while. [2]
- Exclusive games get greater visibility and occasional promotions. [2]
- Developers can earn up to 70% revenue share per approved game; the rate depends on the Revenue Share Programs they opt into. [27]
- Each game opts in or out of Revenue Share Programs from the Royalty Revenue Share link on its dashboard; program details, for example of an Advertising program, are in the Developer Portal. [28]
- As of the 2026-12-14 update, the Reward Video API and Interstitial Ad API are temporarily unavailable; Kongregate aims to restore them in 2027. [3]
- Payments are based on Net Revenue after taxes, refunds, and payment costs, and are generally issued within 45 days after the end of the month the revenue was earned. [29]
- Each month ends with a 30-day fraud verification period before payment; revenue disputes are raised within 10 business days of the monthly reconciliation. [29]
- Balances under USD 500 carry forward until they exceed USD 500 or the agreement ends. [29]
- Payouts go by PayPal or by electronic funds transfer (US only). [29]
- Ad revenue reports trail by about 30 days, so a new game may show no ad revenue for at least 30 days. [30]
- Kongregate friends are one-directional follows, not mutual friendships. [31]

### Not documented

- Load-time limits, and any initial download size limit below the 1 GB upload cap, for WebGL games.
- A save or cloud-save API.
- The list and terms of Revenue Share Programs, published only in the Developer Portal.
- Mobile device support.
- Pausing and muting when the tab loses focus.

### Sources

1. [Maximum game upload size](https://kongregatedevelopers.zendesk.com/hc/en-us/articles/44514810779661)
2. [How to complete the game information (upload step)](https://kongregatedevelopers.zendesk.com/hc/en-us/articles/44404778564109)
3. [How do I submit a game to Kongregate](https://kongregatedevelopers.zendesk.com/hc/en-us/articles/44205164389005)
4. [Checklist to review before uploading a game](https://kongregatedevelopers.zendesk.com/hc/en-us/articles/44215514279693)
5. [Submission Checklist (docs site)](https://docs.kongregate.com/docs/submission-checklist-1)
6. [Game Submission Checklist (kongregate.com)](https://www.kongregate.com/en/pages/submission-checklist)
7. [Hosting your game securely](https://docs.kongregate.com/docs/hosting-your-game-securely)
8. [Game does not work in an iframe on Kongregate](https://kongregatedevelopers.zendesk.com/hc/en-us/articles/46864133398029)
9. [JavaScript API](https://docs.kongregate.com/docs/javascript-api)
10. [Statistics and High Scores](https://docs.kongregate.com/docs/concepts-statistics)
11. [Unity API](https://docs.kongregate.com/docs/unity-api)
12. [Server Side API](https://docs.kongregate.com/docs/server-side-http)
13. [Signed Requests](https://docs.kongregate.com/docs/concepts-signed-requests)
14. [Integration Overview](https://docs.kongregate.com/docs/integration-overview)
15. [Kreds and Virtual Goods](https://docs.kongregate.com/docs/concepts-virtual-goods)
16. [Dynamic Purchasing](https://docs.kongregate.com/docs/api-dynamic-purchasing)
17. [Useful URLs and Resources](https://docs.kongregate.com/docs/useful-urls-resources)
18. [Authentication](https://docs.kongregate.com/docs/concepts-authentication)
19. [User Information and Friends](https://docs.kongregate.com/docs/concepts-user-information-and-friends)
20. [How big can the game resolution be](https://kongregatedevelopers.zendesk.com/hc/en-us/articles/44514641252109)
21. [Developer Content Standards](https://kongregatedevelopers.zendesk.com/hc/en-us/articles/44202499794445)
22. [Age restrictions for submitted games](https://kongregatedevelopers.zendesk.com/hc/en-us/articles/44202662179597)
23. [Disclosing AI-generated content](https://kongregatedevelopers.zendesk.com/hc/en-us/articles/44273865068557)
24. [What causes a game to be deleted or unpublished](https://kongregatedevelopers.zendesk.com/hc/en-us/articles/44514072869901)
25. [Client API Introduction](https://docs.kongregate.com/docs/client-api-introduction)
26. [What the Developer Portal is and where to find it](https://kongregatedevelopers.zendesk.com/hc/en-us/articles/44394671315469)
27. [Developer royalty rate](https://kongregatedevelopers.zendesk.com/hc/en-us/articles/44203765666061)
28. [How the Revenue Share Programs work](https://kongregatedevelopers.zendesk.com/hc/en-us/articles/44216859526797)
29. [How and when developers are paid](https://kongregatedevelopers.zendesk.com/hc/en-us/articles/44203946902285)
30. [How to see ad revenue](https://kongregatedevelopers.zendesk.com/hc/en-us/articles/47621171959053)
31. [Kongregate Launch 101](https://docs.kongregate.com/docs/kongregate-launch-101)
