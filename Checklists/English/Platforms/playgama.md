### Playgama Checklist

Requirements of Playgama for a Unity WebGL game published through the Playgama Bridge SDK on the Playgama portal and its partner platforms; rules of single partner platforms are left out. Use it together with the common checklist.

Checked on 2026-12-19.

### A. Build

- [ ] A1. `Required` The total size of all game files in the uploaded archive is 300 MB or less. [1]
- [ ] A2. `Required` Memory use peaks below 2 GB while the game starts; the automatic build check refuses an archive above it. [1]
- [ ] A3. `Required` `index.html` is at the root of the archive, and file and folder names use Latin characters only. [1]
- [ ] A4. `Required` `playgama-bridge-config.json` ships in the archive next to `index.html`; a missing, unreachable or invalid config fails the automatic build check. [2]
  - Unity: place the file at `WebGLTemplates/Bridge/playgama-bridge-config.json`. [3]
- [ ] A5. `Required` The Unity build uses the Bridge WebGL Template. [4]
- [ ] A6. `Required` Decompression Fallback is enabled in the Unity WebGL build settings. [5]
- [ ] A7. `Required` The game loads no external resources; everything ships inside the archive. [1]
- [ ] A8. `Required` Video files ship inside the archive; no YouTube or similar embedded player, and the player cannot leave the game through the video player. [1]

### B. Loading and performance

- [ ] B1. `Recommended` The initial download aims for under 5 MB and is under 20 MB at most. [6]
  - Note: the performance targets in this section are guidelines, not moderation limits.
- [ ] B2. `Recommended` The first playable frame appears in under 5 seconds, and never after more than 10 seconds. [6]
- [ ] B3. `Recommended` On mobile, memory use stays under 300-500 MB. [6]
- [ ] B4. `Recommended` The game holds a stable 60 FPS on mid-range devices and never drops below 30 FPS. [6]
- [ ] B5. `Recommended` The build is served compressed with Brotli or gzip, with no source maps, debug builds, unused fonts or editor-only assets. [6]
- [ ] B6. `Recommended` On mobile, textures are 2048 px or less, and WebGL textures use GPU-compressed formats. [6]
- [ ] B7. `Recommended` The frame rate is capped at 60 on high-refresh phones. [6]
- [ ] B8. `Recommended` Physics and animation run at the same speed at 60, 120 and 144 Hz. [6]
- [ ] B9. `Recommended` The frame loop allocates no objects. [6]
- [ ] B10. `Recommended` Textures, audio buffers and scenes the player has left are released, and memory is watched over a long session. [6]
- [ ] B11. `Recommended` A lost WebGL context is handled: resources are restored, or at least a tap-to-reload screen shows. [6]
- [ ] B12. `Recommended` The loading bar shows real progress that matches the actual download. [7]
- [ ] B13. `Recommended` Loading shows one short studio logo at most, with no chain of logos and no unskippable intro. [7]
- [ ] B14. `Recommended` The player reaches gameplay from the loading screen in one click at most, ideally none. [7]

### C. Browser behavior

- [ ] C1. `Required` The game runs in current Chrome, Firefox, Opera, Safari and Edge on Windows, macOS, Android and iOS. [1]
  - Note: WebGL games need WebGL hardware acceleration enabled in the browser. [8]
- [ ] C2. `Required` No technical messages, errors, crashes or freezes appear, including on rotation, long press, minimizing, ads and history navigation. [1]
- [ ] C3. `Required` When mobile devices are declared, the game shows no WebGL or engine warning at startup, such as a notice that mobile is not supported. [1]
- [ ] C4. `Required` The game has no technical means of limiting its operation by the URL it is opened from. [1]

### D. SDK integration

- [ ] D1. `Required` The game integrates the current version of the Playgama Bridge SDK as Playgama documents it, even when it shows no ads. [1, 9, 10]
  - Unity: install Bridge from the git URL `https://github.com/playgama/bridge-unity.git`. [4]
- [ ] D2. `Required` Every step of the Bridge SDK Required steps list is implemented. [1]
  - Note: other Bridge modules are not needed to pass moderation. [2]
- [ ] D3. `Required` The SDK script is the first script in the head of `index.html`, not async, and initialization finishes before the engine and assets load. [2]
  - Unity: the Unity package initializes Bridge automatically while the game loads. [4]
- [ ] D4. `Required` No SDK API is called before initialization finishes. [2]
- [ ] D5. `Required` The `PlaygamaBridge` GameObject in Unity carries no components of the game. [4]
- [ ] D6. `Required` Features the platform does not support are hidden per their SDK flags: rewarded buttons, store, leaderboard, sign-in buttons and outside links. [2, 11]
- [ ] D7. `Recommended` `isExternalCallsSupported` is checked before the game relies on any external HTTP service. [12]

### E. Game events

- [ ] E1. `Required` `game_ready` is sent when the first playable frame is ready and interactive, never while a loading screen shows. [2, 11, 12]
  - Unity: send it with `Bridge.platform.SendMessage(PlatformMessage.GameReady)`.
- [ ] E2. `Required` The game uses no external analytics such as Google Analytics (GA4); analytics go through the Bridge analytics module. [1]
- [ ] E3. `Recommended` The game also sends lifecycle messages such as `level_started` and `level_completed`. [12]
- [ ] E4. `Recommended` Heavy content loaded after `game_ready` is wrapped in `in_game_loading_started` and `in_game_loading_stopped`. [7]
  - Note: Bridge relays the `in_game_loading` messages to the `crazy_games` platform only. [12]

### F. Ads

- [ ] F1. `Required` No ads from third-party advertisers appear, static images and text included; ads show only through the Playgama Bridge. [13]
  - Note: under the developer terms, ads not integrated through the SDK void compensation. [10]
- [ ] F2. `Required` The game shows interstitial ads through the Bridge at natural breakpoints. [11, 13, 14]
  - Unity: request one with `Bridge.advertisement.ShowInterstitial(placement)`. [15]
- [ ] F3. `Required` Ads show at logical pauses, such as between levels, after the game ends or after pressing pause, and never interrupt active gameplay. [13]
  - Note: the game may skip ad pauses where an ad gets in the way, such as the tutorial or the first short levels. [2]
- [ ] F4. `Required` The game sets no own cooldown or time limit on interstitials and keeps the SDK delay at platform defaults; a call that comes too early is skipped. [2, 11, 15]
  - Note: the SDK default minimum interval is 60 seconds; the monetization guide says the platform sets the interval, typically 120-240 seconds. [16]
- [ ] F5. `Recommended` The game calls an interstitial at every suitable pause, with no counter such as every third level. [16]
- [ ] F6. `Recommended` `isInterstitialSupported` is checked before interstitial-related UI or logic shows. [15]
- [ ] F7. `Required` An ad block never appears under the finger or cursor on top of an element the player wants to use. [13]
- [ ] F8. `Required` Every ad block has the same orientation as the game. [13]
- [ ] F9. `Required` When an ad fails to load or ads are unavailable, the game continues normally. [13]
- [ ] F10. `Recommended` Rewarded ads are integrated. [17]
- [ ] F11. `Required` A rewarded ad starts only from a player tap on a button whose text says an ad will show and names the reward. [11, 13, 17]
- [ ] F12. `Required` The player can always decline a rewarded offer and keep playing. [13, 16]
- [ ] F13. `Required` The reward is an additional bonus and is never needed to continue the game. [13]
  - Note: allowed rewards include boosters, extra actions, hints, a level skip, bonus levels and a doubled level reward.
- [ ] F14. `Required` A rescue reward, such as an extra life, revive, continue, moves or time, is offered at most once per attempt. [13]
- [ ] F15. `Required` The reward is granted only in the `rewarded` state after the ad is watched to the end, never on `closed`, cancel or failure, and matches the button. [2, 13, 17]
  - Unity: request one with `Bridge.advertisement.ShowRewarded(placement)`.
- [ ] F16. `Required` Banners, if used, are only Bridge sticky and advanced banners; custom RTB and full-screen banners are not used. [13]
  - Note: Bridge banners are not supported on the playgama platform. [18]
- [ ] F17. `Required` Banners never cover interactive game elements. [13]
- [ ] F18. `Recommended` Banners show on idle screens the player stays on for a few seconds, such as menu, lobby, pause or results, and are hidden during active gameplay. [16, 18]
- [ ] F19. `Recommended` A screen shows one banner at most. [16]
- [ ] F20. `Recommended` A banner refreshes at most once every 90 seconds. [16]
- [ ] F21. `Recommended` `isBannerSupported` is checked before banner space is reserved, and banner areas are hidden where banners are unsupported. [18]

### G. Purchases (If used)

- [ ] G1. `Required` Payments go only through the Bridge payments module, with no other external purchases. [13]
- [ ] G2. `Required` Where payments are unsupported, the purchase UI is hidden or replaced by a fallback without payments. [19]
  - Note: the Payments page lists 10 platforms with payments, playgama included; the in-game purchases guide names only Playgama, Yandex, MSN, Samsung and Facebook. [19, 21]
- [ ] G3. `Required` Product IDs are in the config, and prices, titles and descriptions are entered in each platform dashboard under the same IDs. [19]
- [ ] G4. `Required` Product IDs use only letters, digits and underscores, with no spaces or hyphens. [20]
- [ ] G5. `Required` On Playgama, the in-app purchases box is checked and `product_id`, a price in USD and the type are filled in the submission form. [21]
- [ ] G6. `Required` Prices show in the platform currency as the product catalog gives them, and the catalog loads before the store shows. [13, 19]
  - Note: on Playgama.com prices are in Gam, with a baseline of 1 Gam equal to 0.1 USD. [20]
  - Unity: load the catalog with `Bridge.payments.GetCatalog(callback)`.
- [ ] G7. `Required` A purchase starts only from a direct player action such as a buy button. [19]
  - Unity: buy with `Bridge.payments.Purchase(id, options, callback)`.
- [ ] G8. `Required` An item is granted only after a successful purchase, with nothing on cancel or failure. [13]
- [ ] G9. `Required` A consumable is consumed with `consumePurchase` right after its item is granted; permanent products are never consumed. [13, 19]
  - Unity: consume with `Bridge.payments.ConsumePurchase(id, callback)`.
- [ ] G10. `Required` At every launch the game checks purchases, grants paid but unprocessed items and consumes the consumable ones. [2, 13, 19]
  - Unity: list owned purchases with `Bridge.payments.GetPurchases(callback)`.
- [ ] G11. `Required` Permanent purchases are restored at every launch and cannot be bought twice. [13]
- [ ] G12. `Recommended` The new state is saved through Bridge storage right after a purchase. [21]
- [ ] G13. `Recommended` Purchase data is verified on a backend before valuable items are granted. [19]
  - Note: Playgama API verification supports only the playgama, msn and microsoft_store platforms.
- [ ] G14. `Recommended` Payments are enabled only after ads, storage and the core game loop are stable. [19]
- [ ] G15. `Recommended` Price points stay low, between 0.99 and 4.99 USD. [16]
- [ ] G16. `Recommended` A remove-ads purchase turns off interstitials and banners but keeps rewarded ads available. [16]
- [ ] G17. `Recommended` A starter pack is offered after the first session, not on the first screen. [16]

### H. Saves and accounts

- [ ] H1. `Required` Progress is saved only through Bridge storage, never in localStorage, sessionStorage, IndexedDB, cookies, PlayerPrefs or local files. [22, 23]
  - Note: Bridge picks the storage location per platform, cloud saves included, with no game configuration.
  - Unity: load with `Bridge.storage.Get(keys, callback)` and save with `Bridge.storage.Set(data, callback)`.
- [ ] H2. `Required` Story or level progress is saved; endless and high-score games save the best score. [22]
- [ ] H3. `Required` Progress survives a page reload, a device rotation and an ad. [22]
- [ ] H4. `Required` At startup all keys are read in one `storage.get` call, and state is restored before gameplay shows. [2]
- [ ] H5. `Required` Missing keys return null, so the game supplies defaults and treats missing or unreadable data as a new player. [23, 24]
- [ ] H6. `Required` Writes happen only on meaningful progress changes, with all changed keys in one call, never every frame, second or tap. [2, 11, 24]
  - Note: fast-changing state stays in memory and is saved on a timer of tens of seconds.
- [ ] H7. `Recommended` The game saves before an ad, before a purchase and when the page is hidden. [24]
- [ ] H8. `Recommended` Saves carry a version, and old data is migrated on load. [24]
- [ ] H9. `Required` Launching and using the game needs no registration or sign-in on external services. [1]
- [ ] H10. `Required` The game never forces sign-in or prompts it automatically at launch. [1]
- [ ] H11. `Required` A game with sign-in has a working sign-in, and the player still gets into the game when sign-in fails or hangs. [1]
- [ ] H12. `Recommended` Platform authorization starts from a direct player action, such as a login button, before account-only features are enabled. [25]
- [ ] H13. `Required` If the game handles user data, it gets explicit user permission; a privacy policy and license agreement may be added as text. [26]

### I. Controls

- [ ] I1. `Required` Every game is playable on desktop devices. [1]
- [ ] I2. `Required` On desktop, the game is fully controlled by keyboard, mouse or both. [1]
- [ ] I3. `Required` The game does not use the Esc key. [1]
- [ ] I4. `Required` On desktop, no on-screen touch controls such as a virtual joystick show. [1]
- [ ] I5. `Required` The control scheme follows `device.type`, not the screen width; a tablet in landscape gets touch controls. [1]
  - Note: `device.type` returns mobile, tablet, desktop or tv. [27]
- [ ] I6. `Required` When mobile is also supported, both control schemes work. [1]
- [ ] I7. `Required` A captured cursor is released on every pause, menu, end screen and ad, and recaptured by a click on the game field. [1]
- [ ] I8. `Required` On mobile, the game is fully controlled by gestures, and touch responds reliably. [1]
- [ ] I9. `Required` On mobile, tapping a data entry field opens the on-screen keyboard. [1]
- [ ] I10. `Required` When mobile devices are declared, a long press on the game field selects no text and opens no context menu or iOS magnifier. [1]
- [ ] I11. `Required` On mobile, no keyboard or mouse hints show; tutorials and tips name touch actions. [1]
- [ ] I12. `Required` The game is playable with one hand and stays on the main scene without extra scrolling or swiping; large-field genres may move the field inside the game. [1]
- [ ] I13. `Recommended` Keys are read by physical position (`KeyboardEvent.code`), so controls work on AZERTY and other layouts. [28]
- [ ] I14. `Recommended` No control is bound to browser or system shortcuts such as Ctrl/Cmd+W, Ctrl/Cmd+R, F5 or F11. [28]
- [ ] I15. `Recommended` Arrow keys, Space and the mouse wheel never scroll the page around the game. [28]
- [ ] I16. `Recommended` On-screen buttons and joysticks are at least about 44x44 CSS pixels. [28]
- [ ] I17. `Recommended` Touch controls respond on the first tap with no delay or double-tap zoom, and the canvas has `touch-action: none`. [28]
- [ ] I18. `Recommended` Input stops while paused or during an ad, and held keys and touches are cleared on resume. [28]

### J. Screen and interface

- [ ] J1. `Required` When mobile is declared, the game runs in full-screen mode during gameplay or startup. [1]
- [ ] J2. `Required` The game fills the available area, sticky banners excluded, at every supported size and orientation without deforming or stretching. [1]
- [ ] J3. `Required` The game fills a square 1:1 window: no empty bars, and no element overlaps another or is cut off. [1]
  - Note: the QA Tool runs the game in the Bridge environment at preset sizes, 1:1 included. [29]
- [ ] J4. `Required` The active field stays within the screen, and no element is cut off. [1]
- [ ] J5. `Required` Elements and texts never overlap at any supported size, aspect ratio and orientation, the smallest phone screens included. [1]
- [ ] J6. `Required` Text stays readable at every screen size. [1]
- [ ] J7. `Required` The browser page does not scroll; scrolling inside the game is allowed. [1]
- [ ] J8. `Required` Every pop-up window has a cross or button that closes it. [1]
- [ ] J9. `Required` A system video player called by the game never appears in any browser. [1]
- [ ] J10. `Recommended` Orientation is not locked from code. [29]
- [ ] J11. `Recommended` UI stays inside `device.safeArea`, with no hard-coded offsets for particular phones. [29]
  - Note: of the engine plugins, only the Unity one wraps the safe area. [27]
- [ ] J12. `Recommended` Letterboxing fills spare space with a styled game background, never plain black or white bars. [29]
- [ ] J13. `Recommended` The Unity WebGL canvas matches its container, and the Canvas Scaler uses Scale With Screen Size with Match about 0.5. [29]
- [ ] J14. `Recommended` The game does not depend on the Fullscreen API; the platform provides full screen where it can. [29]
- [ ] J15. `Required` Controls and the goal are taught through a tutorial or onboarding, not a wall of text. [22]
- [ ] J16. `Recommended` The core mechanic is taught through play in the first 30-60 seconds. [7]
- [ ] J17. `Recommended` Returning players can skip the tutorial, and it never replays after a reload. [7]
- [ ] J18. `Recommended` The game asks for no name, sign-in or option choice before play. [7]
- [ ] J19. `Required` The title shown in the game matches the title in the publication request. [22]
- [ ] J20. `Required` The interface is designed for the game, with no emoji in place of icons and no default generated template look. [26]

### K. Localization

- [ ] K1. `Required` The game has English localization, used as the default and fallback language. [22]
- [ ] K2. `Required` The language comes only from Bridge `platform.language`, read once after initialization, never from the browser, OS or location. [2, 22]
  - Note: when the platform gives no language, Bridge itself falls back to the browser language. [12]
- [ ] K3. `Required` All in-game text is translated into every language declared in the publication request. [22]
- [ ] K4. `Required` A language selector, if present, shows flags or native language names and opens from a universal icon such as a gear or globe. [22]

### L. Audio and pause

- [ ] L1. `Required` The game is never fully silent: it has background music and sound effects for actions and the interface. [22]
- [ ] L2. `Required` Sound is recorded or produced and ships as compressed ogg or mp3 files, never WAV; sound synthesized in code is not accepted. [22, 30]
- [ ] L3. `Required` The game has a mute button. [22]
- [ ] L4. `Recommended` The mute button is on the main menu and in the pause menu, and its state survives a reload. [30]
- [ ] L5. `Recommended` Every gameplay screen has a pause button, a way home and a mute button. [28]
- [ ] L6. `Required` At startup the game applies `platform.isAudioEnabled` and stays muted when it is false, then handles audio and pause events all session. [12, 22]
  - Unity: react to platform audio changes through `Bridge.platform.audioStateChanged`.
- [ ] L7. `Required` When the platform mutes the game, it stays silent, also after a page reload. [22]
- [ ] L8. `Required` Gameplay, timers and audio pause while `isPaused` is true. [12]
  - Unity: listen for host pause and resume through `Bridge.platform.pauseStateChanged`.
- [ ] L9. `Required` Sound stops when the tab is switched or the page is minimized or hidden, and the game resumes correctly without losing progress. [2, 22]
- [ ] L10. `Required` Sound and gameplay pause during a full-screen interstitial or rewarded ad, ads the platform starts itself included. [13, 15, 16]
- [ ] L11. `Required` After a full-screen ad, the game continues where it was. [13]
- [ ] L12. `Recommended` At game start `interstitialState` is checked, and the game mutes and pauses at once if an interstitial is open. [15]
- [ ] L13. `Required` When the browser releases the cursor because the player pressed Esc, the game pauses. [1]
- [ ] L14. `Recommended` One volume controller combines all mute reasons: player, platform mute, pause, ad and hidden page. [30]
- [ ] L15. `Recommended` On iOS the audio context is resumed when the page becomes visible again. [30]
- [ ] L16. `Recommended` Music loads after `game_ready`, so the player never waits for the soundtrack. [30]

### M. Multiplayer (If used)

- [ ] M1. `Required` Text players write for others, such as chat and nicknames, is filtered for obscene words in every supported language, and the filter cannot be turned off. [26]
- [ ] M2. `Recommended` Player-generated content is actively monitored. [10]
  - Note: under the developer terms, the developer is liable for player-generated content.

### N. Content

- [ ] N1. `Required` The game can be played through: levels can be completed, and nothing gets stuck. [1]
- [ ] N2. `Required` The game has game progress, engagement mechanics or a plot. [22]
- [ ] N3. `Required` The game has increasing difficulty and a clear storyline or setting. [22]
- [ ] N4. `Required` The game feels finished, with matching sound, a clear goal, progress and win or lose outcomes; silent games and placeholder beeps fail. [26]
- [ ] N5. `Recommended` The game offers at least 10 minutes of distinct gameplay. [7]
- [ ] N6. `Required` The game has its own visual style; plain shapes, unedited AI images and stock assets used as-is do not qualify. [26]
- [ ] N7. `Required` The game brings something of its own; a known template with only new colors or a new name fails. [26]
- [ ] N8. `Required` AI-generated assets are allowed, but a low-quality game built wholly with generative AI is rejected. [26]
  - Note: the originality and generative AI items are checked when a game is first published.
- [ ] N9. `Required` The game is not a full or partial copy of another catalog game and does not duplicate another game of the same developer. [26]
- [ ] N10. `Required` A sequel counts as a separate game only with completely redesigned graphics and mechanics; otherwise the previous game is updated. [26]
  - Note: a game reworked to meet the originality rules may be uploaded as a new game, ideally with the old version taken down.
- [ ] N11. `Required` All materials are owned by the creator and submitted by the creator or an authorized distributor. [26]
- [ ] N12. `Required` The title and gameplay use no one else's copyrighted names, logos, music or characters. [26]
- [ ] N13. `Required` The game does not pose as an official product of an external app or brand and does not use unrelated brands to attract players. [26]
- [ ] N14. `Required` The game offers no real-money winnings or withdrawals and no prizes other than internal values. [13]
- [ ] N15. `Required` The game is not an online store, gambling game or online lottery, and has no casino simulation with purchases or simulated trading of stocks, forex or crypto. [13, 26]
- [ ] N16. `Required` No realistic scenes of violence or abuse toward people, children or animals. [26]
- [ ] N17. `Required` No images of or references to politics, political figures, conflicts or wars. [26]
- [ ] N18. `Required` No images of or references to religion, religious figures or religious attributes. [26]
- [ ] N19. `Required` No predictions about the player's life, health or death. [26]
- [ ] N20. `Required` No erotic or pornographic material and no references to sexual acts. [26]
- [ ] N21. `Required` No insults or incitement of hatred based on gender, nationality or religion, and no promotion of fascism. [26]
- [ ] N22. `Required` No obscene language or vulgar expressions. [26]
- [ ] N23. `Required` No descriptions of suicide methods and no incitement to suicide. [26]
- [ ] N24. `Required` No misleading content that leads to illegal actions or promotes crime. [26]
- [ ] N25. `Required` No extremist materials and no content that violates the laws of other countries. [26]

### O. Links and branding

- [ ] O1. `Required` Links to social networks or third-party sites show only when `platform.isExternalLinksAllowed` is true and are hidden otherwise. [1]
  - Note: Bridge lists the playgama platform among those that do not support `isExternalLinksAllowed`. [12]

### P. Store page

- [ ] P1. `Required` All three cover slots are filled, with images of exactly 800x800 (square), 1080x1920 (portrait) and 1920x1080 (landscape), before publishing for qualification. [31]
  - Note: the Submitting a game page calls media optional. [32]
- [ ] P2. `Required` Screenshots are PNG or JPEG files of up to 10 MB each, in any number. [31]
- [ ] P3. `Required` The form holds one MP4 trailer of up to 100 MiB; a new trailer replaces the previous one. [31]
- [ ] P4. `Recommended` The page has three or more screenshots of real play and a short horizontal trailer. [31]
- [ ] P5. `Required` The description states the main idea, genre and uniqueness in at least 100 characters. [31, 32]
- [ ] P6. `Required` The How to play field gives rules, controls and objectives in at least 100 characters. [31, 32]
- [ ] P7. `Required` A category chosen by the core mechanic is saved in the form before publication for qualification or submission. [31]
- [ ] P8. `Recommended` The catalog title is a short name of 2-4 words matching the in-game title. [32]
- [ ] P9. `Required` The title is in English with no non-Latin letters; publication for qualification and submission refuse any other title. [31]

### Q. Submission and review

- [ ] Q1. `Required` Every uploaded archive meets all requirements, for a first build, an update or a game in qualification, including items added since its last upload. [33]
- [ ] Q2. `Required` A build is published for qualification or submitted to moderation only after the automatic build check reports PASSED. [31]
- [ ] Q3. `Required` Every feature declared in the publication request, such as leaderboards, purchases or multiplayer, is in the game, easy to find and works; no absent feature is declared. [1, 32]
- [ ] Q4. `Required` With mobile devices declared, a single-orientation game selects that orientation in the draft, and an iOS or Android game declares at least one orientation. [1, 31]
  - Note: in the unsupported orientation the platform shows its own rotate placeholder, so the game builds none. [29]
- [ ] Q5. `Required` Game updates reach Playgama no later than any other third party. [10]
- [ ] Q6. `Required` An individual developer is of the legal age of majority. [10]
- [ ] Q7. `Recommended` A game meant for a partner platform also meets the requirements Playgama lists for that partner. [34]

### R. Testing

- [ ] R1. `Recommended` The game is tested in the QA Tool through Test Game before Submit Game. [32]
  - Note: QA Tool purchases are test transactions with no real charge. [20]
- [ ] R2. `Recommended` The game is profiled on a real mid-range Android phone and an iPhone, not only on desktop. [6]

### Good to know

- Playgama accepts HTML5 games for desktop and mobile, added by uploading a ZIP archive through the upload form. [8, 32]
- Publishing on Playgama usually takes 1-5 business days per the submission page and 3-5 per the moderation FAQ; partner platforms take up to 2 weeks. [32, 35]
- Applications are checked in the order of submission; for a first game, moderation contacts the developer within a few days in a chat. [32, 35]
- Publishing for qualification skips moderation, but the Playgama catalog is reached only through moderation. [33]
- A new archive after publishing passes moderation again, and the old version stays live until then. [8]
- Supported devices filter the catalog: a game marked only Mobile iOS is hidden from Android users. [32]
- Requirements apply on Playgama and partner portals; partners can be excluded in the Distribution list. [32, 33]
- No accounts on partner sites are needed; Playgama creates partner IDs such as the GameDistribution one and adds them to the build. [8]
- Partners include Xiaomi, Facebook, Playhop/Yandex, GameDistribution, Telegram, Y8, Lagged and MSN, with a monthly reach of 450M+. [36]
- MSN publishes only 2-4 games from each of its partners a month, and Samsung only 5; publishing to TikTok is paused. [34]
- The Bridge decides when an interstitial shows, including the delay before the first ad and the interval. [2, 36]
- Repeated non-compliant submissions can restrict the account for 7 or 28 calendar days. [10]
- Publishing on Playgama and partner platforms is free. [9]
- Partner-site revenue: up to 1,000 USD of monthly Net Revenue pays 70%; 1,000-3,000 USD pays 700 USD plus 80% above 1,000 USD. [9]
- Partner-site revenue over 3,000 USD pays 2,300 USD plus 90% above 3,000 USD. [9]
- Games played on Playgama and its iframe partner network earn 50%; YouTube Playables Net Revenue pays 75%, outside the tiers. [9, 10]
- Payments are due 60 business days after advertisers and platforms pay Playgama in full, based on developer invoices, in USD unless agreed otherwise. [10]
- The payout threshold is 100 USD; smaller monthly amounts carry over, and a balance under 100 USD is forfeited on termination. [9, 10]
- Payouts go to a bank account in any country, or in cryptocurrency on request; payments to individuals depend on country and jurisdiction. [9]
- The developer keeps all rights and grants Playgama a sublicense for partner publishing. [36]

### Not documented

- Field-level validation of the upload console and publication form beyond the limits listed in this checklist.
- A hard limit on initial download size or loading time; only guideline targets are published.

### Sources

1. [Technical Requirements](https://wiki.playgama.com/playgama/game-requirements/technical-requirements.md)
2. [Bridge SDK API and required steps](https://wiki.playgama.com/playgama/bridge-sdk/api)
3. [Bridge SDK Config file](https://wiki.playgama.com/playgama/bridge-sdk/config.md)
4. [Bridge SDK Setup](https://wiki.playgama.com/playgama/bridge-sdk/setup.md)
5. [Engine-Specific Requirements](https://wiki.playgama.com/playgama/game-requirements/engine-specific-requirements.md)
6. [Performance and optimization guide](https://wiki.playgama.com/playgama/guides/performance-and-optimization.md)
7. [Loading and first session guide](https://wiki.playgama.com/playgama/guides/game-development/first-session.md)
8. [FAQ: Submitting a game](https://wiki.playgama.com/playgama/faq/submitting-a-game.md)
9. [FAQ: Payments and statistics](https://wiki.playgama.com/playgama/faq/payments-and-statistics.md)
10. [Developer Terms and Conditions](https://developer.playgama.com/terms)
11. [Game self-check](https://wiki.playgama.com/playgama/game-requirements/game-self-check.md)
12. [Bridge SDK Platform module](https://wiki.playgama.com/playgama/bridge-sdk/api/platform.md)
13. [Advertising and Payments Requirements](https://wiki.playgama.com/playgama/game-requirements/advertising-requirements.md)
14. [Bridge SDK Advertisement overview](https://wiki.playgama.com/playgama/bridge-sdk/api/advertisement.md)
15. [Bridge SDK Interstitial ads](https://wiki.playgama.com/playgama/bridge-sdk/api/advertisement/interstitial.md)
16. [Monetization best practices](https://wiki.playgama.com/playgama/guides/monetization/best-practices.md)
17. [Bridge SDK Rewarded ads](https://wiki.playgama.com/playgama/bridge-sdk/api/advertisement/rewarded.md)
18. [Bridge SDK Banner ads](https://wiki.playgama.com/playgama/bridge-sdk/api/advertisement/banner.md)
19. [Bridge SDK Payments](https://wiki.playgama.com/playgama/bridge-sdk/api/payments.md)
20. [In-game purchases for Unity](https://wiki.playgama.com/playgama/guides/monetization/in-game-purchases/unity.md)
21. [In-game purchases guide](https://wiki.playgama.com/playgama/guides/monetization/in-game-purchases.md)
22. [User Experience Requirements](https://wiki.playgama.com/playgama/game-requirements/user-experience-requirements.md)
23. [Bridge SDK Storage module](https://wiki.playgama.com/playgama/bridge-sdk/api/storage.md)
24. [Saving progress guide](https://wiki.playgama.com/playgama/guides/game-development/saving-progress.md)
25. [Bridge SDK Player module](https://wiki.playgama.com/playgama/bridge-sdk/api/player.md)
26. [Content Requirements](https://wiki.playgama.com/playgama/game-requirements/content-requirements.md)
27. [Bridge SDK Device module](https://wiki.playgama.com/playgama/bridge-sdk/api/device.md)
28. [Controls and input guide](https://wiki.playgama.com/playgama/guides/game-development/controls.md)
29. [Responsive layout guide](https://wiki.playgama.com/playgama/guides/game-development/responsive-layout.md)
30. [Sound guide](https://wiki.playgama.com/playgama/guides/game-development/sound.md)
31. [MCP tools reference for the developer console](https://wiki.playgama.com/playgama/mcp/tools.md)
32. [Submitting a game](https://wiki.playgama.com/playgama/submitting-a-game.md)
33. [Game Requirements overview](https://wiki.playgama.com/playgama/game-requirements)
34. [Platform-specific requirements for partner platforms](https://wiki.playgama.com/playgama/game-requirements/platform-specific-requirements.md)
35. [FAQ: Game moderation](https://wiki.playgama.com/playgama/faq/game-moderation.md)
36. [FAQ: General](https://wiki.playgama.com/playgama/faq/general.md)
