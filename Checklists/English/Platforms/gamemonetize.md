### GameMonetize Checklist

Requirements of GameMonetize for a Unity WebGL game, from its SDK pages, FAQ, terms, and blog posts. Items drawn from posts about games made with AI tools name that scope. Use it together with the common checklist.

Checked on 2026-12-19.

### A. Build

- [ ] A1. `Required` A Unity game is submitted as a WebGL build. [1]
- [ ] A2. `Required` The upload is a ZIP with `index.html` and all game and runtime files at its root, not inside a single wrapper folder. [2, 3, 4]
  - Note: a ZIP that wraps the files in one folder may not show in the admin for testing. [3]
- [ ] A3. `Required` The ZIP holds only the WebGL build, not the whole Unity project. [5]
- [ ] A4. `Required` On Unity 2019 or newer, `Decompression Fallback` is enabled in the WebGL settings. [1]
- [ ] A5. `Required` The WebGL template is the one made for the game's Unity version. [1]
- [ ] A6. `Required` The game loads and works without errors or problems. [6]
- [ ] A7. `Recommended` Unity Console errors are fixed before building and uploading. [1]
- [ ] A8. `Recommended` Each upload build goes into a new unique folder. [1]
- [ ] A9. `Recommended` Game files in the upload package use correct relative paths. [5]
- [ ] A10. `Recommended` The upload package holds no private API keys. [5]
- [ ] A11. `Recommended` The `SiteLock.cs` anti-theft script is attached to the Unity WebGL game. [2]
- [ ] A12. `Recommended` For a game made with AI tools, the game ships its own audio copies and uses no absolute paths to local files. [4]

### B. Browser behavior

- [ ] B1. `Recommended` For an AI-made game for kids, the game works in modern desktop and Chromebook browsers. [7]

### C. SDK integration

- [ ] C1. `Required` The `GameMonetize` prefab is in the first main scene of the game. [1, 2]
- [ ] C2. `Required` A game with only one scene also has the `AdsOnStart` prefab in that scene. [1]
- [ ] C3. `Required` The `GAME_ID` values in the `GameMonetize` prefab hold this game's own Game ID, never the ID of another game. [2, 4, 8]
  - Note: each game's ID is on its game page under Dashboard > My games. [9]
- [ ] C4. `Recommended` The production build uses no development or test identifiers. [10]

### D. Ads

- [ ] D1. `Required` No ad shows on the initial game load. [11, 12]
- [ ] D2. `Required` Ads are shown with `GameMonetize.Instance.ShowAd()`. [2]
- [ ] D3. `Required` For an AI-made game for kids, the menu has a Play button, an ad shows when Play is pressed, and, if possible, ads show on the win and lose screens. [12]
- [ ] D4. `Recommended` Ads are placed at the Play button and on the win and lose screens. [11]
- [ ] D5. `Recommended` Repeated button presses do not request several ads. [10]
- [ ] D6. `Recommended` The game does not freeze after an ad or when an ad fails. [10]
- [ ] D7. `Recommended` A rewarded ad grants its reward only after the ad completes successfully. [10]

### E. Saves and accounts

- [ ] E1. `Required` For an AI-made game for kids, the game has levels and saves progress in the browser, so players continue where they left off. [12]
- [ ] E2. `Recommended` For a game made with AI tools, the main menu offers Continue when saved progress exists. [4]

### F. Controls

- [ ] F1. `Recommended` For an AI-made game for kids, the first menu with the Play button shows the controls and, if possible, a short How to Play. [12]
- [ ] F2. `Recommended` Every control listed in the instructions is tested before publishing. [5]
- [ ] F3. `Recommended` For a game made with AI tools, keyboard and touch both support every required action. [4]
- [ ] F4. `Recommended` For a game made with AI tools, touch controls have practical hit areas, respect safe areas, and cover no enemies, exits, or interaction points. [4]

### G. Screen and interface

- [ ] G1. `Recommended` For a game made with AI tools, the main menu has a clear title, one prominent Play button, Settings, and Info. [4]
- [ ] G2. `Recommended` The uploaded game fits the browser frame. [5]

### H. Audio and pause

- [ ] H1. `Required` The game pauses and mutes on `GameMonetize.OnPauseGame` and resumes on `GameMonetize.OnResumeGame`; no game audio plays during a video ad. [2, 8]
  - Note: the HTML5 SDK names these events `SDK_GAME_PAUSE` and `SDK_GAME_START`. [8]
- [ ] H2. `Required` For an AI-made game for kids, the game has in-game audio: ambient sounds plus action and win and lose effects. [12]
- [ ] H3. `Recommended` For a game made with AI tools, simulation and input are held and audio is muted during an ad, and the previous state returns after the SDK callback. [4]
- [ ] H4. `Recommended` For an AI-made game for kids, the settings offer a mute toggle. [7]

### I. Content

- [ ] I1. `Required` The game is not a stolen game; publishing stolen games ends in termination of the account. [13]
- [ ] I2. `Required` The developer has permission for all code, models, textures, music, sounds, and branding in the project. [5]
- [ ] I3. `Required` A game made with AI tools is not a simple game. [12]
  - Note: a simple unfinished AI-made game with repeated assets, weak gameplay, missing sounds, visual errors, or little content may fail the quality standard. [1]
- [ ] I4. `Required` A game made with AI tools whose type supports levels has at least 20 levels, all tested. [1]
  - Note: the AI games for kids post states at least 10 levels for every AI-made game and advises at least 1 hour to complete. [12]
- [ ] I5. `Required` For an AI-made game for kids, each level uses different enemy models. [12]
- [ ] I6. `Recommended` For a game made with AI tools, the title is not a famous franchise name with a subtitle added. [4]

### J. Links and branding

- [ ] J1. `Recommended` The game has a single More Games button, in the main menu. [14, 15]
  - Note: multiple More Games buttons are allowed, but such games are approved more slowly and websites may not release them. [14, 15]
- [ ] J2. `Recommended` For a game made with AI tools, More Games stays in a stable menu location. [4]

### K. Store page

- [ ] K1. `Required` The listing has a 512x384 default image, a category, tags, a description, and clear how-to-play instructions. [1, 16]
- [ ] K2. `Required` The listing has exactly 1 category. [1]
- [ ] K3. `Required` The listing has at most 7 tags. [1]
  - Note: the AI coding agents guide suggests 10 to 15 tags drawn from the confirmed gameplay. [10]
- [ ] K4. `Required` Tags are relevant to the game and name no unrelated famous games. [5, 10]
- [ ] K5. `Required` The game image looks like the actual game. [5]
- [ ] K6. `Required` The description claims no features the game lacks. [5]
- [ ] K7. `Recommended` The thumbnail is a 512x384, 4:3 JPEG based on a real gameplay screenshot, with no added text. [1, 17]
- [ ] K8. `Recommended` For a game made with AI tools, the listing includes gameplay screenshots that reviewers can compare with the game. [4]
- [ ] K9. `Recommended` For a game made with AI tools, mobile support is not claimed only because the page fits on a phone. [4]

### L. Submission and review

- [ ] L1. `Required` The game is uploaded to gamemonetize.com; only an uploaded game earns revenue. [9]
  - Note: self-hosting a game requires contacting GameMonetize. [2]
- [ ] L2. `Required` The uploaded version works before the game is submitted for review. [5]
- [ ] L3. `Required` The SDK integration is checked with the Verify Game button before submission. [8]
- [ ] L4. `Required` All game details are complete before activation is requested. [1]
- [ ] L5. `Required` The game is submitted with the REQUEST ACTIVATION button. [8]
- [ ] L6. `Required` The payment profile under Account > Payment Settings is filled in, so payouts can be made. [18]

### M. Testing

- [ ] M1. `Required` AdBlock is off on gamemonetize.com during testing, so the ad demo shows and the Submit Game button unlocks. [16]
  - Note: the beginner guide adds a VPN as a cause, and says activation may then not be requestable. [1]
  - Note: if no ad shows on the first load, wait about 3 minutes in the game and call `showBanner` again. [1]
  - Note: the upload post gives 2 minutes for a one-scene game before pressing Show Banner. [16]
- [ ] M2. `Recommended` The browser console of the uploaded preview shows no critical errors. [5]
- [ ] M3. `Recommended` For a game made with AI tools, testing lasts at least 10 minutes and covers all levels before submission. [12]

### Good to know

- The developer revenue share is 45%; a developer who also publishes the game on an own site gets 45% + 45%, 90% in total. [6, 19]
- Payouts go out monthly in USD by PayPal or USDT ERC20, with a $30 minimum; a lower balance carries forward to the next period. [6, 18, 19]
- The developers page gives payout terms of Net 30, with money sent within 25 days. [19]
- The account FAQ gives 2 versions: NET 25, with money sent within 25 days of the previous month; and payment within 30 days after the accrual month ends, in rounds on the 28th and the 30th. [18]
- Invoices are generated automatically, and reporting becomes final a few hours after the day ends in PST. [18]
- Games earn through in-game advertising served by the GameMonetize API. [19]
- Developer branding and external links are allowed in all types of games. [6, 19]
- Games without a More Games button get release priority 1 and are released within 1 to 3 days; More Games buttons everywhere and popular-game link icons get the lowest priority, 3. [14]
- After activation is requested, a content manager reviews and approves the game; editors check all catalog games for quality. [1, 6, 9]
- A submitted game cannot be removed. [13]
- The Add Game form asks only for a required Game Name of up to 255 characters; the name can be changed later if the new one is available. [9, 20]
- The ZIP is uploaded under Game Management > My games > the game > Drop file to upload; the form also asks for supported devices and, where it applies, the orientation. [5, 8]

### Not documented

- Maximum build size and file count.
- Load time limits.
- In-game purchases.
- Cloud saves.
- Localization requirements.
- Banned content themes and age rating rules.
- File size limit and accepted file formats of the listing image.

### Sources

1. [Blog: beginner guide to Unity WebGL](https://gamemonetize.com/blog/beginner-s-guide-to-unity-webgl-how-to-open-test-add-the-gamemonetize-sdk-and-upload-your-game)
2. [Unity3D SDK README](https://github.com/MonetizeGame/GameMonetize.com-SDK-Unity3D)
3. [Blog: zipping and uploading a game](https://gamemonetize.com/blog/guide-zipping-and-uploading-a-game-to-your-admin-dashboard-on-gamemonetize-com)
4. [Blog: high quality AI games with Codex](https://gamemonetize.com/blog/how-to-build-high-quality-ai-games-with-codex-a-step-by-step-developer-guide)
5. [Blog: Cline and DeepSeek Unity upgrade](https://gamemonetize.com/blog/how-i-used-cline-and-deepseek-in-vs-code-to-upgrade-an-old-unity-game-fix-every-webgl-error-and-submit-it-to-gamemonetize)
6. [Public FAQ](https://gamemonetize.com/faq)
7. [Blog: train your AI to make quality games](https://gamemonetize.com/blog/how-to-train-your-ai-to-make-quality-games)
8. [HTML5 SDK README](https://github.com/MonetizeGame/GameMonetize.com-SDK)
9. [SDK documentation](https://gamemonetize.com/sdk)
10. [Blog: AI coding agents for Unity games](https://gamemonetize.com/blog/how-to-use-ai-coding-agents-to-fix-build-optimize-and-publish-better-unity-games-for-free)
11. [Blog: optimal ad locations](https://gamemonetize.com/blog/optimal-locations-for-integrating-ads-in-your-game-on-gamemonetize-com)
12. [Blog: better AI games for kids](https://gamemonetize.com/blog/how-to-build-better-ai-games-for-kids)
13. [Terms of Use](https://gamemonetize.com/termofuse)
14. [Blog: speed up your game release](https://gamemonetize.com/blog/speed-up-your-game-release-on-gamemonetize-com)
15. [Blog: More Games button strategy](https://gamemonetize.com/blog/boosting-player-engagement-with-the-more-games-button-strategy)
16. [Blog: game ZIP upload and ad test](https://gamemonetize.com/blog/game-zip-upload-to-gamemonetize-com-and-test-ads)
17. [Blog: good game thumbnail](https://gamemonetize.com/blog/how-to-create-a-good-game-thumbnail-for-gamemonetize)
18. [Developer account FAQ](https://gamemonetize.com/account/faq.php) (login required)
19. [Game distribution for developers](https://gamemonetize.com/developers)
20. [Developer add a new game page](https://gamemonetize.com/account/gameadd.php) (login required)
