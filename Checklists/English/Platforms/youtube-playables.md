### YouTube Playables Checklist

Requirements of YouTube Playables for a Unity WebGL game, taken from the Playables certification requirements, SDK reference, Developer Portal guide and FAQ. Use it together with the common checklist.

Checked on 2026-12-19.

### A. Build

- [ ] A1. `Required` The initial bundle is less than 30 MiB. [1]
  - Note: measured from the start of page load until the game calls `gameReady`; portal ingestion with the test suite measures it, and zipping the initial content approximates it.
- [ ] A2. `Recommended` The initial bundle is less than 15 MiB. [1]
- [ ] A3. `Required` The total bundle is less than 250 MiB. [1]
  - Note: a larger total bundle can be discussed with support for a game that loads assets incrementally. [2]
- [ ] A4. `Recommended` The game loads only the data needed for interactivity and lazy loads the rest. [1]
  - Unity: split assets with Addressables or Asset Bundles. [3]
- [ ] A5. `Required` Every file in the bundle is less than 30 MiB. [1]
  - Note: this limit is hard, with no exemptions. [2]
- [ ] A6. `Recommended` Every file in the bundle is less than 512 KiB. [1]
- [ ] A7. `Required` The bundle has 8000 files or fewer. [1]
- [ ] A8. `Required` Bundle file names use only letters, digits, underscore, hyphen and dot. [1]
- [ ] A9. `Required` The game refers to other bundle files only by relative paths, never by absolute paths. [1]
- [ ] A10. `Recommended` `index.html` sits in the root directory of the bundle. [4]
- [ ] A11. `Required` All game data, levels included, ships in the bundle and is not fetched from a remote database. [2]
- [ ] A12. `Required` The Playable is a single page application. [5]
- [ ] A13. `Required` The game uses standards-compliant Web APIs such as JavaScript, Canvas and WebGL. [1]
  - Note: YouTube may decline a game it cannot evaluate because it uses WebAssembly, `eval()` or web workers. [5]
- [ ] A14. `Required` The code is not obfuscated and hides none of the game's functions. [5]
  - Note: minification, such as removing whitespace and shortening names, is allowed.
- [ ] A15. `Required` The Unity build has Compression Format set to `Disabled`; builds with Unity gzip or Brotli compression are not supported. [3]
  - Note: YouTube compresses uploaded files itself; a `.wasm` file of about 25 MiB becomes about 7 MiB.
- [ ] A16. `Recommended` Unity assets are not pre-compressed. [2]
- [ ] A17. `Required` Where pre-compression is needed to pass certification, such as for a file over the individual file size limit, it uses ZIP and the loader script decompresses the files manually. [2, 3]
  - Unity: decompressing the files with the Compression Streams API is recommended.
  - Note: with pre-compression, confirm that the game does not take considerably longer to load.
- [ ] A18. `Required` When `.wasm` or `.data` files are zipped, the originals are deleted, the `*.wasm.zip` and `*.data.zip` files are submitted, and `index.html` decompresses them. [3]

### B. Loading and performance

- [ ] B1. `Required` Peak JavaScript heap size never exceeds 512 MB. [1]
  - Note: on iOS, going over this limit is the most common cause of webview crashes. [6]
  - Unity: following Unity's Memory in Unity WebGL documentation is recommended. [2]
- [ ] B2. `Required` The game has no consistently reproducible crashes and never crashes the YouTube app, the YouTube website or other software. [1]
- [ ] B3. `Recommended` The game finishes loading and accepts input in under 5 seconds. [1]
  - Note: the test suite checks that `gameReady` is called within 5 seconds. [7]
- [ ] B4. `Recommended` Long-running tasks are split into smaller pieces. [6]

### C. Browser behavior

- [ ] C1. `Required` The game works in every browser YouTube supports, including Edge, Chrome and Firefox. [1]
  - Note: the Help Center lists Chrome, Safari and Firefox for desktop and mobile web. [8]
- [ ] C2. `Required` The game works in the YouTube app on Android and iOS. [1]
- [ ] C3. `Required` The game makes no external calls, internal analytics included, except to the Google or YouTube APIs that other requirements need. [2, 5]
- [ ] C4. `Required` The game never tries to get around the blocking of external calls. [5]
- [ ] C5. `Required` Script tags created from code carry the page's CSP nonce. [2]
  - Note: the YouTube CSP limits `connect-src` to `'self'`, `blob:` and `data:`, and fonts to self, `data:`, `fonts.googleapis.com` and `fonts.gstatic.com`. [9]
- [ ] C6. `Required` The game reads the clipboard only when the player explicitly pastes. [5]

### D. SDK integration

- [ ] D1. `Required` The Playables SDK script tag `https://www.youtube.com/game_api/v1` loads before any game code. [4, 7, 10]
  - Note: the load order is checked during publishing and by the test suite.
- [ ] D2. `Required` The game never overrides the global `ytgame` variable. [11]
- [ ] D3. `Recommended` `IN_PLAYABLES_ENV` is checked together with a check that `ytgame` exists. [11]
- [ ] D4. `Required` The main Unity scene has a GameObject named `YTGameWrapper` with the `YTGameWrapper.cs` component attached. [3]
- [ ] D5. `Required` In a multi-scene project, `YTGameWrapper` persists across scene loads through `DontDestroyOnLoad` or the `DontDestroyOnSceneChange` toggle, which is on by default. [3]
- [ ] D6. `Required` A custom `index.html` has the 2 extra lines of the Unity wrapper in its Unity creation script. [3]
- [ ] D7. `Recommended` Every `openYTContent` call passes a `contentType`; without it, `VIDEO` is assumed. [11]

### E. Game events

- [ ] E1. `Required` `firstFrameReady` is called when the game renders a loading or splash screen that shows loading is underway. [10]
  - Note: without a `firstFrameReady` call, the game is not shown to users. [11]
- [ ] E2. `Required` `firstFrameReady` is called before `gameReady`. [7, 11]
- [ ] E3. `Required` The game calls `gameReady`, and only when it is ready for input, such as at the main menu, never while a splash or loading screen shows. [10, 11]

### F. Ads

- [ ] F1. `Required` The game shows no ads from off-platform services or third-party ad networks. [12, 13]
- [ ] F2. `Required` A game that uses in-game ads also has them turned on in the monetization settings of the Developer Portal. [12]
  - Note: the portal guide and the monetization page state that the ad types are on by default. [14, 15]
- [ ] F3. `Required` A game with YouTube ads still handles `isAudioEnabled`, `onAudioEnabledChange`, `onPause` and `onResume` correctly. [12]
- [ ] F4. `Required` Rewarded ads are opt-in: the player starts each one with a clear choice, such as a clearly labeled button, and none launches automatically. [12]
  - Note: `requestRewardedAd(id)` is called when the player explicitly asks for the rewarded ad. [15]
- [ ] F5. `Required` The game never encourages or requires the player to click an ad. [12]
- [ ] F6. `Required` Standard gameplay progress is never blocked behind a rewarded ad, and the player always has a clear way to keep playing without one. [12]
- [ ] F7. `Required` Each reward type has its own unique `rewardId` with no user data in it. [11, 15]
- [ ] F8. `Required` `requestInterstitialAd` is never used to reward players; it does not confirm that an ad was shown. [11]
- [ ] F9. `Required` Interstitials show only at natural transitions between 2 different content screens, such as after a level or at game over. [12]
- [ ] F10. `Required` Interstitials never show during active gameplay or while the player is interacting. [12]
- [ ] F11. `Recommended` The game requests an interstitial at every natural break, such as the end of a level, and lets YouTube decide which requests to fill. [3, 16]
- [ ] F12. `Recommended` The game has fallback logic for failed ad requests. [15]

### G. Purchases

- [ ] G1. `Required` The game offers no in-app purchases of any kind through off-platform services and does not monetize through them. [12]
  - Note: Playables monetization covers ad revenue only, and in-app purchases are not available. [13]

### H. Saves and accounts

- [ ] H1. `Required` Saved game data is less than 3 MiB. [1]
  - Note: the SDK reference accepts a `saveData` string of at most 3 MiB. [11]
- [ ] H2. `Recommended` Saved game data is less than 500 KiB. [1]
- [ ] H3. `Required` `saveData` is called when the player makes material progress, such as a level change, that the game leads them to believe is saved. [10]
  - Note: a game designed to start over each session is exempt.
- [ ] H4. `Required` Progress is saved only through `saveData`, with no other save mechanism. [10]
- [ ] H5. `Required` The game awaits `loadData` before it calls `saveData`. [10]
  - Note: `saveData` calls made before `loadData` succeeds are rejected.
- [ ] H6. `Required` The game converts its save to and from the `loadData` and `saveData` string, and every saved string is well-formed UTF-16. [11]
  - Note: `String.isWellFormed()` can check the string.
- [ ] H7. `Required` Cloud saves from previous game versions load without errors or crashes. [10]
- [ ] H8. `Recommended` Player progress in cloud saves carries over across all game versions where the player expects it. [10]
- [ ] H9. `Recommended` The game saves automatically at important milestones. [10]
- [ ] H10. `Recommended` The game saves progress on `onPause`. [10]
  - Note: `onPause` fires for every pause, exit included, and leaves a short window; the final save on exit is best effort and holds 64 KiB or less. [11]
- [ ] H11. `Required` The game never asks for or collects personal information, such as names, ages, locations, usernames or passwords. [5]
- [ ] H12. `Required` The game shows nothing that looks like or works as a login or account creation screen. [5]

### I. Controls

- [ ] I1. `Required` Every interaction works with touch. [17]
- [ ] I2. `Required` Every interaction, menus and core gameplay alike, works with a mouse. [16, 17]
- [ ] I3. `Required` The game never delays or ignores input unintentionally. [17]
- [ ] I4. `Recommended` The game supports keyboard input for directional or text input. [17]
- [ ] I5. `Recommended` Keyboard input covers all gameplay controls and screen navigation. [18]
- [ ] I6. `Required` The game never calls `preventDefault()` on Esc events. [17]
- [ ] I7. `Recommended` Esc closes modals and dialogs, and no action is mapped to a long press of Esc. [17, 18]
- [ ] I8. `Required` A game with haptic feedback offers a toggle to turn it on and off. [17]

### J. Screen and interface

- [ ] J1. `Required` The game is playable in every aspect ratio and adjusts when the viewport changes. [17]
  - Note: the examples to support run from 9:32 to 32:9.
- [ ] J2. `Required` The game never locks device orientation or posture. [17]
- [ ] J3. `Required` Game state and progress survive a window resize. [17]
- [ ] J4. `Recommended` A resize does not restart or refresh the game unless the player can quickly resume from the prior state. [17]
- [ ] J5. `Recommended` The game fills the available viewport. [17]
- [ ] J6. `Required` A game that does not fill the viewport is centered with pillarbox or letterbox padding. [17]
- [ ] J7. `Recommended` The game keeps running and handles resize while the viewport size is zero. [2]
- [ ] J8. `Required` Text and graphics render clearly, never blurry, pixelated or stretched, at every resolution, aspect ratio and pixel density. [17]
- [ ] J9. `Recommended` The UI scales from 360x800 mobile screens to 3840x2560 desktop monitors. [18]
- [ ] J10. `Recommended` The game shows no scrollbars, except for intentional in-game scrolling such as long lists. [18]
- [ ] J11. `Required` UI components have no errors or unexpected behavior. [17]
- [ ] J12. `Required` The game has no exit or quit button. [17]
- [ ] J13. `Required` No icon identical to the Playables close, mute or menu actions sits near those actions. [17]
- [ ] J14. `Required` The game tells the player when there is no more content, such as after the final level. [17, 18]
- [ ] J15. `Recommended` The game makes a best effort to follow WCAG AA. [19]
- [ ] J16. `Recommended` Text under 18 pt, or bold text under 14 pt, has a contrast ratio of at least 4.5:1. [18]
- [ ] J17. `Recommended` All other text has a contrast ratio of at least 3:1. [18]
- [ ] J18. `Recommended` Touch targets are at least 48x48 dp with at least 8 dp between them. [18]
- [ ] J19. `Recommended` Each button state, enabled, disabled, hover, focused and pressed, has its own style. [18]
- [ ] J20. `Recommended` New players get a brief tutorial or onboarding level. [18]

### K. Localization

- [ ] K1. `Required` The game supports English. [20]
- [ ] K2. `Required` The game gets the player's language only from `getLanguage`, never from `navigator.language` or `navigator.languages`. [11, 20]
- [ ] K3. `Required` The language is never stored in the cloud save. [11]

### L. Audio and pause

- [ ] L1. `Required` The game takes its audio state from `isAudioEnabled` and updates it on `onAudioEnabledChange`. [10, 11]
- [ ] L2. `Required` With YouTube mute set, no audio plays and in-game audio controls have no effect. [10]
  - Note: when YouTube mute is not set, in-game audio controls may change the output.
- [ ] L3. `Required` The game respects the system audio setting, the mute button and the device volume control. [10]
- [ ] L4. `Required` Game sound never plays unexpectedly. [10]
- [ ] L5. `Required` Audio works even when the Playable gets focus automatically, without a player interaction. [2]
- [ ] L6. `Recommended` The game shows no overall mute button of its own. [10]
- [ ] L7. `Required` Separate music and sound effect controls, if present, follow all other audio requirements. [10]
  - Note: such controls may be sliders or mute toggles. [18]
- [ ] L8. `Required` All execution pauses on `onPause` and resumes only on `onResume`; a pause stops the game loop, music, interactions, network calls and rendering. [10]
  - Note: after a pause, the game is not guaranteed to resume. [11]
- [ ] L9. `Required` The game pauses only through `onPause` and `onResume`, never through the Page Visibility API or similar web APIs. [10]
- [ ] L10. `Recommended` The paused state is labeled "paused" and has a clear button to resume. [18]
- [ ] L11. `Recommended` While the game runs in the background, frame updates are managed with `setTimeout`. [2]
  - Unity: enable `Run in Background` in the Player Settings to verify background frame management.

### M. Social features

- [ ] M1. `Required` The game shows no in-game sharing prompts. [17]
- [ ] M2. `Required` A game that uses `sendScore` sends a best score that matches the best score in the save. [10]
- [ ] M3. `Required` Scores sent with `sendScore` are integers no larger than the maximum safe integer. [7, 11]
- [ ] M4. `Required` The score sent with `sendScore` measures 1 consistent dimension of progress. [11]
- [ ] M5. `Recommended` Any in-game high score UI matches the score sent with `sendScore`. [11]

### N. Content

- [ ] N1. `Required` Content follows the YouTube Community Guidelines. [21]
- [ ] N2. `Required` Content suits a general audience aged 13 and older and is not made for or aimed at kids. [21]
- [ ] N3. `Required` Content is original, authorized or properly licensed, with third-party rights cleared and no trademark, trade dress or copyright infringement. [21]
- [ ] N4. `Required` All music rights for distribution are in place. [21]
- [ ] N5. `Required` Personality rights, such as name and likeness, are secured for distribution. [21]
- [ ] N6. `Required` The Playable is not a duplicate of, or substantially identical to, an existing Playable. [21]
- [ ] N7. `Required` A game built from a commercially licensed template is significantly modified. [16]
- [ ] N8. `Required` Rewards and items have no real-world monetary value, such as cash payouts or cryptocurrency, and cannot be transferred or traded on a secondary market. [12]
- [ ] N9. `Required` With monetization on, the title, description and imagery follow the YouTube advertiser-friendly content guidelines. [12]
- [ ] N10. `Required` The game shows no additional user agreement. [17]
- [ ] N11. `Required` The game and the developer follow the Google Privacy Policy. [5]

### O. Links and branding

- [ ] O1. `Required` The game shows no clickable links to external content, such as other sites or games. [17]
- [ ] O2. `Required` The game shows nothing that looks like or works as a QR code. [5]

### P. Store page

- [ ] P1. `Required` All required metadata fields are filled in the Developer Portal, including title, description, genre, publisher and developer information. [14, 17]
- [ ] P2. `Required` A thumbnail is uploaded in each aspect ratio the design requirements set. [14, 17]
- [ ] P3. `Required` Thumbnails, title and description contain no branding or logos. [17]
- [ ] P4. `Required` Title, thumbnail and description never mislead players about what the Playable is. [21]
- [ ] P5. `Required` Accessibility tags accurately represent the game's functions and content. [19]
- [ ] P6. `Recommended` The listing has Accessible Games Initiative accessibility tags. [19]

### Q. Submission and review

- [ ] Q1. `Required` The Playable complies with the YouTube Developer Terms of Service. [21]
- [ ] Q2. `Required` Developer Portal access uses an account with channel manager permission on a channel onboarded to Playables. [14]
- [ ] Q3. `Required` The bundle is uploaded as a ZIP file with its entry point selected. [14]
- [ ] Q4. `Required` The game has an IARC age rating before it is submitted for review. [14]
  - Note: an existing IARC rating is reused only if the Playables version changes no monetization, interactive features or disclosed content.
- [ ] Q5. `Required` Development and staging links from certification are not shared outside certification testing. [21]

### R. Testing

- [ ] R1. `Recommended` The SDK integration is validated with the Playables Test Suite before submission. [22]
  - Note: the SDK does nothing when the game is served locally. [4]
- [ ] R2. `Recommended` In the portal Test step, the game is previewed and the checklist there is worked through. [14]
- [ ] R3. `Recommended` The release is tested on desktop web, mobile web, YouTube for Android and YouTube for iOS. [14]
- [ ] R4. `Recommended` The bundle gets a first check of file sizes, total size and file names with the Playables bundle analyzer. [1]
- [ ] R5. `Recommended` Local testing overrides the `index.html` headers with the YouTube CSP. [9]

### Good to know

- Every Playable is reviewed before its public launch, and every update, metadata and thumbnail changes included, is reviewed again. [16, 22]
- A Playable that fails any mandatory requirement is not published; meeting advised requirements helps its visibility. [22]
- YouTube plans to make the current EXPECT items mandatory in the next version of the requirements. [22]
- The review also weighs the creator's history on YouTube and the performance of past Playables. [22]
- Only the English versions of the requirements are definitive. [22]
- Developer access is at an early access stage and is requested through an interest form; the Developer Portal is an invitation-only private preview. [14, 23]
- Publishing in the portal has 4 steps: Details, Test, Age rating, and Review and publish. [14]
- The contact email given in the age rating step is shared with IARC and rating authorities. [14]
- A game in review cannot be changed until the review is cancelled; a channel can have up to 10 games in review and 200 games in total. [14, 16]
- A Changes needed result means fixing the listed issues, updating the Details step and resubmitting. [14]
- Release steps are arranged with the Partner Manager, and a published Playable may get limited access, staged rollouts or automated adjustments. [16, 22]
- Pre-roll ads show while the game loads, need no integration and cannot be turned off. [14, 15]
- Interstitial and rewarded ads show only if the game uses the SDK ad functions, and each can be turned off in the Details step. [14]
- Ads run only in the YouTube app on Android and iOS, for a subset of users in eligible regions; Premium members and vertical livestreams get none. [13, 15, 16]
- A failed monetization review turns ads off until the game is fixed and resubmitted, and policy violations can suspend monetization and withhold earnings. [12, 13, 14]
- Monetization needs 500 channel subscribers and 100,000 play hours in the last 365 days; channels in the expanded YouTube Partner Program with a published Playable skip the play hours. [13]
- The Monetization page describes revenue sharing as a pilot with a select number of Playable creators. [15]
- Developers receive 55% of net ad revenue from their Playables, and the share is not negotiable. [13]
- Payouts go through AdSense in the monthly cycle once the balance reaches 100 USD, and need the Playables Monetization Addendum and an active AdSense account, which requires an age of 18 or older or a guardian. [13]
- During the beta, revenue reports per game are shared monthly. [13]
- Playables run in YouTube for Android 20.46 or higher on Android S and above, or on Android O to R only on 64-bit or high-memory 32-bit devices. [8]
- Playables run in YouTube for iOS 20.44 or higher on iOS 14 and above. [8]
- The crash rate counts plays in the YouTube app on Android and iOS only, and retention and crash analytics are in the Analytics tab of the Developer Portal. [6, 16]
- Total code size or complexity is limited to what YouTube's tooling can scan. [5]
- Proper lazy loading may get the overall file size limits waived in certification. [3]
- Progress syncs across devices where the player is logged in to YouTube; each game has 1 save file, and the best score is stored separately. [8]
- Playables are live in over 100 countries and regions. [23]

### Not documented

- Thumbnail pixel sizes and metadata character limits.
- Terms of the Playables Monetization Addendum, such as net revenue deductions and payment terms.
- Review duration.

### Sources

1. [Stability and performance requirements](https://developers.google.com/youtube/gaming/playables/certification/requirements_stability)
2. [Certification FAQ](https://developers.google.com/youtube/gaming/playables/support/certification_faq)
3. [Unity wrapper](https://developers.google.com/youtube/gaming/playables/samples/unity_wrapper)
4. [Get started with the Playables SDK](https://developers.google.com/youtube/gaming/playables/reference/getting_started)
5. [Privacy and data requirements](https://developers.google.com/youtube/gaming/playables/certification/requirements_privacydata)
6. [Understanding crash reasons](https://developers.google.com/youtube/gaming/playables/developer_portal/crash_reasons)
7. [Playables SDK test suite](https://developers.google.com/youtube/gaming/playables/test_suite)
8. [Playables on YouTube (Help Center)](https://support.google.com/youtube/answer/14328604?hl=en)
9. [Test suite guide](https://developers.google.com/youtube/gaming/playables/reference/test_suite_guide)
10. [Integration requirements](https://developers.google.com/youtube/gaming/playables/certification/requirements_integration)
11. [Playables SDK reference](https://developers.google.com/youtube/gaming/playables/reference/sdk)
12. [Monetization requirements](https://developers.google.com/youtube/gaming/playables/certification/requirements_monetization)
13. [Monetization FAQ](https://developers.google.com/youtube/gaming/playables/support/monetization_faq)
14. [Playables Developer Portal guide](https://developers.google.com/youtube/gaming/playables/developer_portal)
15. [Monetization](https://developers.google.com/youtube/gaming/playables/reference/monetization)
16. [Playables FAQ](https://developers.google.com/youtube/gaming/playables/support/faq)
17. [Design requirements](https://developers.google.com/youtube/gaming/playables/certification/requirements_design)
18. [Design best practices](https://developers.google.com/youtube/gaming/playables/certification/best_practices_design)
19. [Accessibility requirements](https://developers.google.com/youtube/gaming/playables/certification/requirements_accessibility)
20. [Internationalization and localization requirements](https://developers.google.com/youtube/gaming/playables/certification/requirements_i18n_l10n)
21. [Trust and Safety requirements](https://developers.google.com/youtube/gaming/playables/certification/requirements_trustsafety)
22. [Playables certification overview](https://developers.google.com/youtube/gaming/playables/certification/requirements)
23. [YouTube Playables overview](https://developers.google.com/youtube/gaming/playables)
