### Yandex Games Checklist

Requirements of Yandex Games for a Unity WebGL game, including the rules that hold only on TV, mobile or desktop, or only for games with purchases, leaderboards or long real-time levels. Use it together with the common checklist.

Checked on 2026-12-19.

### A. Build

- [ ] A1. `Required` All game files total 100 MB or less uncompressed. [1]
- [ ] A2. `Required` The ZIP archive has `index.html` at its root, holds every platform and language version, and no file or folder name contains spaces or Russian characters. [1, 2]
- [ ] A3. `Required` The code has no absolute URLs to the Yandex S3 servers (`games.s3.yandex.net`). [1, 3]
  - Note: a game hosted on its own domain is exempt. [3]
- [ ] A4. `Required` The game works regardless of the URL it is opened at. [1]
- [ ] A5. `Required` Almost all game data is in the archive or iframe, not loaded from an external host. [2]
- [ ] A6. `Required` External hosts use only `https` and `wss`, and allowed host entries contain no paths, ports or IP addresses. [2]
- [ ] A7. `Required` If the game connects to external hosts, connection errors are shown to the player with a fix such as retry or reload. [2]
- [ ] A8. `Required` Hosting the game through an iframe instead of the archive is approved first through the support chat. [2]
- [ ] A9. `Required` A game on its own domain with CSP starts on every yandex.tld domain the platform lists. [4]
- [ ] A10. `Recommended` A game on its own domain with CSP also allows the wildcard `*.yandex.{tld}` for every listed domain. [4]

### B. Loading and performance

- [ ] B1. `Required` The game loads without a screen click or a page refresh. [5]
- [ ] B2. `Required` The game does not use so many resources that Unity shows "An error occurred running the Unity content on this page". [5]

### C. Browser behavior

- [ ] C1. `Required` The game meets the requirements for every device type selected in the draft. [1, 6]
  - Note: Supported platforms also filter the catalog, so a game marked for iOS only is not shown on Android or desktop. [7]
- [ ] C2. `Required` The game launches in Yandex Browser, Chrome, Firefox, Opera, Safari and the Yandex mobile app, per the environment selected in the draft. [1]
- [ ] C3. `Required` Where mobile is selected in the draft, the game launches on Android 5.0 or later and iOS 9.0 or later. [1]
- [ ] C4. `Required` Where desktop is selected in the draft, the game launches on Windows Vista, 7, 8, 10 and Mac OS X 10.6 or later. [1]
- [ ] C5. `Required` Where TV is selected in the draft, the game launches on Android TV. [1]
- [ ] C6. `Required` No technical errors, freezes or crashes occur during play or on rotation, long press, gestures, minimizing, ads or browser history navigation. [1]
- [ ] C7. `Required` No browser notification about unsaved progress appears; it counts as an error. [5]
- [ ] C8. `Required` On mobile, no WebGL notification appears when the player opens the game. [1]
- [ ] C9. `Recommended` No errors appear in the DevTools console. [1]

### D. SDK integration

- [ ] D1. `Required` The Yandex Games SDK is connected to the game; moderation does not approve a game without it. [1, 8]
- [ ] D2. `Required` The SDK is initialized exactly as the Connection and usage page describes, with the current SDK loader. [1, 9]
- [ ] D3. `Required` For an archive upload, the SDK script is connected by a relative path (the recommended option); for own-domain integration, by an absolute path. [10]
- [ ] D4. `Required` The `/sdk.js` script is connected before `YaGames.init()` runs. [10]
- [ ] D5. `Required` No SDK method, such as an ad call, runs before the SDK is initialized. [10]

### E. Game events

- [ ] E1. `Required` `LoadingAPI.ready()` (Game Ready) is called when the player can start playing: all resources are loaded, all elements are interactive and no loading screen remains. [1, 11]
- [ ] E2. `Required` Game Ready turns green within 90 seconds of launch. [9]
  - Note: red after 90 seconds means Game Ready is not integrated. [9]
- [ ] E3. `Required` Game Ready follows actual readiness, not a timer. [9]
  - Note: moderation checks it with the loading screen dismissed manually. [9]
- [ ] E4. `Required` If gameplay markup is used, `GameplayAPI.start()` is called when gameplay starts or resumes: level start, menu close, unpause, after ads, return to the tab. [1, 9, 11]
- [ ] E5. `Required` If gameplay markup is used, `GameplayAPI.stop()` is called when gameplay ends or pauses: level end or loss, menu open, pause, fullscreen or rewarded ads, tab switch. [1, 9, 11]

### F. Ads

- [ ] F1. `Required` Monetization is enabled: the game has ads or in-app purchases. [1]
  - Note: the Unity plugin page calls ad monetization integration mandatory. [12]
  - Note: to skip SDK ad calls or monetization, the draft's Developer's comment states this before moderation. [8, 13]
  - Note: the platform's initial loading ad does not count as the game's ad monetization. [13]
- [ ] F2. `Required` Ads are called only through the Yandex Games SDK; the game has no third-party ads, static ad images or ad text. [1, 12]
  - Note: under the Publishing License Agreement, third-party ads or promo codes need the publisher's written permission. [14]
- [ ] F3. `Required` Built-in ad units are not changed and are not imitated with custom full-screen units or rewarded videos with own buttons. [1]
- [ ] F4. `Required` The only additional ad units are sticky banners, and the game has no custom RTB banners. [1]
- [ ] F5. `Required` All ad units match the game's orientation. [1]
- [ ] F6. `Required` Ads show only during logical pauses and never during active gameplay, where players may click them by accident. [1, 15]
- [ ] F7. `Required` Game sound and gameplay are paused during interstitial and rewarded ads. [1]
- [ ] F8. `Required` Ads after the game starts are shown only after Game Ready. [16]
- [ ] F9. `Required` An ad triggered by a player action starts within 2 seconds of that action. [16]
  - Note: only an obvious delay over 2 seconds is a violation. [16]
- [ ] F10. `Required` In conditional turn-based games (quizzes, puzzles, merge), an ad shows right after the player's action, with no notice. [16]
- [ ] F11. `Required` In real-time games with levels under 5 minutes, no ad shows inside a level, only after non-gameplay actions. [16]
- [ ] F12. `Required` In real-time games with levels over 5 minutes, an ad inside a level shows with the game paused and after a timer notice. [16]
- [ ] F13. `Required` In real-time games with levels over 5 minutes, one notice lasting 2 seconds precedes each mid-level ad and is noticeable and easy to read. [16]
- [ ] F14. `Required` The game stays paused during both the ad notice and the ad; animations may continue while the player cannot interact. [16]
- [ ] F15. `Required` An ad in a modal window opened by a player action follows the outside-gameplay rules from the moment the window opens. [16]
- [ ] F16. `Required` An ad in a non-modal window follows the in-gameplay rules of the game type, such as a timer notice in long real-time levels. [16]
- [ ] F17. `Required` A rewarded ad is watched voluntarily, for example after a special button, and grants an in-game reward. [1]
- [ ] F18. `Required` The rewarded-ad button or its text says an ad will play and names the specific reward. [1, 12]
- [ ] F19. `Required` The reward is an extra bonus and does not decide whether the player can continue. [1]
- [ ] F20. `Recommended` Rewarded video is shown with `ysdk.adv.showRewardedVideo()`, and the reward is granted in the `onRewarded` callback. [15]

### G. Purchases (If used)

- [ ] G1. `Required` Before moderation, purchases are enabled for the account: a ULM contract, or a YAN offer plus an email request. [17]
- [ ] G2. `Required` All payments go through the Yandex Games SDK; the game has no other microtransactions or external purchases. [1]
- [ ] G3. `Required` On TV, the game has no in-app purchases. [1, 3]
- [ ] G4. `Required` The game checks unprocessed purchases with `payments.getPurchases()`, for example at every launch, and consumes them with `payments.consumePurchase()`. [1, 17]
  - Note: without it, purchases may be disabled or the game unpublished. [17]
  - Note: testing purchases before consumption is set up can leave unprocessed payments that block moderation. [18]
- [ ] G5. `Required` Player data is updated before `payments.consumePurchase()` is called, because the call deletes the purchase permanently. [17]
- [ ] G6. `Required` Progress and purchases of one account are saved on the server and available on other devices and browsers. [1, 18, 19]
  - Unity: configure data saving for purchases; the Player Stats module is recommended. [20]
- [ ] G7. `Required` The portal currency name and icon come from the SDK: `payments.getCatalog()`, the `IProduct` price and currency code, and `getPriceCurrencyImage()`. [1, 18]
- [ ] G8. `Required` Every purchase shows its cost as a figure plus the portal currency name. [1]
- [ ] G9. `Required` A purchase's image, name, contents and characteristics match what the player gets. [1]
- [ ] G10. `Required` Active console purchases are in the game, and empty or inactive ones are not; a deleted purchase has its code removed too. [1, 21]
- [ ] G11. `Required` After editing purchases in the console, they still match the game code; a code update goes through moderation again. [21]
- [ ] G12. `Required` The game has 500 purchases or fewer, and each purchase description is 200 characters or less. [21]
- [ ] G13. `Required` The default purchase icon is 256 x 256 px. [21]
- [ ] G14. `Required` After an ad-removal purchase, the game shows no ads. [16, 18]
  - Note: unless the purchase description says otherwise, the platform's start ad and rewarded videos may remain. [18]
- [ ] G15. `Recommended` The game offers login before or during a purchase; players can also buy without it. [17]

### H. Saves and accounts

- [ ] H1. `Required` The game launches and is playable without registration or third-party logins; login is only via Yandex ID requested through the SDK. [1, 22]
- [ ] H2. `Required` Authorization opens only from a dedicated in-game button whose prompt states its benefits, never from unrelated buttons such as Leaderboard or Rate the Game. [1, 23]
- [ ] H3. `Required` The player can decline authorization and keep playing, and a logged-in player is not offered it. [23]
- [ ] H4. `Required` Progress is saved for guests who play without logging in, as well as for logged-in players. [1, 19]
- [ ] H5. `Required` A game with story or level progression, records, or endless play saves progress. [24]
- [ ] H6. `Required` In a game with progress, progress saves right after each player action or with a save button, and survives a page refresh and a mobile orientation change. [1, 19]
  - Note: any other save method is described in the draft's developer note. [19]
- [ ] H7. `Required` The player's scores are not saved only on the leaderboard. [19]
- [ ] H8. `Required` Progress is kept after the player opens an ad and comes back. [1, 3]
- [ ] H9. `Required` Browser storage (localStorage, IndexedDB) holds progress only in simple games without in-app purchases. [19]
- [ ] H10. `Required` `player.setData()` stores 200 KB or less per player, and `player.setStats()` 10 KB or less of numeric data. [25]
- [ ] H11. `Required` Calls stay within limits: `setData()` and `getData()` 100 per 5 minutes, stats methods 60 per minute, `ysdk.getPlayer()` 20 per 5 minutes. [25]
- [ ] H12. `Recommended` On own-domain integration, the game uses `safeStorage` instead of localStorage to avoid progress loss on iOS. [25]
  - Note: for archive uploads, an SDK wrapper makes localStorage reliable automatically. [25]
- [ ] H13. `Recommended` A game that syncs often or keeps progress on its own server handles the account selection dialog events and fetches player data again. [26]
  - Note: when a guest logs in, the platform asks whether to keep the guest or the account progress. [26]

### I. Controls

- [ ] I1. `Required` The controls are fully described in the game or in the draft's How to play field. [1]
- [ ] I2. `Required` The game is playable with one hand and the main screen needs no scrolling or swiping; only strategy, RPG and other large-field games may move the playing area. [1]
- [ ] I3. `Required` On mobile, the game is fully gesture-controlled; the accelerometer may be added. [1]
- [ ] I4. `Required` On mobile, tapping a data input field, such as a nickname, opens the keyboard automatically. [1]
- [ ] I5. `Required` On mobile, a long tap does not select an area or open the context menu. [1]
- [ ] I6. `Required` On desktop, the game is controlled by keyboard or mouse by default, independent of the keyboard layout. [1]
- [ ] I7. `Required` On desktop, the game uses no keyboard shortcuts reserved by the OS or other applications. [1]
- [ ] I8. `Required` On desktop, interacting with the game field does not highlight it or open the context menu. [1]
- [ ] I9. `Required` On TV, the remote's arrow keys control the game and are enough to play all of it. [1, 27]
  - Note: engines with gamepad support receive the remote as a gamepad. [27]
- [ ] I10. `Required` On TV, the remote buttons work in the start menu and in the in-game menu opened with Back. [27]
- [ ] I11. `Required` On TV, the game handles the remote's Back and OK; Back shows an exit confirmation in the start menu, and during play one press pauses and opens the game menu, a double press the exit confirmation. [1, 27]
- [ ] I12. `Required` On TV, after the player confirms exit, the game sends `ysdk.EVENTS.EXIT`. [26]
- [ ] I13. `Recommended` On TV, actions that need several keys at once happen automatically, because the remote sends one event at a time. [27]

### J. Screen and interface

- [ ] J1. `Required` On mobile, the game is in full-screen mode during launch or gameplay. [1]
- [ ] J2. `Required` On desktop, the active area fills the available space vertically or horizontally, not counting sticky banners. [1]
- [ ] J3. `Required` On desktop, the long side of the active area is at most 2 times the short side. [1]
- [ ] J4. `Required` On TV, the game fills the entire screen and full-screen mode is available. [1]
- [ ] J5. `Required` The game displays correctly when the browser window is narrowed by 20% along each axis from a 16:9 area. [28]
- [ ] J6. `Required` Buttons, texts, key game elements and ad notices are not cut off, overlapped or pushed off screen, including during resize and rotation. [1, 28]
  - Note: minor cropping or overlap that keeps elements readable and usable is accepted. [28]
  - Note: moderation also checks that showing or hiding sticky banners crops or overlaps nothing. [28]
- [ ] J7. `Required` The browser page does not scroll or swipe-to-refresh; scrolling inside the game is allowed. [1]
  - Note: a desktop scrollbar outside 80% to 125% browser zoom is not a violation. [28]
- [ ] J8. `Required` Interactive elements fit the screen size and are easy to use. [1]
- [ ] J9. `Required` The game shows no technical text, developer info or non-game technical buttons. [5]
- [ ] J10. `Recommended` On mobile, a screen orientation lock, if wanted, is set in the Developer Console. [28]
  - Note: players in the unsupported orientation then see an SDK screen asking them to rotate the device. [7]
- [ ] J11. `Recommended` The game has no buttons that are useless on the declared platforms, such as an exit button in the main menu. [1]
- [ ] J12. `Recommended` A game with complex mechanics starts with a tutorial. [1]

### K. Localization

- [ ] K1. `Required` The game detects the language at launch from the SDK's `environment.i18n.lang`, even if it has one language or no text. [1, 7, 29]
  - Note: a manual language setting is also allowed. [7]
  - Note: no auto-detection after a refresh is accepted when the game saved the chosen language in cache. [29]
- [ ] K2. `Required` The game is translated into at least one language selected in the draft. [22]
- [ ] K3. `Required` Every language declared in the draft switches fully, or the game is rejected for missing translation. [7, 29]
- [ ] K4. `Required` Buttons, gameplay texts and ad notices are translated into the selected language. [1, 30]
  - Note: background texts, logos and engine names that players do not interact with need no translation. [30]
- [ ] K5. `Required` Texts always match the selected language; two languages never show at once. [30]
- [ ] K6. `Required` Text follows the grammar and punctuation of the selected language. [1]
- [ ] K7. `Required` The current language name is written in that language, and the other languages in the selection window are named without translation, for example "English". [30]
- [ ] K8. `Recommended` A manual language picker uses a universal icon (gear, globe) and shows languages by flag or by their own names. [1]
- [ ] K9. `Recommended` The game is translated into English and Russian. [7]
  - Note: the languages page recommends Russian, Turkish, Chinese, Korean, Hindi, Vietnamese and English as a minimum set. [4]

### L. Audio and pause

- [ ] L1. `Required` Sound stops when the game loses focus: browser minimize, tab switch, the tab selection menu, and fullscreen ads. [1, 3, 31]
  - Note: a stop within 2 seconds is accepted. [31]
- [ ] L2. `Required` On `game_api_pause`, the game mutes and pauses gameplay; on `game_api_resume`, it resumes both. [1, 31]
  - Note: these events also fire on browser tab switches. [26]
- [ ] L3. `Required` The fullscreen ad the platform shows at every launch is handled through `game_api_pause` and `game_api_resume`. [26]
- [ ] L4. `Required` On mobile and desktop, no system media player triggered by the game appears in any browser. [1]
- [ ] L5. `Recommended` The game plays sound through the Web Audio API instead of `<audio>` or `<video>` elements, so no system player appears. [32]
- [ ] L6. `Recommended` The player can turn the sound off. [1]
- [ ] L7. `Recommended` The player can pause gameplay. [1]

### M. Social features (If used)

- [ ] M1. `Required` A leaderboard with the matching technical name exists in the console; otherwise requests return 404. [33]
- [ ] M2. `Required` `setScore()` and `getPlayerEntry()` are called only for authorized players, checked with `ysdk.isAvailableMethod()`. [33]
- [ ] M3. `Required` `leaderboards.setScore()` is called at most once per second. [33]
- [ ] M4. `Required` `leaderboards.getEntries()` stays within 20 requests and `leaderboards.getPlayerEntry()` within 60 requests per 5 minutes. [33]
- [ ] M5. `Required` A game rating is requested at most once per session, after `ysdk.feedback.canReview()`. [34]
- [ ] M6. `Recommended` A custom leaderboard in the game code keeps scores for unauthorized players too. [33]

### N. Content

- [ ] N1. `Required` The game looks finished: texts, graphics, controls and mechanics are implemented, and it shows no development markers such as "demo" in the title or "trial version". [1, 35]
- [ ] N2. `Required` No screen is a dead end without a way back to the menu or a restart. [35]
- [ ] N3. `Required` A beta has 10 minutes or more of gameplay content and no significant shortcomings. [35]
- [ ] N4. `Required` The main content takes more than 10 minutes to play through, or the player has a reason to replay. [1, 36]
- [ ] N5. `Required` A quiz has at least 100 questions with no duplicates. [36]
- [ ] N6. `Required` The game has at least one game mechanic: competition, progress through actions, a goal, or completion. [1, 37]
- [ ] N7. `Required` Difficulty increases gradually, and the story or setting is clear. [1]
- [ ] N8. `Required` The draft sets one of the five age categories, and the content matches it. [1, 38]
- [ ] N9. `Required` The game matches the genre listed in the draft. [1]
- [ ] N10. `Required` The game rating stays above 30; a rating of 30 or less, or none, for 3 weeks gets the game unpublished. [1]
  - Note: the roughly 2-week rating build-up after publication is not counted. [1]
- [ ] N11. `Required` The game has no interactive AI; materials generated with AI in advance are allowed. [1]
- [ ] N12. `Required` The game does not copy another catalog game or duplicate one of your own; a sequel has a fully reworked setting or mechanics. [1]
- [ ] N13. `Required` An update keeps the game's core concept and is never an entirely different game. [1]
- [ ] N14. `Required` The creator holds the copyright to all materials. [1]
- [ ] N15. `Required` The game offers no way to win, buy or receive anything of real-world value: money, physical prizes, goods, promo codes and the like. [1]
  - Note: promo codes that give only in-game value with a clear effect are allowed. [8]
- [ ] N16. `Required` Under the Publishing License Agreement, contests or promotions with real money or non-game prizes have the publisher's prior approval. [14]
- [ ] N17. `Required` The game does not imitate the functions or warnings of the operating system or other applications. [14]
- [ ] N18. `Required` Content is safe, ethical and suitable for all ages. [1]
  - Note: the erotica page allows erotic content inside the game, not in promo, with an age restriction label and no pornography. [39]
- [ ] N19. `Required` No pornography or erotica, sex-organ imagery, or material offending people by sex, nationality or religion; no undressing mechanics or calls for nudity the genre does not justify. [1, 39]
- [ ] N20. `Required` No realistic violence or cruelty toward animals, children or elderly people; gore against them is banned even at 18+. [1, 38]
- [ ] N21. `Required` No images or mentions of politics, political figures, conflicts or wars. [1]
- [ ] N22. `Required` No images or mentions of religion, religious figures or religious symbols. [1]
- [ ] N23. `Required` No predictions about the player's life or health, including disease or death. [1]
- [ ] N24. `Required` No black magic materials, and no in-app purchases in fortune-telling games. [1, 3]
- [ ] N25. `Required` No text in the game, descriptions, promotions or purchases contains profanity in any language. [1]
- [ ] N26. `Required` Under the Publishing License Agreement, the game shows support contacts, users get email and phone support, and their questions are answered within 5 business days. [14]
- [ ] N27. `Recommended` The developer's Privacy Policy and License Agreement may be included as text inside the game. [1]

### O. Links and branding

- [ ] O1. `Required` The game has no links to external resources, no links inside logos or graphics, and never sends players to external sites automatically or by suggestion. [1]
- [ ] O2. `Required` Links lead only to your own catalog games, use `GamesAPI.getAllGames()` or `GamesAPI.getGameByID()`, are obvious, and do not interrupt gameplay. [1, 40]
- [ ] O3. `Required` Navigation to another game happens only outside active gameplay and does not close the current tab. [41]
- [ ] O4. `Required` On TV, the game has no links to your other games. [1, 3]
- [ ] O5. `Required` Embedded video does not lead to external resources, and YouTube is not integrated. [1]
- [ ] O6. `Required` The game's own loading screen has no third-party links, unauthorized logos or infringing elements. [9]
- [ ] O7. `Required` A linked community is dedicated to your games in the catalog, has Yandex Games in its name, and publishes no external links or unrelated material. [1]
- [ ] O8. `Recommended` A partner or creator brand is shown as graphics without a domain or URL. [1]

### P. Store page

- [ ] P1. `Required` The required draft fields are filled: Title, Description, How to play, Version, Categories, Icon, Cover, Archive, Supported platforms, Orientation. [1]
- [ ] P2. `Required` Draft texts and promo files meet the content, length, size, format and duration limits shown in the draft form. [1]
- [ ] P3. `Required` Description and promotion fields, including text and logos on media, are filled for each language. [2]
- [ ] P4. `Required` The game name is identical in the game and in all draft materials for each language, with no differences in articles, word order or added words. [1, 42]
- [ ] P5. `Required` The game name is unique in the catalog for every language selected in the draft. [1, 43]
- [ ] P6. `Required` The title is 50 characters or less, including punctuation and spaces. [7]
- [ ] P7. `Required` The title starts with a capital letter and is not in all caps. [3, 7]
- [ ] P8. `Required` The title has no misleading words such as "free", "top" or "best", and the title and materials reflect the actual mechanics. [1, 7]
- [ ] P9. `Required` A name change after publication comes with an updated cover and promo materials and goes through moderation again. [7]
- [ ] P10. `Required` The description is 100 to 1000 characters, the How to play text 100 to 1000, and the SEO description 50 to 160. [7]
- [ ] P11. `Required` The short description is 70 characters or less, does not use the words "free" or "in English", and does not repeat the game name. [7]
- [ ] P12. `Required` Draft texts are not padded with repeated symbols and are not duplicated across fields. [1]
- [ ] P13. `Required` At most 2 genre categories and 20 tags are set. [7]
- [ ] P14. `Required` Keywords are 100 characters or less, lowercase and comma-separated. [7]
- [ ] P15. `Required` Tags and keywords match the game's topic and content. [1]
- [ ] P16. `Required` The icon is a 512 x 512 px PNG and the cover an 800 x 470 px PNG. [7]
- [ ] P17. `Required` The icon and cover are not game screenshots and show no in-game UI such as a health bar or timer. [1, 44]
- [ ] P18. `Required` Screenshots are JPEG or 24-bit PNG, 1280 to 2560 px on the long side, at 16:9 for landscape and 9:16 for portrait. [7]
- [ ] P19. `Required` Each selected platform (Mobile, Desktop) has at least 2 screenshots; desktop ones are landscape, and mobile ones match the game's orientation. [7]
- [ ] P20. `Required` Screenshots show real gameplay over at least 70% of the image, unless they still demonstrate the core mechanics and graphics well. [1]
  - Note: an image with over 30% solid background, gradient or unrelated content breaks requirement 5.1.1.2. [45]
- [ ] P21. `Required` A horizontal 16:9 MP4 gameplay video is uploaded; a vertical 9:16 video is optional. [7]
- [ ] P22. `Required` Gameplay videos last up to 28 seconds, are at least 400 px high and are 100 MB or less. [7]
- [ ] P23. `Required` Non-promotional videos show real gameplay for at least 70% of their duration. [1]
- [ ] P24. `Required` Promo materials use only this game's elements and gameplay, and are not reused across games. [1]
- [ ] P25. `Required` Each media file reflects its object (icon, cover, ad clip, purchase) and is not a random image or video. [1]
- [ ] P26. `Required` Media is good quality, with no artifacts, monochrome frames or truncated text on icons or covers. [1]
- [ ] P27. `Required` Media has no borders, black or white edges, or rounded corners; a colored background is allowed. [1, 3]
  - Note: the full list of requirements allows a black background on the sides or top and bottom when it is part of the game, not a scaling fill. [1]
- [ ] P28. `Required` Media shows no system UI (status bar, battery) and no Yandex Games UI (badges, ratings). [44]
- [ ] P29. `Required` Promo materials do not focus on toilet themes, including Skibidi Toilets, or on blood, heavy injuries or graphic wounds. [46]
- [ ] P30. `Required` Promo materials do not focus on realistic scary or disgusting characters or settings, and show nothing causing extreme disgust or fear, even in the background. [46]
- [ ] P31. `Required` No two or more materials carry erotic hints, which can get the game rejected or removed. [39]
- [ ] P32. `Recommended` The game name is short and does not contain the word "game" unless it is integral. [1]
- [ ] P33. `Recommended` The developer's or publisher's email address is provided. [1]
- [ ] P34. `Recommended` An optional hero image is 1560 x 520 px. [7]
- [ ] P35. `Recommended` Up to 20 advertising videos are uploaded. [7]

### Q. Submission and review

- [ ] Q1. `Required` An agreement is signed under the ULM or in YAN before the game is submitted. [6, 47]
- [ ] Q2. `Required` Each draft is one game: no new game goes into a published draft, and the same game is not in several drafts. [2]
- [ ] Q3. `Required` At most 2 new-game requests are in moderation at a time, or 1 for an account without history. [6]
- [ ] Q4. `Required` Each game has only one moderation at a time: draft, creatives A/B test, or builds A/B test. [6]
- [ ] Q5. `Required` If the game uses cloud saves (`player.setData()`, `player.setStats()`), the draft option The game use cloud save is on. [1, 7]
- [ ] Q6. `Required` A game adapted for TV has TV selected among the supported platforms in the draft. [27]
- [ ] Q7. `Required` The developer's comment is 2048 characters or less. [7]
- [ ] Q8. `Required` For YAN monetization, the YAN account uses the same username as the Yandex Games account. [48]

### Good to know

- Moderation usually takes 3 to 5 working days for a full check of build and promo, and 1 to 2 for promo only, plus queue time. [1, 6]
- For new accounts and accounts without history, the queue can take up to several weeks. [6]
- Full moderation returns the game at the first failing stage, so the comment list may be incomplete. [6]
- An issue found in moderation stays valid even if the developer cannot reproduce it on their own device. [1]
- After the 1st rejection, resubmission waits 24 hours, and the wait doubles after each rejection, up to 384 hours (16 days). [6]
- A draft can be withdrawn within 2 hours of submission, and the moderation cooldown reset button works once every 28 days. [6]
- Moderation does not check the recommendations of section 6 of the requirements. [1]
- An approved game is published automatically unless Postpone publication is on. [6]
- Updates are submitted from a new draft and moderated; the previous version stays live until approval. [49]
- A game submitted more than 100 days ago gets a warning to recheck it against changed requirements and resubmit. [6]
- While an icon A/B test is active, a draft with a changed icon or cover cannot be submitted. [7]
- Yandex runs its own quality control and may refuse a game that does not meet its general standards. [1]
- Ads can be tested before moderation in the prod environment or in draft mode, both with real ads; the monetization FAQ says test ad units show until publication. [8, 16]
- The platform controls interstitial frequency and warns in the console about calls that come too often; rewarded videos have no frequency limit. [15, 16]
- By default, the sticky banner shows from launch for the whole session. [15]
- Ads are served only to online players; offline play gets no ads or counted impressions. [48]
- Test purchases are free and need the tester's Yandex ID login in the console test list. [21]
- Portal currency is one balance across all games, and its rate to the ruble changes. [21]
- Random loot boxes, paid ones included, are allowed and do not change the age rating. [8]
- Casino, poker and other gambling games are allowed only at 18+, with no withdrawal of real money or prizes. [38]
- Under the ULM, Yandex places the ads and pays the 3% fee, and in-app purchases are enabled without a support request; ads still need the SDK ad code. [47, 48]
- Payouts come at most once a month: when the threshold (150 US dollars for US dollar contracts) is reached, within 20 business days of the next month; otherwise income rolls over. [47]
- Errors in the Act are reported within 10 business days of its issue, or the amount counts as agreed. [47]
- For individuals, Yandex withholds personal income tax as tax agent; for self-employed YAN offers, 13% is withheld from purchase income. [21, 47]
- For developers who are not tax residents of Russia or Belarus, the Publishing License Agreement fee is 50% of monthly License Revenue excluding VAT, revisable in exceptional cases. [14]
- Under that agreement, the fee is paid within 20 business days after the reporting month, and amounts under 150 USD, 100 EUR or 500 AED may roll over. [14]
- YAN internal monetization works on yandex.ru, yandex.kz, yandex.uz and yandex.by and pays for visible impressions: 50% of the ad on screen for 2 seconds or more. [48]
- The license agreement can be signed and payouts received from age 18; if a parent or another person signs, the rights and obligations are theirs. [8]
- Multiplayer or other complex server setups can be connected through an iframe after a support request. [7]
- A Service Worker is not required. [2]
- The Unity plugin Plugin Your Games 2.0 is free, open-source and modular, and a Yandex video tutorial covers Unity build settings for size and web performance. [50, 51]
- AI descriptions translate only the game card; in-game texts are localized by the developer. [4]

### Not documented

- The per-country revenue share table, shown only in the signed-in Developer Console.
- The ad revenue share for YAN partners outside the unified licensing model.
- Frame rate and memory targets.

### Sources

1. [Full list of requirements](https://yandex.com/dev/games/doc/en/concepts/requirements)
2. [Upload a game](https://yandex.com/dev/games/doc/en/console/add-new-game.md)
3. [Game requirements overview](https://yandex.com/dev/games/doc/en/concepts/criteria)
4. [Languages and domains](https://yandex.com/dev/games/doc/en/concepts/languages-and-domains.md)
5. [Technical errors (requirement 1.14)](https://yandex.com/dev/games/doc/en/requirements/1/14)
6. [Moderation](https://yandex.com/dev/games/doc/en/concepts/moderation.md)
7. [Filling out the draft](https://yandex.com/dev/games/doc/en/console/add-new-game/draft.md)
8. [Monetization overview and FAQ](https://yandex.com/dev/games/doc/en/services/about-monetization.md)
9. [SDK methods (requirement 1.19)](https://yandex.com/dev/games/doc/en/requirements/1/19)
10. [SDK connection and usage](https://yandex.com/dev/games/doc/en/sdk/sdk-about.md)
11. [SDK game loading and gameplay markup](https://yandex.com/dev/games/doc/en/sdk/sdk-game-events.md)
12. [Unity plugin: advertising](https://yandex.com/dev/games/doc/en/sdk/unity/advertisement.md)
13. [Monetization (requirement 1.12)](https://yandex.com/dev/games/doc/en/requirements/1/12)
14. [Publishing License Agreement](https://yandex.com/legal/licensegames/en/)
15. [SDK advertising](https://yandex.com/dev/games/doc/en/sdk/sdk-adv.md)
16. [Ad placement (requirement 4.4)](https://yandex.com/dev/games/doc/en/requirements/4/4)
17. [SDK in-app purchases](https://yandex.com/dev/games/doc/en/sdk/sdk-purchases.md)
18. [In-app purchases (requirement 1.13)](https://yandex.com/dev/games/doc/en/requirements/1/13)
19. [Progress saving (requirement 1.9)](https://yandex.com/dev/games/doc/en/requirements/1/9)
20. [Unity plugin: in-app purchases](https://yandex.com/dev/games/doc/en/sdk/unity/inaps.md)
21. [Console: in-app purchases](https://yandex.com/dev/games/doc/en/console/purchases.md)
22. [Unity plugin: environment, authorization, localization](https://yandex.com/dev/games/doc/en/sdk/unity/env-auth-lang.md)
23. [Authorization (requirement 1.2)](https://yandex.com/dev/games/doc/en/requirements/1/2)
24. [Unity plugin: cloud saves](https://yandex.com/dev/games/doc/en/sdk/unity/progress-saving.md)
25. [Player data (Markdown page)](https://yandex.com/dev/games/doc/en/sdk/sdk-player.md)
26. [SDK events](https://yandex.com/dev/games/doc/en/sdk/sdk-events.md)
27. [TV adaptation (requirement 1.6.3)](https://yandex.com/dev/games/doc/en/requirements/1/6/3)
28. [Correct display (requirement 1.10)](https://yandex.com/dev/games/doc/en/requirements/1/10)
29. [Automatic language detection (requirement 2.14)](https://yandex.com/dev/games/doc/en/requirements/2/14.md)
30. [Text translations (requirement 8.2.3)](https://yandex.com/dev/games/doc/en/requirements/8/2/3)
31. [Sound outside the game (requirement 1.3)](https://yandex.com/dev/games/doc/en/requirements/1/3)
32. [System player (requirements 1.6.1.6 and 1.6.2.5)](https://yandex.com/dev/games/doc/en/requirements/1/6)
33. [SDK leaderboards](https://yandex.com/dev/games/doc/en/sdk/sdk-leaderboard.md)
34. [SDK game rating](https://yandex.com/dev/games/doc/en/sdk/sdk-review.md)
35. [Completed view (requirement 1.15)](https://yandex.com/dev/games/doc/en/requirements/1/15)
36. [Content duration (requirement 2.9)](https://yandex.com/dev/games/doc/en/requirements/2/9)
37. [Game mechanics (requirement 2.4)](https://yandex.com/dev/games/doc/en/requirements/2/4)
38. [Age rating (requirement 2.7)](https://yandex.com/dev/games/doc/en/requirements/2/7)
39. [Erotica and discrimination (requirement 8.3.5)](https://yandex.com/dev/games/doc/en/requirements/8/3/5)
40. [SDK links to other games](https://yandex.com/dev/games/doc/en/sdk/sdk-other-games.md)
41. [Links to other games (requirement 8.4.1)](https://yandex.com/dev/games/doc/en/requirements/8/4/1)
42. [Same name in all materials (requirement 5.1.3)](https://yandex.com/dev/games/doc/en/requirements/5/1/3)
43. [Game duplicates (requirement 3.6)](https://yandex.com/dev/games/doc/en/requirements/3/6)
44. [Interface elements in media (requirement 8.3.4)](https://yandex.com/dev/games/doc/en/requirements/8/3/4)
45. [Demonstrating gameplay, mechanics and graphics (requirement 5.1.1.2)](https://yandex.com/dev/games/doc/en/requirements/5/1/1/2)
46. [Unpleasant and shocking content (requirement 8.3.6)](https://yandex.com/dev/games/doc/en/requirements/8/3/6)
47. [Unified licensing model](https://yandex.com/dev/games/doc/en/payments.md)
48. [Console: advertising monetization](https://yandex.com/dev/games/doc/en/console/adv-monetization.md)
49. [Release updates](https://yandex.com/dev/games/doc/en/console/update-game.md)
50. [Unity plugin: getting started](https://yandex.com/dev/games/doc/en/sdk/unity/install.md)
51. [Unity: Optimization and configuration](https://yandex.com/dev/games/doc/en/sdk/unity/setting-up.md)
