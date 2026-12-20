### VK Checklist

Requirements of VK, the VKontakte games catalog, for a Unity WebGL game. Use it together with the common checklist.

Checked on 2026-12-19.

### A. Build

- [ ] A1. `Required` The game runs on at least 1 main platform: the VK app for Android 5.1 or later, the VK app for iOS 10.3 or later, m.vk.ru, or vk.ru. [1]
- [ ] A2. `Required` Game files and resources are publicly reachable over HTTPS. [2]
  - Note: with a self-signed SSL certificate the game does not work in the VK mobile apps. [2]
- [ ] A3. `Required` On desktop and mobile web, the game server allows loading in an iframe and sends no `X-Frame-Options` header. [2]
  - Note: on desktop web, VK opens a page with an iframe and loads the game into it. [2]
- [ ] A4. `Required` On desktop and mobile web, the game works over HTTPS in all current versions of Chrome, Firefox, Opera and Yandex Browser without extra plugins. [1]
- [ ] A5. `Required` On VK hosting, the build contains no audio or video files. [3]
- [ ] A6. `Required` From 10 December 2026, uploads to VK hosting use `vk-miniapps-deploy` 1.0.2 or later. [3]
- [ ] A7. `Required` No sensitive information, including private API access keys, is stored on the client side. [1]
- [ ] A8. `Required` Data and requests sent from client to server are protected against tampering, duplication and inflation. [1]
- [ ] A9. `Required` The game is protected against injection of foreign malicious code. [1]
- [ ] A10. `Required` The game limits the number of requests a user sends to the server and handles excess request frequency and data volume. [1]
- [ ] A11. `Required` The game handles errors and non-standard requests correctly and denies access to data files and their full server paths. [1]

### B. Loading and performance

- [ ] B1. `Required` The game is available at any time, works without failures or errors, and never hangs in endless loading, even on non-standard user paths. [1]
- [ ] B2. `Required` A spinner, progress bar or skeleton screen shows while content loads, and a long load shows its progress. [1]
- [ ] B3. `Required` On mobile, the game works on an unstable connection and handles short network outages. [1]

### C. SDK integration

- [ ] C1. `Required` The VK Bridge library is connected and initialized correctly. [1]
- [ ] C2. `Required` `VKWebAppInit` is sent right after game start, before any other message and before long resource loading, within 30 seconds. [2]
  - Note: the call is `bridge.send("VKWebAppInit", {})`. [2]
- [ ] C3. `Recommended` The game reads the platform it runs on with `VKWebAppGetClientVersion` or the `vk_platform` launch parameter. [4]

### D. Ads (If used)

- [ ] D1. `Required` Ads come only from the VK ad network: no other ad networks, third-party ad code or media ad systems. [1, 5]
  - Note: traffic exchange between VK Mini Apps apps, cases agreed with VK, and ads for your own games and mini apps published in the VK and OK catalogs are allowed. [1, 5]
- [ ] D2. `Required` The developer accepts the ad offer at `https://dev.vk.ru/ru/apps-offer-ad` to enable ads. [1]
- [ ] D3. `Required` Ads comply with the VK Terms, the ad tool's requirements and Russian law, including Federal Law 38-FZ On Advertising. [1]
- [ ] D4. `Required` No media ads show at game launch or before the user could get to know the mechanics. [1]
  - Note: ads shown right after launch are blocked; the game still runs but earns no ad revenue. [6]
- [ ] D5. `Required` Media ads never interrupt the game unexpectedly. [1]
- [ ] D6. `Required` Interstitial ads show only during an explicit loading process, such as loading the next level or location. [1]
  - Note: the ads overview allows interstitials without user confirmation at any transition between screens, such as between levels. [5]
  - Note: the ads overview gives an interstitial up to 5 seconds; the placement rules give a full-screen media ad block up to 30 seconds. [1, 5]
- [ ] D7. `Required` Interstitials never run back to back and show at most once per 30 seconds. [1]
- [ ] D8. `Recommended` An interstitial shows before the new game screen renders. [5]
- [ ] D9. `Required` A rewarded ad shows only when the user presses the show button and confirms readiness to watch, and the prompt states the reward. [1, 5]
  - Note: a rewarded ad lasts up to 30 seconds; with no fill, a static image with a shorter display time may show instead of video. [5]
- [ ] D10. `Required` At most 1 rewarded media ad shows per user activation. [1]
- [ ] D11. `Required` `VKWebAppCheckNativeAds` is called before a rewarded ad is shown, and the user consents to watch it. [7]
  - Note: if the watch-ad button shows with no ad material loaded, pressing it does nothing. [7]
- [ ] D12. `Required` The Promise results of `VKWebAppCheckNativeAds` and `VKWebAppShowNativeAds` are checked in `then` and `catch` handlers. [7]
- [ ] D13. `Recommended` The `VKWebAppCheckNativeAds` preload runs apart from the `VKWebAppShowNativeAds` call, for example on a timer, not back to back. [7]
- [ ] D14. `Required` Ad views earn no money or material compensation, including currency that can be withdrawn or converted to money. [1]
- [ ] D15. `Required` Watching ads is not the only or main way to get virtual goods; similar goods are obtainable by playing. [1]
- [ ] D16. `Required` The game uses no automatic ad-calling systems. [6]
- [ ] D17. `Recommended` The game sets its own daily limit of rewarded ads per user, keeps screens free of banner overload and does not show video ads too often. [6]
- [ ] D18. `Recommended` After the ad integration is verified, ad blocks are replaced with placeholders for further testing. [6]
- [ ] D19. `Required` No ad banners show on the onboarding screen. [1]
  - Note: `VKWebAppShowBannerAd` shows a banner at the top or bottom of the screen and `VKWebAppHideBannerAd` hides it. [1, 8]
- [ ] D20. `Required` A banner's active area is at least 20 px from other functional elements, and at least 100 px from the functional area in a game that needs frequent taps. [1]
- [ ] D21. `Required` A banner never covers a functional area needed to use the game and never restricts closing the game. [1]
- [ ] D22. `Required` A banner never appears unexpectedly in an area the user was tapping for core functions. [1]
- [ ] D23. `Required` Other game elements never cover the banner, and the banner and all its parts stay fully visible without blending with the background. [1]
- [ ] D24. `Required` The banner is never altered to mislead users about where it leads. [1]
- [ ] D25. `Recommended` In a game on several platforms, banner display is checked on each of them. [8]

### E. Purchases (If used)

- [ ] E1. `Required` Virtual goods are sold only for VK Votes, and the developer accepts the offer at `https://dev.vk.ru/ru/apps-offer`. [1]
- [ ] E2. `Required` No other payment method exists: no third-party sites, no money payments such as VK Pay, and no entry point sending users to other platforms to pay. [1, 4]
- [ ] E3. `Required` In-game currency can be obtained only for Votes or OKs. [9]
  - Note: the placement rules instead require that watching ads is not the only or main way to get virtual goods and that similar goods are obtainable by playing. [1]
- [ ] E4. `Required` The button that opens the payment confirmation shows the number of Votes or OKs the item costs. [4]
- [ ] E5. `Required` Paid goods and rewarded ads state clearly what the user gets, with no hidden rewards, fees or extra payments. [1]
- [ ] E6. `Required` Virtual goods cannot be withdrawn or exchanged for money, digital or physical goods. [1]
- [ ] E7. `Required` Virtual goods are used only inside the game; users transfer them to each other only as one-time gifts. [1]
- [ ] E8. `Required` Payments use payment notification handling on the game server plus VK Bridge events on the client. [4]
- [ ] E9. `Recommended` In-game currency is not sold by subscription. [4]

### F. Saves and accounts

- [ ] F1. `Required` The game authorizes users by launch parameters and validates the launch parameter signature. [1]
- [ ] F2. `Required` The game is reachable without leaving VK, without separate registration and without third-party login. [1]
- [ ] F3. `Required` The game never asks users for email, passwords, phone numbers, passport data or other personal information. [1]
- [ ] F4. `Required` User progress is synchronized between the versions for different platforms. [1]
- [ ] F5. `Recommended` Data is stored with `VKWebAppStorageSet`, `VKWebAppStorageGet` and `VKWebAppStorageGetKeys`, bound to the user ID. [3]
  - Note: on VK hosting the app URL changes after each upload, so cookies and `localStorage` values become unavailable. [3]
- [ ] F6. `Recommended` User IDs and other required values are stored as Int64, not Int32. [2]
- [ ] F7. `Required` A user agreement and a privacy policy are set in the control panel, and the user accepts them before using the game. [1]
- [ ] F8. `Required` The game asks permission before publishing personal data such as posts or photos, and the user can refuse. [9]
- [ ] F9. `Required` A refused permission is handled correctly, and the refusal is remembered when the game can continue without it. [1]
- [ ] F10. `Recommended` The game requests only the permissions it needs. [10]
- [ ] F11. `Required` If the game creates an account or uses VK profile data, users can freely delete their account and data on request. [1]

### G. Controls

- [ ] G1. `Required` The game reacts identically to user actions on all supported platforms and devices. [1]

### H. Screen and interface

- [ ] H1. `Required` The game scales to all screen sizes without distortion, cropped UI or horizontal browser scrolling. [1]
- [ ] H2. `Required` On mobile, the game respects the top and bottom safe areas taken by system elements. [1]
- [ ] H3. `Required` In a game placed on both desktop and mobile, the game field, UI and text sizes are adapted separately for each. [1]
- [ ] H4. `Required` All texts are comfortable to read, with no hard-to-read fonts, and fonts adapt to the screen sizes of all supported mobile devices. [1]
- [ ] H5. `Required` Images have no defects, and game objects and UI keep their proportions. [1]
- [ ] H6. `Required` A full start menu shows all options, and the player can return to the main menu at any time. [1]
- [ ] H7. `Required` Navigation, publishing, social and volume controls are clearly visible, and their purpose is intuitive. [1]
- [ ] H8. `Required` Close, decline and skip buttons are never disguised or restricted to provoke unwanted actions. [1]
- [ ] H9. `Required` Transitions between sections, button presses and links behave predictably. [1]
- [ ] H10. `Required` An empty page or a failed content load shows a stub that informs about the error. [1]
- [ ] H11. `Required` Features that do not work or are not allowed on a platform are absent and hidden on that platform. [1]
- [ ] H12. `Required` On an unsupported platform, the game shows a correct stub saying so; native platform stubs are allowed. [1]
- [ ] H13. `Required` UI, graphics and sounds are consistent across game sections and create one atmosphere. [1]
- [ ] H14. `Required` The game idea and mechanics are clear to the user from the first minutes. [1]
- [ ] H15. `Required` The game teaches through gameplay, not through text sections of instructions and rules. [1]
- [ ] H16. `Required` The game has a tutorial mode with hints for new players. [9]

### I. Localization

- [ ] I1. `Required` Russian is the main language: all UI elements, texts, dialogs, descriptions and instructions are in Russian. [1, 9]
- [ ] I2. `Required` With extra localizations, the game opens in the user's VK language, or in Russian when that language has no translation. [1]
- [ ] I3. `Required` Texts are split into paragraphs and written without errors or typos. [1]

### J. Audio and pause

- [ ] J1. `Required` The player can turn sound off with a quick sound toggle or volume control. [1, 9]
- [ ] J2. `Required` On mobile, the game handles `VKWebAppViewHide` so sounds stop after the app is closed. [1]
- [ ] J3. `Required` Background activities stopped on hide resume when the user returns. [11]
- [ ] J4. `Recommended` Music and other background activity turn off on minimize and back on on restore. [2]
- [ ] J5. `Recommended` In the VK mobile app, the game tracks hide and restore with `VKWebAppViewHide` and `VKWebAppViewRestore`; on desktop and mobile web, with `visibilitychange` and `document.hidden`. [11]
- [ ] J6. `Required` Player actions get worked-out audiovisual feedback. [1]

### K. Social features

- [ ] K1. `Required` Features stay unrestricted for users who decline social mechanics: invites, story posts, favorites, promo notifications and joining communities. [1]
- [ ] K2. `Required` The game gives no extra bonuses or other incentives for using social mechanics. [1]
  - Note: the rules list exceptions, such as friends launching the game from the player's invitation or referral link. [1]
- [ ] K3. `Required` At first launch, before the game is used, no interrupting popup asks to subscribe, allow promo messages, recommend the game or add it to favorites. [1]
- [ ] K4. `Required` A declined promo request is remembered and repeated at most once a month on later launches. [1]
- [ ] K5. `Required` Levels, points and missions are granted only for active player actions, not for bonuses, gifts or friends' actions. [1]
- [ ] K6. `Recommended` The game has social mechanics for player interaction, such as a Tell friends button. [1, 9]
- [ ] K7. `Required` In a game that sends notifications, users can turn notifications off inside the game. [1]
- [ ] K8. `Required` In a game that sends notifications, no function is restricted for users who refuse them. [1]
- [ ] K9. `Required` In a game that sends notifications, a notification text is 250 characters or less, without typos or grammar errors. [1]
- [ ] K10. `Required` In a game that sends notifications, no advertising offer is sent through them without the user's proper consent. [1]

### L. Content

- [ ] L1. `Required` The minimum time to complete the game is over 10 minutes. [1]
- [ ] L2. `Required` Age restrictions, if any, are shown to the user at first launch. [1]
- [ ] L3. `Required` No pornographic or explicitly sexualized content, no content about making, using or promoting drugs, and no suicide methods or material promoting violence and cruelty. [1]
- [ ] L4. `Required` No discriminatory or offensive content, including obscene language, and no calls to behavior dangerous to life or health, such as roofing or train surfing. [1]
- [ ] L5. `Required` The game does not deceive users, abuse their trust or mislead about its mechanics, and does not present some functions as others or imitate functions. [1]
- [ ] L6. `Required` Third-party trademarks, characters, APIs and other content are cleared with the rights holder, and the permission can be shown on request. [1]
- [ ] L7. `Required` Contests and promotions run only after separate approval by VK. [1]
- [ ] L8. `Required` The game is not a clone copying the functions, UI or design of an existing app. [1]
- [ ] L9. `Required` A new game differs significantly from the same developer's game already in the catalog. [9]
- [ ] L10. `Required` The game does not look entirely AI-generated. [1]
- [ ] L11. `Required` The game is not too complex, inconvenient or underdeveloped, and its design shows attention to detail. [1]
- [ ] L12. `Required` The game's graphics are of good quality. [9]
- [ ] L13. `Required` The start uses a minimum of mechanics in tutorial mode, and the other mechanics are introduced one by one. [1]
- [ ] L14. `Required` The game has progression and player growth. [1]
- [ ] L15. `Required` The game has a worked-out difficulty curve and starts relatively easy. [1]
- [ ] L16. `Required` The game has a worked-out game loop whose response to player actions motivates continued play. [1]
- [ ] L17. `Required` Spent progress blockers, such as lives or energy, regenerate by themselves on a timer. [1]
- [ ] L18. `Required` After first install, the player has a full balance of lives or energy and no earned progress or completed levels. [1]
- [ ] L19. `Required` The game is not made for narrow user groups and is not just a collection of texts or images without gamification. [1]
- [ ] L20. `Required` If users can upload or publish content, they explicitly accept a user agreement that defines and bans unacceptable content. [1]
- [ ] L21. `Required` If the game has user content, it is moderated regularly, and with post-moderation players can report inappropriate content. [1]
- [ ] L22. `Required` If the game has user content, inappropriate content is removed within 48 hours of a complaint. [1]
- [ ] L23. `Required` For placement in the VK app for iOS, the game complies with all App Store rules and guidelines. [1]
- [ ] L24. `Required` For placement in the VK app for Android, the game complies with all applicable app store rules. [1]

### M. Links and branding

- [ ] M1. `Required` The game has no links to third-party sites, except for user support. [1]
- [ ] M2. `Required` Core functions work without sending users to third-party resources or sites. [1]
- [ ] M3. `Required` Nothing moves the audience to versions outside VK Mini Apps: no ads, progress-transfer instructions or links in the game or its community. [1]
- [ ] M4. `Required` The game has no design elements, logos or mentions of social networks or app platforms other than VK. [1]
- [ ] M5. `Required` If users can post links, links to third-party sites open through the `https://vk.ru/away.php?to=` redirect page. [1]
- [ ] M6. `Required` The game has a support contact channel: a community link, an in-game page, an email address or the author's page. [9]
- [ ] M7. `Required` Public contact data about the developer is given in the user agreement, the app description or the official community. [1]

### N. Store page

- [ ] N1. `Required` The universal icon is 576x576 px, JPG or PNG. [12]
- [ ] N2. `Required` The catalog and snippet icon is 278x278 px, JPG or PNG. [12]
- [ ] N3. `Required` The small icon is 150x150 px, JPG or PNG. [12]
- [ ] N4. `Required` The favicon is 32x32 px, JPG, PNG or GIF, 50 KB or less, uploaded manually. [12]
- [ ] N5. `Required` The large snippet image is 1120x630 px, JPG, PNG or GIF. [12]
  - Note: without a video, VK uses the large snippet image, and without that, the universal icon. [12]
- [ ] N6. `Required` The large snippet keeps the title, logo and key elements out of the bottom area, where system text may cover them. [12]
- [ ] N7. `Required` Game screenshots are 600x1200 px, JPG, PNG or GIF. [12]
  - Note: changing the screenshot orientation deletes the uploaded screenshots permanently. [12]
- [ ] N8. `Recommended` All screenshots share one size and one orientation, horizontal or vertical. [12]
- [ ] N9. `Recommended` Each screenshot shows one picture, not a collage of screenshots. [10]
- [ ] N10. `Required` The launch screen icon is in Lottie format. [12]
- [ ] N11. `Required` When a featured collection is requested after a game update, such as a seasonal event, the large snippet image is updated first; it cannot change while the game is in a collection. [12]
- [ ] N12. `Required` The title is unique, and the name and look are not the same as, or confusingly similar to, another app in the catalog. [1, 9]
- [ ] N13. `Required` Names and descriptions do not use the VK brand in Latin or Cyrillic spelling, including VKontakte, unless a separate agreement allows it. [1]
- [ ] N14. `Required` Covers, icons and banners carry no attention-grabbing extras: notification badges, numbers, frames, check marks, ribbons, the VK logo, gifts or stickers. [1]
- [ ] N15. `Recommended` The game title is in Russian. [10]

### O. Submission and review

- [ ] O1. `Required` The game integrates at least 1 monetization mechanic and only these: virtual goods for VK Votes, rewarded ads, interstitial ads and ad banners. [1]
- [ ] O2. `Required` The developer is registered in the payouts cabinet before requesting moderation; monetization is available only after registration and moderation. [13, 14]
- [ ] O3. `Required` Every mandatory setting in the Moderation section checklist is completed before moderation is requested. [14]
- [ ] O4. `Required` For catalog publication, the game is enabled, visible to users and finished, with no test content and no enabled console. [1, 9]
  - Note: a new game is visible only to its admins until State is set to Enabled under Placement; then it is reachable by direct link. [2]
- [ ] O5. `Required` The application describes the game idea and how it works in the Main scenarios description field, with usage scenarios if the game has complex interaction mechanics. [9]
- [ ] O6. `Required` For the iOS catalog, the company name is set in the Company Name field under Information, Launch on iOS. [9]
- [ ] O7. `Required` The developer answers each user request within 7 calendar days. [1]
- [ ] O8. `Required` The developer answers VK requests sent through VK Support within 3 calendar days. [1]
- [ ] O9. `Recommended` The game has a community where the developer answers user questions and gives timely technical support. [10]

### P. Testing

- [ ] P1. `Required` The game works without errors on all platforms selected for publication. [9]
- [ ] P2. `Recommended` The game is tested on different devices and browsers. [10]

### Good to know

- The placement rules of 3 December 2026 apply; the old games catalog moderation requirements are obsolete since 22 April 2024. [1, 15]
- A VK game is an HTML5 game for mobile devices and computers that launches from the VK and OK interfaces without download, install or registration. [1, 16]
- The whole moderation procedure takes at least 3 days; a moderator review usually takes 2 to 7 business days. [9]
- At most 2 apps can be in moderation at once, or 1 for a developer with fewer than 10 catalog apps; the wait after a rejection grows with consecutive rejections. [14]
- VK may moderate and test a game before and after publication, and may remove a game that is disabled, not working, or whose developer ignores users, moderators or critical issues. [1, 9]
- Any HTTPS hosting may be used instead of VK hosting, which serves static files only: a ZIP of at most 300 MB, at most 24 uploads per day, up to 10 production and 100 staging versions. [3]
- Until the game passes moderation and is in the catalog, ads and payments run in test mode; ad impressions count after payouts cabinet registration and moderation. [4, 5]
- Selling virtual goods for Votes becomes available after successful moderation, before catalog placement. [1]
- A user can spend at most 3,000 Votes per day in one app; Support can raise the limit. [4]
- Subscriptions charge Votes or OKs every 7, 30 or 90 days, and players may be offered ad removal for Votes or OKs. [4, 5]
- Payouts require registration as self-employed, a legal entity or an individual entrepreneur; individuals cannot withdraw since 1 April 2025, and non-residents of Russia contact Support. [13]
- Purchase revenue is withdrawn to a bank account or an e-wallet, by a scheme that depends on entity type and tax residency. [4]

### Not documented

- Revenue share of purchases and ads.
- Maximum initial download size and loading time of the game; only the 300 MB VK hosting archive limit and the 30-second `VKWebAppInit` interval are stated.
- Size limit of data saved with VK Bridge storage.

### Sources

1. [VK Mini Apps app placement rules (revision of 3 December 2026)](https://dev.vk.ru/ru/mini-apps-rules) (in Russian)
2. [VK Games: first steps](https://dev.vk.ru/ru/games/getting-started) (in Russian)
3. [Static hosting: overview](https://dev.vk.ru/ru/development/hosting/overview) (in Russian)
4. [Selling in-game goods](https://dev.vk.ru/ru/games/monetization/digital-goods) (in Russian)
5. [Ads in games: overview](https://dev.vk.ru/ru/games/monetization/ad/overview) (in Russian)
6. [Ad display recommendations](https://dev.vk.ru/ru/games/monetization/ad/recommendations) (in Russian)
7. [How to add ads to a game](https://dev.vk.ru/ru/games/monetization/ad/implementation) (in Russian)
8. [Banner ads](https://dev.vk.ru/ru/games/monetization/ad/banners) (in Russian)
9. [How to get into the VK and OK catalogs (moderation)](https://dev.vk.ru/ru/games/catalog/moderation) (in Russian)
10. [Tips for building and promoting games](https://dev.vk.ru/ru/games/catalog/advice) (in Russian)
11. [Handling app minimize and restore events](https://dev.vk.ru/ru/development/frontend/minimize-and-restore-events) (in Russian)
12. [Design settings for games](https://dev.vk.ru/ru/games/settings/general/design) (in Russian)
13. [Withdrawal of funds: overview](https://dev.vk.ru/ru/games/monetization/withdrawal/overview) (in Russian)
14. [Moderation settings for games](https://dev.vk.ru/ru/games/settings/moderation) (in Russian)
15. [Moderation requirements for gaming platform apps (obsolete)](https://dev.vk.ru/en/games-catalog-rules)
16. [VK Games: gaming platform overview](https://dev.vk.ru/ru/games/overview) (in Russian)
