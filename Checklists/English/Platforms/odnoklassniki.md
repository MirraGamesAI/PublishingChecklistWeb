### OK Checklist

Requirements of OK (Odnoklassniki) for a Unity WebGL game, from the OK pages that govern games shown in OK: rules, ads, payments, and the mobile launch checklist. Use it together with the common checklist.

Checked on 2026-12-19.

### A. Build

- [ ] A1. `Required` Game servers handle at least 2,000 concurrent players and 25,000 new players per hour. [1, 2]
- [ ] A2. `Required` Total downtime of the game is 48 hours per month or less. [3]
- [ ] A3. `Required` When maintenance or an update pauses the game, users are notified inside the game or by another method the site provides. [3]
- [ ] A4. `Recommended` Maintenance without notice runs between 02:00 and 06:00 Moscow time; daytime maintenance shows players a placeholder. [4]

### B. Loading and performance

- [ ] B1. `Required` On the mobile HTML version (m.ok.ru), the game is 20 MB or less. [5]
- [ ] B2. `Required` On the mobile HTML version (m.ok.ru), loading takes 30 seconds or less. [5]
- [ ] B3. `Required` A loading progress bar shows when loading is long. [5]
- [ ] B4. `Required` The game plays without lag on iPhone 5s and Nexus 5. [6]

### C. Browser behavior

- [ ] C1. `Required` The game works in modern desktop browsers and in Android and iOS mobile browsers. [6]
- [ ] C2. `Required` On an unsupported browser, the game shows a placeholder asking the player to update or switch the browser. [6]
- [ ] C3. `Required` The game runs in the WebView of the OK Android app on all major Android versions above 5. [5]
  - Note: debugging in that WebView needs a request to OK API support and Android 4.4 or later. [6]
- [ ] C4. `Required` The game runs in the OK iOS app and in iOS Safari on all iOS versions above 9. [5]
  - Note: on iOS the game opens in the browser until Apple Developer info is set and OK moderation is passed; changing either field repeats this. [6]
- [ ] C5. `Required` The game runs in Android Chrome mobile web on the currently most popular Chrome versions. [5]

### D. SDK integration

- [ ] D1. `Required` The game talks to the OK API through the multiplatform JS SDK. [6]
  - Note: on mobile platforms the game URL gets the parameter `mob=true`.
- [ ] D2. `Required` FAPI loads from the script `//api.ok.ru/js/fapi5.js`. [7]
- [ ] D3. `Required` The game implements the global `API_callback` function that receives `FAPI.UI` results. [7]
- [ ] D4. `Required` OK SDK dialog windows open only after an active user action. [2]
- [ ] D5. `Required` The game loads no scripts from mail.ru or OK.RU domains and subdomains unless the site rules explicitly permit them. [2]

### E. Ads

- [ ] E1. `Required` All ads use the SDK the platform provides; third-party ad monetization and media ad systems are absent. [8]
  - Note: the formats are interstitial, rewarded, and banner.
- [ ] E2. `Required` No mechanism imitates an ad display. [8]
  - Note: breaking the ad rules can bring a ban on ad monetization, or temporary or permanent removal of the game from the catalog.
- [ ] E3. `Required` No ad shows in the first 30 seconds after the user installs the game. [8]
- [ ] E4. `Required` No ad shows while the user is inactive in the game. [8]
- [ ] E5. `Required` Interstitials never show during active gameplay; they show at natural transitions such as a level change or the end of a level. [8]
- [ ] E6. `Required` Interstitials never show when the player opens an auxiliary state such as settings or the in-game shop. [8]
- [ ] E7. `Recommended` Interstitials show at level transitions, after a lost level, or when opening another player's profile or a game object page, and are not overused. [8, 9]
  - Note: interstitials are found and shown with `FAPI.UI.showAd`. [9]
- [ ] E8. `Required` A rewarded ad starts only after a user action, the user may decline it, and the size and type of the reward show first. [8, 10]
  - Note: these rewarded rules may be skipped when rewarded ads serve only as an interstitial fallback. [8]
- [ ] E9. `Required` A completed rewarded view always grants the reward on return to the game. [8]
- [ ] E10. `Recommended` After any rewarded outcome, the user is told whether the reward was granted. [8]
- [ ] E11. `Required` Rewarded ads are requested with `FAPI.UI.loadAd` and shown with `FAPI.UI.showLoadedAd`. [10]
- [ ] E12. `Required` With banner auto-show on, the game makes no banner SDK calls. [11]
  - Note: auto-show needs no game integration, and the game cannot move or hide that banner through the SDK.
  - Note: with manual integration, `FAPI.UI.requestBannerAds` finds a banner ad.
- [ ] E13. `Required` In-game ads promote only your own other games available on OK. [2]
  - Note: the mobile launch checklist also allows partner games on OK. [5]
- [ ] E14. `Required` Cross-promo ads sit in a 760x60 px box above or below the main content, or in a closable modal window with no forced redirect. [2]
- [ ] E15. `Required` Cross-promo ads are separated from the main content by at least 10 px. [2]
- [ ] E16. `Required` Cross-promo ads take up 25% of the main content or less. [2]
- [ ] E17. `Required` At launch, the game does more than advertise other games. [2]
- [ ] E18. `Required` The game uses and mentions no special offer programs of any kind. [2]
- [ ] E19. `Required` The game sends no intrusive advertising (spam) through any channel. [2]
- [ ] E20. `Required` Ad rule violations the OK team reports are fixed within the deadline the team sets. [8]

### F. Purchases (If used)

- [ ] F1. `Required` All paid options are bought only through OK, for OKs, unless the agreement says otherwise. [2, 5, 12]
  - Note: in-app payments open with `FAPI.UI.showPayment`. [13]
- [ ] F2. `Required` A payment callback URL is set in the game settings. [6]
- [ ] F3. `Required` Every payment is validated on the server; a payment succeeds only when the developer's server callback confirms it. [5, 12]
  - Note: an unanswered callback is retried 3 times 5 seconds apart, then the transaction is cancelled and refunded. [14]
- [ ] F4. `Required` The payment callback verifies the `sig` signature. [14]
- [ ] F5. `Required` The payment callback checks that `product_code` and `amount` match the product and its price. [14]
- [ ] F6. `Required` The payment callback answers with the content type `application/xml` or `application/json`. [14]
  - Note: the callback works only over HTTP GET.
- [ ] F7. `Required` On error, the payment callback response carries the error code in the `Invocation-error` HTTP header. [14]
- [ ] F8. `Required` With price-hash validation on, `productHash` is generated only on the server, and the app secret key never reaches the client. [12]
  - Note: price-hash validation is enabled on request to support.
- [ ] F9. `Required` Game currency is credited as soon as the payment completes, with no app refresh. [5]
  - Note: pass `callback=true` to `FAPI.UI.showPayment` to keep the app from reloading; the result then arrives in `API_callback`. [12]
- [ ] F10. `Required` Every paid service shows its price. [5]
- [ ] F11. `Required` A purchase happens only when the player presses a "Buy" button. [5]
  - Note: the button may show the price in OKs, such as "49 OK", in place of the word Buy.
- [ ] F12. `Required` An OK logo next to a virtual item price uses the supplied `.psd` files (150, 60, 30, or 18 px), and the OK coin image is not hotlinked. [4]
- [ ] F13. `Required` Test payments are made by an account with the developer role "Payment tester". [15]
  - Note: test payment and ad modes work on desktop, mobile web, iOS, and Android, and the switch is global for the user across all platforms.
- [ ] F14. `Required` A subscription trial lasts at least 1 day. [16]
- [ ] F15. `Required` A subscription period lasts at least 1 week. [16]
- [ ] F16. `Recommended` Each subscription has a trial period. [16]
- [ ] F17. `Required` A subscription icon is 256x256. [16]
- [ ] F18. `Required` A subscription name is 1 to 3 words that reflect it, and its description is 1 or 2 sentences saying what the user buys. [16]
- [ ] F19. `Required` Subscription callbacks are validated and answered with HTTP 200 in XML. [16]
  - Note: trial callbacks arrive with `amount=0` and no `transaction_id`.
  - Note: `subscriptionEndDate` in `extra_attributes` has the format DD-MM-YYYY hh:mm:ss, Moscow time.
- [ ] F20. `Required` Each subscription payment grants the subscription bonuses or services. [16]
  - Note: the subscription window opens with `ui.showPaymentSubscription`.

### G. Saves and accounts

- [ ] G1. `Required` The game needs no extra registration or authorization after launch. [5]
  - Note: the game iframe URL carries the user's `logged_user_id`, name, avatar, and gender. [7]
- [ ] G2. `Required` The game never asks for usernames and passwords of any site, phone numbers, or email addresses. [2]
- [ ] G3. `Required` Data received through API calls is used only inside the game that made the calls. [2]
- [ ] G4. `Required` The game transmits no personal or technical user information without explicit user consent and contains no malware. [3]
- [ ] G5. `Required` A game placed on m.ok.ru supports sign-in through ok.ru accounts on any other platforms. [3]

### H. Screen and interface

- [ ] H1. `Required` The game fits completely in the iframe and on the device screen. [5]
- [ ] H2. `Required` The game supports both phones and tablets. [5]
- [ ] H3. `Recommended` The game is checked on iPhone X and other notched, frameless devices. [5]
- [ ] H4. `Required` In the wrong orientation, the game shows a clear placeholder. [5]
  - Note: a landscape-by-default launch in the OK Android app is available on request to OK API support.
- [ ] H5. `Required` Every popup has a close cross, a close button, or both. [5]
- [ ] H6. `Required` The game has a tutorial; only a simple, easy-to-use game goes without one. [5]

### I. Localization

- [ ] I1. `Required` The default language of the game is Russian. [13]
- [ ] I2. `Required` The whole game interface is fully translated into Russian. [2, 5]
- [ ] I3. `Required` Text has no spelling or punctuation errors. [5]
- [ ] I4. `Required` Text fits completely in buttons, windows, and other elements. [5]

### J. Social features

- [ ] J1. `Required` The game contains OK widgets. [2]
  - Note: the Russian rules apply this to mobile apps only. [17]
- [ ] J2. `Required` The game has its own OK group with information about the game; the group is set in the app settings and is not empty. [5, 13]
  - Note: the application requirements ask for a moderated OK group set in the app settings, a user support service, or both. [1]
- [ ] J3. `Required` Before every action on the user's behalf, such as setting a status, the game asks the user's permission. [1]
- [ ] J4. `Required` Most functionality stays open to users who do not invite friends or post to the feed. [2]
- [ ] J5. `Required` All graphic materials in the game are loaded through OK API calls, not from the user's computer. [17]
  - Note: the English rules limit this to images the user shares. [2]
- [ ] J6. `Required` Photos the game adds go to a separate album. [5]
- [ ] J7. `Required` The game sends no text messages. [2]
- [ ] J8. `Required` A game notification to users contains 5 special characters or emoji or fewer. [5]
- [ ] J9. `Recommended` Players get a reward for sending game invitations. [5]

### K. Content

- [ ] K1. `Required` The game complies with Russian law and every clause of the OK platform rules. [2, 13]
  - Note: a game that fails a clause is denied a catalog place, or removed if already added. [2]
- [ ] K2. `Recommended` The game is a casual game. [13]
- [ ] K3. `Required` No mention or depiction of alcohol, tobacco, smoking, medications, drugs, or other prohibited substances. [2]
- [ ] K4. `Required` No pornographic or erotic content. [2]
- [ ] K5. `Required` No realistic depiction of violence and no encouragement of violence. [2]
- [ ] K6. `Required` No violence against minors in any form. [2]
- [ ] K7. `Required` No obscene language. [2]
- [ ] K8. `Required` No promotion of any religious or political ideology. [2]
- [ ] K9. `Required` No unlicensed content in any form. [2]
- [ ] K10. `Required` No design, graphics, or sounds copied from other apps without copyright permission, including exact copies of open-license apps. [2]
- [ ] K11. `Required` The game does not recreate the functions or mechanics of other OK apps without new ideas. [2]
- [ ] K12. `Required` The game does not prompt users to download third-party apps or files. [2]
  - Note: certified modules the game needs to run, such as Unity, are exempt.
- [ ] K13. `Required` The game is not built for exchanging gifts, postcards, or virtual items between OK users. [2]
- [ ] K14. `Required` The game is not a video chat, a messenger, or an online radio. [2]
- [ ] K15. `Required` Lotteries and prize giveaways have Business Department approval. [2]
- [ ] K16. `Required` A dating, gambling, or crime-themed game has age restrictions, no instant payments, no balance access, and an advance content notice. [2]
- [ ] K17. `Required` After approval, the game's function does not change excessively, and the game is not replaced by a different app. [2]

### L. Links and branding

- [ ] L1. `Required` The game has no links or redirects to pages outside OK sites, including counters and third-party app stores. [2, 5]
  - Note: exceptions are apps approved by the Business Department, video player links, and open-API map links. [2]
  - Note: clause 2.18 of the Russian rules limits the ban on links to external resources, counters included, to mobile apps. [17]
- [ ] L2. `Required` The OK audience is never moved to other platforms or to game versions outside OK, including through OAuth login. [2]
- [ ] L3. `Required` The game's support group is not used to move the audience off OK. [2]
- [ ] L4. `Required` No design elements, logos, or mentions of social networks other than OK. [2]
- [ ] L5. `Required` The game does not associate itself with OK trademarks without written permission. [2]

### M. Store page

- [ ] M1. `Required` Icons and images are provided in the sizes 512x512 and 1280x720. [5]
- [ ] M2. `Required` Game icons are JPEG or PNG. [1]
- [ ] M3. `Required` Icons are not animated. [2]
- [ ] M4. `Required` Game icons are not on a white background. [1]
- [ ] M5. `Required` The logo has no white or transparent background. [2]
- [ ] M6. `Required` The logo includes the game name or its key part. [2]
- [ ] M7. `Required` Game icons have no shadows, rounded corners, or outlines. [1]
- [ ] M8. `Required` Game icons carry no "New", "Exclusive", or similar badges. [1]
- [ ] M9. `Required` The icon is original, with no characters or graphics from popular games, films, or cartoons. [1]
- [ ] M10. `Required` The icon does not look like the icon of an already launched app. [1]
  - Note: the site administration judges the similarity.
- [ ] M11. `Required` A copyright-protected icon has documentary proof of authorization. [2]
- [ ] M12. `Required` When the icon changes, the icon link in the app settings changes too, for example with a new GET parameter. [1]
- [ ] M13. `Required` The main game name is in Russian; it may contain one or several foreign words. [2]
- [ ] M14. `Required` The game name is original and not borrowed from other games on the platform, except for a sequel by the same developer. [5]
- [ ] M15. `Required` The description accurately reflects the game's functions and does not mislead. [2]
- [ ] M16. `Required` Minimal game and developer data is supplied for the About the developer section of the site. [1]
- [ ] M17. `Required` Where applicable, the game shows the age-rating information product mark that Russian child protection law requires. [3]

### N. Submission and review

- [ ] N1. `Required` A new game is published through the VK Mini Apps platform tools. [1]
- [ ] N2. `Required` The developer is registered in the Payout Cabinet as self-employed, a legal entity, or a sole proprietor and has accepted the VK LLC offer. [13]
- [ ] N3. `Required` The game has monetization: ads, in-game purchases, or both. [2, 13]
  - Note: previously approved promo apps are exempt. [2]
  - Note: a hypercasual game needs no in-app payments; ads are enough to launch. [7]
- [ ] N4. `Required` The submitted game is a complete, working, tested version with no bugs, not a beta and not still in testing. [1, 2, 13]
  - Note: a game missing any item of the minimum list is returned for rework. [13]
- [ ] N5. `Required` The developer provides the game's hosting and technical support, and user support on their own site, in the OK group, or both. [18]
- [ ] N6. `Required` The app settings contain a link to user support. [5]
- [ ] N7. `Required` The game shows the legally required information: who placed it, location, contacts, claim procedure, and terms of use. [3]
- [ ] N8. `Required` Disabling the game takes written notice 30 working days before the date. [17]
  - Note: the English rules state 30 days. [2]
  - Note: the FAQ says the game is disabled 30 working days after the request is attached in JIRA. [4]
- [ ] N9. `Required` Before the game is disabled, users are warned in time to spend their in-game resources. [2]

### Good to know

- New OK games can no longer be created in the OK interface; they are created through VK Mini Apps, and games already published on OK keep working. [13]
- The OK featuring section is marked outdated and points to the VK Mini Apps documentation. [19]
- Until moderation and official launch the game is hidden from users, except for testers the developer invites from OK friends. [18]
- After moderation, a Soft Launch test runs for three weeks before the decision on the catalog launch. [18]
- In the legacy launch process, scheduled game launches happen between 12:00 and 18:00 Moscow time. [4]
- The site administration may refuse a game for reasons beyond the listed requirements. [1]
- Developers who are not residents of Russia request placement by email to the OK agreements address. [20]
- All settlement and payout information is in the Payout Cabinet, and earnings are withdrawn only through it at cashout.vk.com. [3, 13]
- Ad impressions made before the contract is concluded are not counted or paid; ad rewards depend on monthly impressions, with Android counted apart from other platforms. [10]
- Ad offer rates for Russian companies, sole proprietors, and self-employed Russian citizens, per 1000 impressions from 1 Oct 2025, excl. VAT, changeable by VK: 50 RUB rewarded, 41 RUB interstitial, 17 RUB sticky banner. [21]
- The banner ads page, as of its publication, gives 30 RUB incl. VAT per 1000 banner impressions on Android and 20 RUB on other platforms. [11]
- For Russian companies, sole proprietors, and self-employed Russian citizens, the user attraction offer pays 41.66 kopecks excl. VAT per OK that users spend in the game on ok.ru; VK may change it. [3]
- For developers resident in Belarus, a payout needs at least 500 RUB of services in the reporting period. [22]
- Placing a game on OK grants VK LLC a free, simple, non-exclusive license to use it, including in promotion. [17]
- Banner statistics cover Android, mobile web, and desktop web, and sticky banners may show during active gameplay; the hypercasual quick launch page says banners are available only on Android. [7, 11]
- Successful projects get free featuring. [13]
- The FAQ says featured web games are the 10 with the highest RET14 x LTV14, refreshed weekly on Mondays, and games with fewer than 500 installs per week are not featured. [4]
- The FAQ says game tops are ranked by LTV7 x RET7 x TS7 for each demographic group. [4]
- Subscriptions are registered by sending their parameters to OK API support by email. [16]

### Not documented

- Contents of the OK.ru web launch checklist, which is not publicly viewable.
- Unity-specific integration guidance.
- Rules for game saves or a save API.
- Payment revenue terms for developers who are not Russian companies, sole proprietors, or self-employed Russian citizens.
- Maximum build size for desktop web.
- Moderation review time.

### Sources

1. [Application requirements](https://apiok.ru/apps/launch/requirements) (in Russian)
2. [OK app placement rules (English PDF)](https://apiok.ru/res/files/apps/OK_platform_rules_EN.pdf)
3. [User attraction services offer, 12 Dec 2025 edition](https://apiok.ru/apps/launch/documents/contract/offer_new/) (in Russian)
4. [Game platform FAQ](https://apiok.ru/apps/questions/) (in Russian)
5. [M.OK.RU Mobile HTML game launch checklist (Google Sheet)](https://docs.google.com/spreadsheets/d/1iWu7Wm8uaypwYF9F-3qsD8SKtHb2_1Rhw0WD7TF4nlE/edit) (in Russian)
6. [Mobile HTML5 games (Instant Games)](https://apiok.ru/apps/game_setup/instant_games) (in Russian)
7. [Quick launch for hypercasual games](https://apiok.ru/apps/game_setup/hypercasual_app_launch) (in Russian)
8. [Rules for ads in games on the OK games platform](https://apiok.ru/apps/game_setup/inapp_ads_rules) (in Russian)
9. [Interstitial ads](https://apiok.ru/apps/features/interstitial_ads) (in Russian)
10. [Rewarded ads](https://apiok.ru/apps/features/ads) (in Russian)
11. [Banner ads](https://apiok.ru/apps/features/banner_ads) (in Russian)
12. [FAPI.UI.showPayment SDK method](https://apiok.ru/dev/sdk/js/ui.showPayment/) (in Russian)
13. [Platform essentials](https://apiok.ru/apps/platform_how_to) (in Russian)
14. [callbacks.payment server callback](https://apiok.ru/dev/methods/rest/callbacks/callbacks.payment) (in Russian)
15. [Test payment and ad modes](https://apiok.ru/apps/game_setup/test_ads_payments_mode) (in Russian)
16. [Game subscriptions](https://apiok.ru/apps/features/subscriptions) (in Russian)
17. [OK app placement rules (Russian PDF, revision 2026-01-29)](https://apiok.ru/res/files/apps/%D0%9F%D1%80%D0%B0%D0%B2%D0%B8%D0%BB%D0%B0%20%D0%BF%D0%BB%D0%B0%D1%82%D1%84%D0%BE%D1%80%D0%BC%D1%8B%20%D0%9E%D0%B4%D0%BD%D0%BE%D0%BA%D0%BB%D0%B0%D1%81%D1%81%D0%BD%D0%B8%D0%BA%D0%B8.pdf) (in Russian)
18. [Launch on the platform](https://apiok.ru/apps/launch/) (in Russian)
19. [Featuring overview (marked outdated)](https://apiok.ru/apps/promo/) (in Russian)
20. [Contract](https://apiok.ru/apps/launch/documents/contract/) (in Russian)
21. [Ad placement services offer, 12 Dec 2025 edition](https://apiok.ru/apps/launch/documents/contract/adv/offer_new/) (in Russian)
22. [Rules for rendering services, 1 Oct 2025 edition](https://apiok.ru/apps/launch/documents/contract/rules/) (in Russian)
