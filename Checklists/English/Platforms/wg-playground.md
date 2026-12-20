### WG Playground Checklist

Requirements of WG Playground (WGPlayground.com and the WGPlayer SDK) for a Unity WebGL game. Use it together with the common checklist.

Checked on 2026-12-19.

### A. Build

- [ ] A1. `Required` The build is uploaded as a ZIP archive of 250 MB or less, with `index.html` in the archive root. [1]
  - Note: the developers page describes the upload as the built game folder plus title, description, category, and thumbnails. [2]
- [ ] A2. `Required` All assets are HTTPS-ready. [1]
- [ ] A3. `Required` The game runs smoothly, without freezing or crashing. [1]
- [ ] A4. `Required` The game is tested and works well in all major browsers. [1]
- [ ] A5. `Required` With a package older than V3.1 on newer Unity versions, `index.html` assigns `unityInstance` to `gameInstance`. [3]
  - Note: from package V3.1 this assignment is not needed.
- [ ] A6. `Recommended` The package example scene and `MyGame.cs` are removed from the project once no longer needed. [4]

### B. SDK integration

- [ ] B1. `Required` The WGPlayer SDK is integrated per the platform's instructions before submission. [5]
- [ ] B2. `Required` The WGPlayer Universal Tag sits inside the `<head>` section of the game's `index.html`, added as the first integration step. [3, 4]
- [ ] B3. `Required` The Unity package is imported and the `WGSDK` Prefab is placed in the scene Hierarchy. [3]
  - Note: the current Unity package is V3.1, released October 2026.
- [ ] B4. `Recommended` A project built with an older SDK package moves to the new package at its next export. [3]
  - Note: older SDK builds keep working.

### C. Ads

- [ ] C1. `Required` Interstitial and video ads show only at natural breaks, never during active play. [6]
  - Note: the SDK guide requests a midroll with the `WeeGooAdManager` `GetAd` function. [3]
  - Note: the dashboard guide sends a game event and lets the SDK pick the moment for the midroll. [4]
- [ ] C2. `Required` Ads are never disguised as game content, menus, download buttons, or navigation. [6]
- [ ] C3. `Required` Ads are not hidden, covered, shrunk, stacked, or placed next to game controls. [6]
- [ ] C4. `Required` The close or skip button of an ad is never blocked or delayed, and the game stays usable without an ad. [6]
- [ ] C5. `Required` Ads work correctly without disturbing gameplay or the user experience. [1]
- [ ] C6. `Required` Ad code is not changed beyond the settings in the documentation. [6]
- [ ] C7. `Required` Ads, the page, and the game are never reloaded only to create more impressions. [6]
- [ ] C8. `Required` The developer never clicks their own ads and never gets others to click or view ads. [6]
- [ ] C9. `Required` The game gets no traffic from bots, automation, paid-to-click schemes, traffic exchanges, or unvetted bought traffic. [6]
- [ ] C10. `Required` Rewards for watching ads are offered only in a rewarded ad slot. [6]
- [ ] C11. `Required` The player chooses to watch a rewarded ad, and the reward is given when the ad finishes. [6]
  - Unity: grant the reward on `OnSuccess` and give none on `OnFail`, when the ad was closed early. [3]
  - Note: the dashboard intro names the rewarded events `onReady`, `onComplete`, and `onFail`, while its steps list On Ready, On Success, and On Fail. [4]
- [ ] C12. `Recommended` The reward call-to-action shows only after `OnReady` fires and hides after each success or fail until `OnReady` fires again. [3]
- [ ] C13. `Required` For rewarded ads, the developer sends their endpoint to the platform before publishing so production rewarded ads are enabled. [3, 4]
- [ ] C14. `Required` With a custom splash screen, `<head>` sets `window['wgSplashPreroll'] = false`; otherwise the default splash runs. [3]
  - Note: on the default splash screen a preroll runs automatically.
- [ ] C15. `Required` A game directed at children (under 13 in the United States, or the age that applies in the publisher's country) uses the child-directed setting in the tags. [6]
  - Note: for kids' games, `data-tfua="1"` switches the SDK to its COPPA-safe mode with non-personalized ads and no tracking. [2]
- [ ] C16. `Required` A developer who shows WGPlayer ads on a site of their own keeps that site's `ads.txt` up to date with the lines WGPlayer supplies. [6]

### D. Saves and accounts

- [ ] D1. `Required` Personal information is handled under applicable data protection laws and the platform's privacy policies. [5]
- [ ] D2. `Required` A developer who relies on Legitimate Interest to process user data informs the platform in writing beforehand. [5]
- [ ] D3. `Recommended` The developer's own privacy notices link to the platform's privacy policy. [5]

### E. Controls

- [ ] E1. `Required` All game controls work properly before the build is submitted. [1]
  - Note: from package V3.1, keyboard focus returns to the game after an ad. [3]

### F. Screen and interface

- [ ] F1. `Required` The game looks good in fullscreen and at the resolution set in the game settings. [1]
- [ ] F2. `Required` All in-game menus and buttons work as intended. [1]
- [ ] F3. `Required` On a custom splash screen, the Play game button has only the single click handler added inside `wgSdkReady`. [3]

### G. Localization

- [ ] G1. `Required` The game is available in English at a minimum. [5]

### H. Audio and pause

- [ ] H1. `Required` All game sounds, music, and voices work properly. [1]

### I. Content

- [ ] I1. `Required` The game has no explicit or graphic sexual content and no family-style content that masks adult themes. [2, 7]
- [ ] I2. `Required` The game has no hate speech, nothing that incites hatred or discrimination over protected characteristics, and nothing that harasses or bullies. [2, 7]
- [ ] I3. `Required` The game has no real-world gambling. [2]
  - Note: the advertising guidelines allow real-money gambling, betting, or casino-style games only with written approval and a licence in each market. [6]
- [ ] I4. `Required` The content avoids anything obscene, defamatory, violent, sexually explicit, or likely to offend. [5]
  - Note: the developers page accepts all genres, including mild violence, mild horror, and dating sims. [2]
- [ ] I5. `Required` The game has no violent language, graphic imagery, profanity, obscene language, or shock or scare tactics. [7]
  - Note: the developers page accepts mild violence and mild horror. [2]
  - Note: the advertising guidelines allow mature themes such as strong violence or horror with written approval, never marketed to children. [6]
- [ ] I6. `Required` The game has no animal cruelty and no endangered species trafficking. [7]
- [ ] I7. `Required` The game has no recreational substances that induce altered states. [7]
- [ ] I8. `Required` The game has no content that supports terrorist or violent extremist groups. [6]
- [ ] I9. `Required` The game does not target children under 13 directly with monetization. [2]
- [ ] I10. `Required` A children's game is never labeled as general-audience. [6]
- [ ] I11. `Required` The game uses no copyrighted or trademarked names or visuals the developer does not own, such as unofficial Mario or Pokemon games. [2, 5]
- [ ] I12. `Required` The developer owns the copyright and distribution rights and can prove them on request. [1]
- [ ] I13. `Required` The game is free from viruses and harmful components. [5]
- [ ] I14. `Required` If the game has user-generated content such as comments or uploads, the developer moderates it. [6]

### J. Links and branding

- [ ] J1. `Required` The game contains no third-party links and does not promote external game sources. [1]
  - Note: the developer terms allow links to external domains or content with prior approval from the platform. [5]
  - Note: the platform may block any outgoing link in the game through the SDK. [5]
  - Note: the Add new game form has optional fields for Google Play, Unity Asset Store, Instagram, Steam, website, Facebook, and Twitter links.

### K. Store page

- [ ] K1. `Required` Main images are JPG, PNG, WebP, or GIF, at least 500x375 and 2 MB or less each, with up to 20 images. [1]
- [ ] K2. `Recommended` Main images are 1800x1200, and the first image becomes the main image. [1]
- [ ] K3. `Required` The icon is square, 512x512 or less and 2 MB or less, in PNG, JPG, WebP, or GIF. [1]
  - Note: a transparent PNG is recommended.
- [ ] K4. `Required` The logo is at least 400x300 and 2 MB or less, and sits over the main image. [1]
  - Note: a transparent PNG is recommended.
- [ ] K5. `Recommended` The optional trailer is an MP4 clip of 15 to 60 s and 100 MB or less, shown on the game page. [1]
- [ ] K6. `Recommended` The optional additional info fields are filled in. [1]
  - Note: they improve the game's placement in the recommendation algorithm.

### L. Submission and review

- [ ] L1. `Required` Game Info holds title, engine, genre, tags, languages, target audience, graphics mode, game modes, description, instructions, and age rating. [1]
  - Note: the engine field offers Unity game or HTML5, and the age rating has 4 levels, from mild cartoon violence up to intense violence, gore, sexual content, and simulated gambling.
- [ ] L2. `Required` The game settings record the controls (keys and mouse buttons), orientation, and resolution: Responsive, or Fixed with width and height. [1]
- [ ] L3. `Recommended` The optional walkthrough is a full gameplay MP4 of 100 MB or less, used by the review team. [1]
- [ ] L4. `Required` After the upload, the developer plays the build and confirms the 10-item testing checklist. [1]
- [ ] L5. `Required` The developer confirms agreement with the platform Terms and Conditions in the testing checklist. [1]
- [ ] L6. `Required` Updates and features stay at parity with versions of the game on other platforms. [5]
- [ ] L7. `Required` The developer provides user support for the game, including community management. [5]
- [ ] L8. `Required` The developer responds within 24 hours to defect or payment issues and within 48 hours to other issues. [5]
- [ ] L9. `Required` Critical defects and exploits are fixed within 24 hours of a report. [5]
  - Note: a critical defect unresolved after 48 hours can bring a deduction of 0.5% from the revenue share for each day it stays unresolved.
- [ ] L10. `Required` Non-payment issues and relevant defects are addressed within 72 hours of a report. [5]
- [ ] L11. `Required` Minor defects are fixed within 2 weeks of a report. [5]

### Good to know

- A human reviewer checks that the game runs cleanly, follows the content policy, and has the SDK wired correctly. [2]
- Review usually takes under 48 hours by the developers page, while the dashboard review dialog says generally 24 hours, sometimes longer. [1, 2]
- Plays on WGPlayground.com earn the developer up to 80% of net revenue by the developers page; the developer agreement in the terms gives 50% of Net Revenue. [2, 5]
- Ad and hosting fees are at most 10% of total in-content revenue, plus VAT. [5]
- Payouts are monthly by bank transfer once the balance crosses EUR 100; smaller balances roll over and never expire. [2]
- The terms pay each month's share within 45 days after the month ends, once at least EUR 100 is due and payment details are on file. [5]
- Exclusivity is not required for the base revenue share; some optional bonuses, such as the editor's pick boost and featured carousel, need it. [2]
- The license is non-exclusive and also covers distribution on third-party publisher sites and apps. [5]
- A game can be taken down from the dashboard at any time. [2]
- For verified developers, the dashboard auto-tests up to 4 thumbnail variants. [2]
- Midrolls run between levels with gameplay paused, ad types are opt-in per game, and the SDK limits ad frequency. [2]
- A short video ad plays before the game, on the default splash screen with no developer work. [1, 3]
- In the `WGSDK` defaults, Ad Interval above 0 requests a midroll every N seconds, and Show Ad Every N Events shows an ad on every Nth ad call only. [3]
- Ads display only in a live environment with a valid WGPlayer AFG implementation; during testing, a test ad unit returns test ads. [3]
- The Unity SDK v3 pauses and resumes the game around ads and handles ad gating and reward callbacks. [2, 3]
- The SDK handles consent collection (TCF v2.2, US Privacy Strings) and a COPPA-safe mode. [2]
- The SDK defines 14 game events, from Game Started and Level Finished to Game IAP and Game Daily Reward. [4]
- Where an ad partner's policy is stricter, the stricter rule applies; breaches can bring change requests, stopped ads, or account suspension or closure. [6]

### Not documented

- An SDK API reference: the API Documentation links in the dashboard lead nowhere.
- Load time targets, and an initial download size target apart from the 250 MB upload limit.
- Mobile and touch support requirements.
- Rules for in-game purchases.
- Save data and cloud saves.

### Sources

1. [Developer dashboard Add new game form](https://dash.wgplayground.com/dashboard/games#/games/new) (login required)
2. [WGPlayground developers page](https://www.wgplayground.com/developers)
3. [WGPlayer SDK integration guides](https://wgplayer.com/sdk/)
4. [Developer dashboard SDK page, Unity guides](https://dash.wgplayground.com/dashboard/sdk#/sdk) (login required)
5. [Game license agreement for publishers and developers](https://www.wgplayground.com/terms-and-conditions)
6. [WGPlayer advertising guidelines](https://wgplayer.com/advertising-guidelines.html)
7. [WGPlayground content guidelines](https://www.wgplayground.com/content-guidelines)
