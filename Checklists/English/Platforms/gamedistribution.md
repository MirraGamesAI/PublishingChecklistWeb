### GameDistribution Checklist

Requirements of GameDistribution (GD) for a Unity WebGL game, from its developer guidelines, license agreement, FAQ, and SDK repositories. Use it together with the common checklist.

Checked on 2026-12-19.

### A. Build

- [ ] A1. `Required` GD hosts the game in full; the game is not hosted externally or shown in a page or iframe on another domain. [1, 2, 3]
  - Note: real multiplayer games are the only exception; the license agreement requires GD's written consent for any exception to full hosting. [4]
- [ ] A2. `Required` The game is HTTPS ready. [1]
- [ ] A3. `Required` On desktop, the game is playable with smooth performance in Chrome, Firefox, and Safari. [1]
  - Note: the Quality Guidelines name Chrome and Safari as the target browsers. [5]
- [ ] A4. `Required` The game is playable in all major browsers and on popular devices. [3]
- [ ] A5. `Recommended` The game is compatible with mobile devices. [1, 5, 6]
  - Note: mobile readiness is not required to go live. [6]
- [ ] A6. `Practice` The `<title>` text in `index.html` exactly matches the game title in the platform draft.

### B. Loading and performance

- [ ] B1. `Recommended` The game runs smoothly, with limited frame drops and no input delays. [1]
- [ ] B2. `Recommended` On mobile, a mobile-compatible game runs smoothly with enjoyable gameplay. [1]

### C. SDK integration

- [ ] C1. `Required` The game implements the GD SDK as instructed before upload. [4, 7]
- [ ] C2. `Required` The project uses Unity 2022 LTS or later with WebGL Build Support. [8]
  - Note: the GD Unity SDK works only in a WebGL build, and Unity Play Mode shows no ads.
- [ ] C3. `Required` The `GameDistribution` prefab is in the scene, and its `GAME_KEY` field holds the game's own Game Key from the developer panel. [8, 9, 10]
- [ ] C4. `Required` The SDK is loaded only once, before or while the game loads, never after loading or on a button click. [9, 11]
- [ ] C5. `Required` The game does not alter, modify, reverse-engineer, or interfere with the GD SDK. [4]
- [ ] C6. `Required` The SDK integration is activated by fully watching the test preroll once in the developer panel iframe. [12]
- [ ] C7. `Required` The SDK `debug` property is set back to `false` before upload. [13]
  - Note: ads do not show when testing locally.
- [ ] C8. `Recommended` The game checks that `gdsdk` and `showAd` exist before calling them, in case the SDK is offline or blocked. [12]

### D. Game events

- [ ] D1. `Required` The game uses no cookies, trackers, or data tracking software other than GD's agreed SDK, pixel, and cookies, and no cookies for tracking. [1, 3, 4]
- [ ] D2. `Required` The game has no analytics from external SDKs, such as Google Analytics, Facebook Pixel, Flurry, Mixpanel, or Adobe Analytics. [1, 5]

### E. Ads

- [ ] E1. `Required` The game includes a preroll and midrolls, implemented and triggered correctly, before submission. [1, 3, 14]
  - Note: a preroll is a `gdsdk.showAd()` interstitial request placed before gameplay; there is no separate preroll ad type. [15]
  - Unity: `GameDistribution.Instance.ShowAd()` shows an interstitial ad. [10]
- [ ] E2. `Required` The game shows no ads other than those from the GD SDK. [4, 5]
- [ ] E3. `Required` Ads display only on user input, such as a button click, and only outside gameplay. [12]
- [ ] E4. `Required` Ads are requested only after the `SDK_READY` event. [11]
- [ ] E5. `Required` On mobile, ads are requested inside a `touchend` or `mouseup` event. [16]
- [ ] E6. `Required` If an ad cannot be shown, the game continues. [15]
- [ ] E7. `Recommended` The preroll is requested once, from a Start or Play button on the loading or splash screen, and never during active gameplay. [15, 16]
- [ ] E8. `Recommended` Midrolls are requested from Next, Retry, or Continue buttons on Level Complete or Game Over popups, ideally from all non-gameplay buttons. [16, 17]
- [ ] E9. `Recommended` The game's own ad timer matches the SDK's; a 2-minute midroll timer is an option. [1, 16]
  - Note: the SDK throttles ad requests itself, and rewarded ads bypass its interval timer. [17]
- [ ] E10. `Recommended` Buttons that trigger an ad are disabled while it shows. [16]
- [ ] E11. `Recommended` After a midroll, the player sees a pause screen that resumes only on player interaction. [1]
- [ ] E12. `Required` For rewarded ads, the Rewarded Ads flag is checked for the game in the developer panel. [18]
  - Note: rewarded and display ads are optional. [1]
- [ ] E13. `Required` A rewarded ad is started by the player and grants its reward only when watched to completion. [1, 19]
  - Note: the reward is granted on `SDK_REWARDED_WATCH_COMPLETE`; if no rewarded ad is ready, that event does not fire.
  - Unity: `GameDistribution.Instance.ShowRewardedAd()` shows a rewarded ad. [10]
- [ ] E14. `Required` No reward is given when the rewarded ad promise rejects. [18]
- [ ] E15. `Recommended` When a rewarded ad is closed early or fails, the player is told no reward was granted, and the game continues. [19]
- [ ] E16. `Recommended` A rewarded ad is preloaded and shown when the player asks for the reward. [18]
- [ ] E17. `Required` A display (banner) ad never covers in-game content at any window resolution. [1]
  - Note: display ads need no game pause, and display ad slots have no limit. [20, 21]

### F. Purchases (If used)

- [ ] F1. `Required` In-game purchases, where present, are triggered correctly. [3]
  - Note: the license agreement says a game includes no third-party ads, in-game purchases or data tracking software, and also says in-game purchases may be offered in games on GD. [4]
- [ ] F2. `Required` For the Store API, the WebGL template `index.html` includes the GD SDK script with `GD_OPTIONS`. [22]
  - Note: the Store API covers items, currencies, cart, purchases, and user login. [23]
  - Unity: `GameDistribution.Instance.ExecuteStoreAction()` calls the Store API and works only in a WebGL build.

### G. Saves and accounts

- [ ] G1. `Required` The game collects and stores no data and does not track or collect personal data of users. [1, 5]
  - Note: the Unity WebGL save FAQ recommends `PlayerPrefs` for simple saves, about 1 MB on WebGL, and a backend service for cross-device saves. [24]
- [ ] G2. `Required` The game requires no login, unless a separate agreement with GD permits it. [1]

### H. Controls

- [ ] H1. `Required` On mobile, controls are intuitive and touchscreen friendly. [1]
- [ ] H2. `Recommended` Controls are keyboard friendly, mouse friendly, or both. [1]
- [ ] H3. `Recommended` Instructions and non-generic controls are explained before the game begins. [1]

### I. Screen and interface

- [ ] I1. `Required` The game offers responsive sizing and adapts to different screen sizes and resolutions without scaling issues. [1, 25]
- [ ] I2. `Required` The game scales to fit full screen on every desktop browser the Quality Guidelines list: Chrome and Safari. [5]
- [ ] I3. `Recommended` Fullscreen and iframe modes show no cuts or malfunctions. [1]
- [ ] I4. `Recommended` The game fits the standard iframe size of 800x600. [1]
- [ ] I5. `Recommended` The game shows no Unity WebGL logo with a fullscreen option. [1]
- [ ] I6. `Required` No overlapping UI elements obstruct player interaction. [1]
- [ ] I7. `Required` Buttons and controls are easy to recognize and understand, with universal icons where possible. [1]
- [ ] I8. `Recommended` The play button is always visible. [1]
- [ ] I9. `Recommended` In-game text is clear and readable. [1]
- [ ] I10. `Recommended` All player and environment textures are fully visible. [1]
- [ ] I11. `Recommended` All elements fit a single consistent resolution. [5]
- [ ] I12. `Recommended` A game with a preferred orientation locks the player in it or shows a screen asking to turn the device. [1]
- [ ] I13. `Recommended` The game objective is intuitive or explained through a short tutorial. [1, 5]

### J. Localization

- [ ] J1. `Required` The game has an English version. [4, 5]
- [ ] J2. `Recommended` The default game language is English. [1]
- [ ] J3. `Recommended` A multi-language game detects the browser language or lets players choose a language before the game starts. [1]

### K. Audio and pause

- [ ] K1. `Required` The game is paused and muted while an ad plays; no background audio plays during video ads. [1, 9]
- [ ] K2. `Required` On `SDK_GAME_PAUSE`, the game pauses its logic and mutes audio; on `SDK_GAME_START`, it resumes and unmutes. [12, 16]
  - Unity: `GameDistribution.OnPauseGame` and `GameDistribution.OnResumeGame` pause and resume the game around ads. [10]
- [ ] K3. `Required` Audio is always restored when an ad finishes or fails, with both `SDK_GAME_START` and `SDK_ERROR` handled. [15]
- [ ] K4. `Required` No game logic, timers, physics, or animations run while an ad shows. [15]
- [ ] K5. `Recommended` Player input is stopped while an interstitial shows. [16]
- [ ] K6. `Required` The game includes background music, sound effects, and UI sounds. [1]
- [ ] K7. `Recommended` The game has one toggle for sound and one for background music. [1]

### L. Social features

- [ ] L1. `Required` The game has no links for sharing game content or achievements on external platforms. [1]

### M. Multiplayer (If used)

- [ ] M1. `Recommended` The developer of a multiplayer game contacts GD for guidance. [1]

### N. Content

- [ ] N1. `Required` The game has no political bias and no offensive religious content. [1, 5]
- [ ] N2. `Required` The game has no explicit references to alcohol, drugs, or sexual themes. [1, 5]
- [ ] N3. `Required` The game has no racial, discriminatory, or prejudicial content. [1]
- [ ] N4. `Required` The game has no excessive violence. [1]
- [ ] N5. `Required` AI-generated or manipulated image, audio, or video that resembles real persons, objects, places, or events and could pass as authentic is clearly labeled as artificial. [1]
- [ ] N6. `Required` The developer has the legal right to all game content, can show permission for content that is not theirs, and has proof of ownership for the IP used. [1, 5, 26]
- [ ] N7. `Required` The game uses no copyrighted or registered trademarks, names, or visuals the developer does not own. [4]
- [ ] N8. `Required` The game is not copied or stolen from an existing title. [1]
- [ ] N9. `Required` The developer is ready to handle copyright complaints and remove content if needed. [1]
- [ ] N10. `Required` The game is a complete product at release, not a prototype that redirects players to other websites. [5]
- [ ] N11. `Recommended` A game with user input, such as player names or chat, blocks inappropriate language and harmful content. [1]
- [ ] N12. `Recommended` The game has replayability features, such as levels, challenges, high scores, or character customization. [1]

### O. Links and branding

- [ ] O1. `Required` The game has no outgoing links or redirects. [5, 27]
  - Note: the license agreement allows a link outside GD only with GD's prior consent. [4]
- [ ] O2. `Required` No button looks like it starts the game but sends the player to another game or website. [1]
- [ ] O3. `Required` The game has no links to social media platforms, external surveys, or forms. [1]
- [ ] O4. `Required` The game shows no contact details, website URLs, or social media referrals. [1, 5]
- [ ] O5. `Required` The game has no references to its App Store or Play Store pages. [1]
- [ ] O6. `Required` Branding is moderate and placed only in designated areas, such as the loading screen, main menu, or a credits page. [1, 5]
- [ ] O7. `Required` Branding elements never send the player to an external site. [1]
- [ ] O8. `Recommended` The developer logo shows on the loading screen or in the main menu. [27]

### P. Store page

- [ ] P1. `Required` Thumbnails are submitted in 512x512, 512x384, and 200x120. [1, 5, 28]
- [ ] P2. `Recommended` Thumbnails in 1280x720 and 1280x550 are added for banner promotion. [5, 28]
- [ ] P3. `Recommended` Thumbnails are uploaded in JPG format. [5]
- [ ] P4. `Required` Thumbnails are clear and high quality, and not blurred, distorted, squeezed, or stretched. [1, 5]
- [ ] P5. `Required` Thumbnail edges are square, not rounded. [5]
- [ ] P6. `Required` Thumbnails have no white borders or lines on the sides, unless clearly part of the design. [29]
- [ ] P7. `Required` Thumbnails have no spelling mistakes. [29]
- [ ] P8. `Required` Thumbnails have no cropped-off titles or characters. [29]
- [ ] P9. `Required` Thumbnails use art from the game or its gameplay, or custom designs, and represent the actual game. [29, 30]
- [ ] P10. `Required` Thumbnail art is not duplicated from an existing GD game. [29]
- [ ] P11. `Required` Thumbnails do not show only the game logo or text. [29]
- [ ] P12. `Required` Thumbnails are not too misleading and contain no unnecessary clickbait elements. [29]
- [ ] P13. `Required` Thumbnails have no large empty unused space, unless it is unnoticeable. [29]
- [ ] P14. `Required` A thumbnail that highlights an IP comes with proof of ownership. [5]
  - Note: the design guidelines suggest recognizable logos or characters as the thumbnail eye-catcher. [29]
- [ ] P15. `Recommended` Thumbnails are crafted images, not plain screenshots. [5, 28]
- [ ] P16. `Recommended` Thumbnails avoid CTA buttons and UI elements. [29]
- [ ] P17. `Recommended` The 200x120 thumbnail has no game logo, CTA buttons, or text. [5]
- [ ] P18. `Required` The title is 40 characters or less. [5]
- [ ] P19. `Recommended` The title is 20 characters or less. [5]
- [ ] P20. `Recommended` The title is distinct and does not directly duplicate an existing title. [1]
- [ ] P21. `Recommended` The title uses no well-known copyrighted names or other protected IP. [1]
- [ ] P22. `Recommended` The description and the instructions are each 200 to 500 characters. [1]
  - Note: the Quality Guidelines state 100 to 500 words for the description. [5]
- [ ] P23. `Recommended` The description is in standard English with correct spelling and grammar. [1]
- [ ] P24. `Recommended` The description uses the game name exactly as written in the title at least once. [1]
- [ ] P25. `Recommended` How-to-play instructions name specific controls, not just Mouse or Keyboard. [1]
- [ ] P26. `Recommended` The game has 1 to 2 genres and 1 to 5 tags. [1, 5]
- [ ] P27. `Required` Appropriate age groups are selected for the game. [1]
- [ ] P28. `Recommended` Where applicable, the game is categorized as kids friendly or no blood. [1]
- [ ] P29. `Required` All applicable languages are selected; the 'No language' option, if it applies, is selected manually. [5]
- [ ] P30. `Recommended` The 'No-Text' language option is used only if the game has no text at all. [1]
- [ ] P31. `Recommended` The correct game dimensions are stated on submission. [5]

### Q. Submission and review

- [ ] Q1. `Required` No identical game already exists in the GD catalog. [26]
- [ ] Q2. `Required` Every step of the submission checklist in the developer panel is completed before Request Activation. [31]
- [ ] Q3. `Required` The Mobile Ready box is ticked only if the game is playable on and optimized for all mobile devices. [6, 30]
  - Note: a Mobile Ready game is QA tested on older and newer Android and Apple phones and tablets and approved only if it works on all of them. [6]
- [ ] Q4. `Recommended` When Mobile Ready is ticked, the optimal orientation, portrait or landscape, is also stated. [6]
- [ ] Q5. `Required` The GD version is always identical to the latest version published on other platforms. [4]
- [ ] Q6. `Required` The game is not distributed in a subscription or pay-to-own model, or via native apps. [4]
- [ ] Q7. `Required` The developer provides user support for the game, including community management. [4]
- [ ] Q8. `Recommended` For an urgent fix to a live game, the revised version is uploaded and support is messaged with the game ID and title. [32]

### Good to know

- The developer guidelines say the initial review takes up to one week; the publication FAQ says approval can take up to 3 weeks, and the 2018 wiki FAQ says up to 2 days. [1, 13, 33]
- Edits to a live game pass review again and can take up to two weeks to go live; the previous version stays live until the update is approved. [32]
- A declined game always gets an email with the reasons. [30]
- The developer revenue share is 33% of net revenue. [4]
- The license agreement pays a month's share within 60 days after its report is available, once the share reaches EUR 100 and payment information is filled in; smaller shares accumulate. [4]
- The payment FAQ sets the payout threshold at EUR 50 for PayPal and EUR 100 for bank transfer; smaller amounts roll over to the next period. [34]
- The payment FAQ says a month's invoice is created in the first week of the next month and paid before the close of the month after. [34]
- The 2018 wiki FAQ states a 50 euro minimum share and a payment term of up to 8 weeks. [13]
- The developer keeps all rights to the game, and publishing on GD is not exclusive. [35, 36]
- Either party can end the license agreement with 30 days' notice, and GD may remove or change the game or require adjustments at any time. [4]
- Mobile-compatible games get priority placement with top publishers. [1]
- GD may enable cross-promotion from the game to other games. [13]

### Not documented

- Maximum build size, file count, memory use, and load time.
- Whether local progress saves are exempt from the ban on storing data.
- Placement limits for display ads, such as distance from buttons.

### Sources

1. [Developer Guidelines](https://static.gamedistribution.com/developer/developers-guidelines.html)
2. [FAQ: Externally hosted iframe games](https://gamedistribution.com/developers/faq/general-questions/can-i-publish-an-iframe-game-that-is-hosted-externally/)
3. [FAQ: Game selection criteria](https://gamedistribution.com/developers/faq/general-questions/how-do-you-determine-which-games-to-publish/)
4. [Developer Game License Agreement](https://static.gamedistribution.com/terms/developer.html)
5. [Quality Guidelines](https://gamedistribution.com/developers/quality-guidelines/)
6. [FAQ: Mobile Ready rules](https://gamedistribution.com/developers/faq/general-questions/what-are-the-rules-regarding-mobile-ready-when-does-my-game-qualify-as-mobile-ready/)
7. [FAQ: Mandatory SDK implementation](https://gamedistribution.com/developers/faq/general-questions/do-i-need-to-implement-any-sdkapi/)
8. [FAQ: Getting Started (Unity)](https://gamedistribution.com/developers/faq/gd%27s-sdk-integration/getting-started-%28unity%29/)
9. [FAQ: The features of the SDK](https://gamedistribution.com/developers/faq/general-questions/the-features-of-our-sdk/)
10. [gd-sdk-unity repository README](https://github.com/GameDistribution/gd-sdk-unity)
11. [FAQ: Getting Started (HTML5/JS)](https://gamedistribution.com/developers/faq/gd%27s-sdk-integration/getting-started-%28html5js%29/)
12. [GD-HTML5 wiki: SDK Implementation (edited 2021-12-09)](https://github.com/GameDistribution/GD-HTML5/wiki/SDK-Implementation)
13. [GD-HTML5 wiki: F.A.Q. (edited 2018-04-16)](https://github.com/GameDistribution/GD-HTML5/wiki/F.A.Q.)
14. [gd-sdk-unity wiki home (edited 2025-12-12)](https://github.com/GameDistribution/gd-sdk-unity/wiki)
15. [FAQ: Preroll Ads, implementation and common mistakes](https://gamedistribution.com/developers/faq/gd%27s-sdk-integration/preroll-ads:-implementation-and-common-mistakes/)
16. [FAQ: Interstitial Ads (HTML5/JS)](https://gamedistribution.com/developers/faq/gd%27s-sdk-integration/interstitial-ads-%28html5js%29/)
17. [FAQ: Increasing revenue](https://gamedistribution.com/developers/faq/general-questions/how-can-i-increase-my-revenue/)
18. [GD-HTML5 wiki: Rewarded Ads (edited 2021-12-09)](https://github.com/GameDistribution/GD-HTML5/wiki/Rewarded-Ads)
19. [FAQ: Rewarded Ads (HTML5/JS)](https://gamedistribution.com/developers/faq/gd%27s-sdk-integration/rewarded-ads-%28html5js%29/)
20. [FAQ: Ad formats](https://gamedistribution.com/developers/faq/general-questions/what-type-of-ad-formats-can-i-add-to-my-game/)
21. [GD-HTML5 wiki: Display Ads (edited 2019-11-19)](https://github.com/GameDistribution/GD-HTML5/wiki/Display-Ads)
22. [gd-sdk-unity wiki: Store API Integration (2025)](https://github.com/GameDistribution/gd-sdk-unity/wiki/Store-API-Integrat%C4%B1on)
23. [GD-HTML5 wiki: Store API Integration (2025)](https://github.com/GameDistribution/GD-HTML5/wiki/Store-API-Integration)
24. [FAQ: Unity WebGL Save Data Quickstart](https://gamedistribution.com/developers/faq/gd%27s-sdk-integration/unity-webgl-save-data-quickstart/)
25. [FAQ: Responsive sizing](https://gamedistribution.com/developers/faq/general-questions/does-my-game-need-to-offer-responsive-sizing/)
26. [Developer partnership page](https://gamedistribution.com/developers)
27. [FAQ: Outgoing links](https://gamedistribution.com/developers/faq/general-questions/can-my-game-contain-outgoing-links/)
28. [FAQ: Thumbnail requirements](https://gamedistribution.com/developers/faq/general-questions/what-are-the-requirements-for-the-thumbnails/)
29. [Design Guidelines for thumbnails](https://static.gamedistribution.com/developer/design-guidelines.html)
30. [FAQ: Declined or deactivated games](https://gamedistribution.com/developers/faq/general-questions/why-has-my-game-been-declined-deactivated/)
31. [FAQ: Submitting your game](https://gamedistribution.com/developers/faq/getting-started/submitting-your-game/)
32. [FAQ: Editing a live game](https://gamedistribution.com/developers/faq/general-questions/can-i-still-edit-my-game-when-it-is-already-live/)
33. [FAQ: Time to publication](https://gamedistribution.com/developers/faq/general-questions/how-long-will-it-take-for-my-game-to-be-published/)
34. [FAQ: Payment schedule](https://gamedistribution.com/developers/faq/general-questions/when-will-i-get-paid/)
35. [FAQ: Rights to the game](https://gamedistribution.com/developers/faq/general-questions/do-i-keep-the-rights-to-my-game/)
36. [FAQ: Exclusive publishing](https://gamedistribution.com/developers/faq/general-questions/do-i-need-to-publish-exclusively-with-gd-or-can-i-publish-on-other-platforms-as-well/)
