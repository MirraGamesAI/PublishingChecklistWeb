### Common Checklist

This checklist holds what applies to a Unity WebGL game on every platform: engine and browser rules with a technical source, rules that at least 9 of the 17 platforms state and none contradicts, and engineering practice. Each platform checklist adds that platform's own rules and values.

Checked on 2026-12-19.

### A. Build

- [ ] A1. `Required` In Unity 6, the server sends the response headers the build needs; for native browser decompression, `Content-Encoding` matches the compression: `gzip` for `.gz` and `br` for `.br` files. [1]
  - Note: an `Incorrect header check` error in the browser console usually means the server is configured incorrectly. [2]
  - Unity: if the server cannot be configured, enable `Decompression Fallback`; it makes the loader larger, makes loading less efficient, and turns off WebAssembly streaming. [1, 3]
- [ ] A2. `Required` In Unity 6, the server sends `Content-Type: application/wasm` for `.wasm`, `.wasm.gz` and `.wasm.br` files. [1]
- [ ] A3. `Required` A Brotli-compressed build that relies on native browser decompression is served over HTTPS. [1]
  - Note: Chrome and Firefox decompress Brotli natively only over HTTPS; for mobile builds without HTTPS, Unity 6 suggests gzip. [4]
- [ ] A4. `Required` In Unity 6, AssetBundles for the Web build use LZ4 compression; LZMA-compressed AssetBundles do not load. [2]
- [ ] A5. `Required` In Unity 6, the game uses no managed C# threads and no `System.Threading` timers. [5]
  - Unity: use `Awaitable` or coroutines for asynchronous work; `CancellationTokenSource` timeouts never fire on the Web. [5]
- [ ] A6. `Required` If the experimental Native C/C++ Multithreading option is on in Unity 6, the page runs in a secure context with the required cross-origin headers. [5]
  - Note: the headers are `Cross-Origin-Opener-Policy: same-origin`, `Cross-Origin-Embedder-Policy: require-corp` and `Cross-Origin-Resource-Policy: cross-origin`.
- [ ] A7. `Recommended` In Unity 6, the experimental Native C/C++ Multithreading option stays disabled, except to evaluate future web features. [3]
  - Note: not all browsers support `SharedArrayBuffer`.
- [ ] A8. `Recommended` In Unity 6, the server sends `Content-Type: application/javascript` for `.js`, `.js.gz` and `.js.br` build files. [1]
  - Note: some servers do not add it automatically.
- [ ] A9. `Recommended` For mobile release builds in Unity 6, Development Build is off and Code Optimization is set to Disk Size with LTO. [4]
  - Note: the Compression Format setting applies only to release builds; development builds are not compressed. [1]
- [ ] A10. `Recommended` In Unity 6, release builds use External debug symbols, kept in a separate file on the server. [3]

### B. Loading and performance

- [ ] B1. `Required` The game runs without crashes in normal play. [6, 7, 8, 9, 10, 11, 12, 13, 14]
  - Note: stated by 9 of 17 platforms, mandatory on 9.
- [ ] B2. `Recommended` In Unity 6, Maximum Memory Size stays at the 2048 MB default. [3]
  - Note: Firefox and Chrome have known bugs for builds above 2048 MB; the setting goes up to 4096 MB.
- [ ] B3. `Recommended` In Unity 6, the Unity heap stays as small as the game allows. [15]
  - Note: automatic heap resizing can crash the game when the browser cannot allocate a contiguous memory block.
  - Unity: set Memory Growth Mode to Geometric, the recommended mode. [3]
- [ ] B4. `Recommended` On mobile browsers, Initial Memory Size in Unity 6 matches the game's typical heap usage. [15]
  - Note: the default Initial Memory Size is 32 MB. [3]
- [ ] B5. `Recommended` In Unity 6, temporary allocations do not grow quadratically within one frame, as string concatenation in a loop does. [15]
  - Note: garbage collection runs only at the end of each frame, when no managed code is running. [15]
  - Unity: use `StringBuilder` or pre-allocated buffers.
- [ ] B6. `Recommended` In Unity 6, WebAssembly 2023, which includes SIMD, is enabled for newer browsers. [16]
- [ ] B7. `Recommended` Draw calls per frame are kept low with instancing and batching. [16]
  - Note: WebGL dispatches draw calls more slowly than native OpenGL.
- [ ] B8. `Recommended` In Unity 6, `Application.targetFrameRate` stays at the default `-1` unless the game throttles on purpose. [16]
  - Note: Unity cannot query the browser frame rate and assumes a 60 fps display. [16]
- [ ] B9. `Recommended` Per-frame movement is scaled by `Time.deltaTime`, so objects move at steady speeds at any frame rate. [17]
  - Note: displays at 75, 120 and 144 Hz are common besides 60 Hz; animation not based on elapsed time runs faster on them. [18]

### C. Browser behavior

- [ ] C1. `Required` On desktop, target browsers are 64-bit and support WebGL 2 and WebAssembly, the only desktop browsers Unity 6 Web content supports. [19]
- [ ] C2. `Required` Fullscreen starts only from a user action, never on startup. [20, 21, 22]
  - Note: in a third-party iframe, fullscreen is blocked unless the embedding page grants it. [21]
  - Unity: in Unity 6, request fullscreen or cursor lock on a mouse or key down event, not up; Unity issues the request on the next user event. [22]
- [ ] C3. `Required` Cursor lock is requested only from a user action, such as pressing a button. [22, 23, 24]
  - Note: a lock request made right after the player unlocks the cursor with Esc fails, even with user activation. [23]
  - Note: a sandboxed iframe blocks pointer lock unless it sets `allow-pointer-lock`. [25]
  - Unity: in Unity 6, Esc releases the lock; with `stickyCursorLock` on, the Web default, `Cursor.lockState` stays `Locked` and relocks on the next canvas focus. [22]
- [ ] C4. `Recommended` The game works without `alert`, `confirm` and `prompt` dialogs. [26]
  - Note: a sandboxed iframe blocks them unless it sets `allow-modals`.
- [ ] C5. `Required` Every server the game calls, other than the content host, allows the request through CORS. [27]
- [ ] C6. `Required` No code blocks synchronously while it waits for a network transfer. [27]
- [ ] C7. `Required` Device sensors are read only in a secure context (HTTPS). [22]
- [ ] C8. `Required` The game runs in each browser the platform lists as required. [9, 10, 11, 13, 28, 29, 30, 31, 32]
  - Note: stated by 9 of 17 platforms, mandatory on 9.
- [ ] C9. `Recommended` On mobile, the game runs in iOS Safari 15 or newer and in Chrome 58 or newer on Android, the browsers Unity 6 Web supports. [19]
  - Note: Unity advises the latest browser versions; older versions might not run Unity content. [19]
  - Note: the Unity 2022.3 manual states that Unity WebGL does not support mobile devices. [33]
- [ ] C10. `Recommended` Downloads use HTTPS; in Unity 6, Allow downloads over HTTP stays at its default, Not Allowed. [3]
- [ ] C11. `Recommended` Game logic does not depend on timers or `requestAnimationFrame` running while the tab is hidden. [34]
  - Note: in Unity 6 with Run In Background on, most browsers update a hidden tab about once per second, so `Time.time` advances slower. [16]
  - Note: Chrome checks timers in hidden pages once per second, and once per minute under intensive throttling from Chrome 88. [35]
- [ ] C12. `Practice` The page never reloads or navigates away during play.

### D. SDK integration

- [ ] D1. `Practice` The game still starts if the platform SDK fails to load, for example because of an ad blocker.
- [ ] D2. `Practice` A missing or failing analytics SDK never blocks or crashes the game.

### E. Ads (If used)

- [ ] E1. `Required` Ads come only through the platform SDK; no other ad network is used. [8, 13, 36, 37, 38, 39, 40, 41, 42, 43, 44]
  - Note: stated by 11 of 17 platforms, mandatory on 11.
- [ ] E2. `Required` A rewarded ad starts only when the player chooses to watch it. [39, 40, 42, 43, 44, 45, 46, 47, 48]
  - Note: stated by 9 of 17 platforms, mandatory on 9.
- [ ] E3. `Required` Interstitial ads show only at natural breaks in play, such as between levels. [13, 36, 38, 39, 40, 42, 43, 44, 47, 48, 49, 50, 51]
  - Note: stated by 13 of 17 platforms, mandatory on 11.

### F. Saves and accounts

- [ ] F1. `Required` Every write to browser storage handles `QuotaExceededError`. [52, 53]
- [ ] F2. `Recommended` The game keeps running when the user blocks storage and `localStorage` access throws `SecurityError`. [54]
  - Note: blocking cookies is likely treated as blocking storage. [54]
  - Note: Safari does not support IndexedDB for content in an iframe. [19]
- [ ] F3. `Required` In Unity 6, `PlayerPrefs` data stays within 1 MB, the most Unity stores in IndexedDB on the Web. [55]
- [ ] F4. `Required` In Unity 6, files written under `Application.persistentDataPath` persist: `autoSyncPersistentDataPath` is true, or `JS_FileSystem_Sync()` runs after writing. [20]
- [ ] F5. `Recommended` In Unity 6, `PlayerPrefs` hold no sensitive data. [55]
  - Note: Unity stores them without encryption.
- [ ] F6. `Practice` The game loads saved data before play starts or anything is saved.
- [ ] F7. `Practice` Progress saves right after each meaningful action: level done, unlock, purchase.
- [ ] F8. `Practice` Saves are batched to at most one every 3 seconds.
- [ ] F9. `Practice` Saves from older versions load without errors.
- [ ] F10. `Practice` A missing or broken save starts a fresh game instead of crashing.

### G. Controls

- [ ] G1. `Required` In Unity 6, `WebGLInput.captureAllKeyboardInput` is off when other HTML input elements on the page need keyboard input. [56]
  - Note: by default, Unity Web processes all keyboard input the page receives, even when the canvas does not have focus. [22]
- [ ] G2. `Recommended` No game action relies on the Esc key alone. [22]
  - Note: browsers might not forward Esc to the game, and Safari blocks Esc for switching to fullscreen.
- [ ] G3. `Recommended` Keys are handled by physical position, so WASD stays on the same keys on AZERTY and other layouts. [57]
  - Note: Unity 6 Web does not support the Input System's physical-to-active keyboard layout mapping. [5]
- [ ] G4. `Recommended` In Unity 6, text entry on mobile uses a visible input field. [22]
  - Note: TextMeshPro `HideMobileInput` has no effect on the Web; the virtual keyboard relies on a visible text input field.
  - Unity: with `WebGLInput.mobileKeyboardSupport` on, the default, selecting an input field opens the browser keyboard. [58]
- [ ] G5. `Recommended` The game canvas sets `touch-action: none`. [59]
  - Note: `overscroll-behavior` on `html` and `body` stops scroll chaining and pull-to-refresh from an iframe. [60]
  - Note: `preventDefault()` on an input event stops default actions such as page scrolling. [61]
- [ ] G6. `Recommended` Text on the game page is not selectable, with `user-select: none`. [62]
- [ ] G7. `Recommended` A right-click on the canvas calls `preventDefault()`, so no context menu opens. [63]
  - Note: in Firefox, Shift plus right-click still shows the menu.
- [ ] G8. `Recommended` The game asks for a gamepad button press before it checks for connected gamepads. [22]
- [ ] G9. `Recommended` In Unity 6, device-specific input does not rely on `Application.isMobilePlatform` alone. [64]
  - Note: on the Web it might not report accurately in all browsers.
- [ ] G10. `Recommended` Vibration is extra feedback only; the game plays the same without it. [65]
  - Note: the Vibration API does nothing on devices without vibration support.
- [ ] G11. `Practice` On desktop, the whole game is playable with keyboard and mouse.
- [ ] G12. `Practice` On mobile, the whole game is playable with touch only.
- [ ] G13. `Practice` Hints match the device: no key names or key icons on mobile, no touch controls or "tap" texts on desktop.
- [ ] G14. `Practice` Every text that names a key, click or tap has a version for the other device.
- [ ] G15. `Practice` Input has no lag, and no input is ignored.
- [ ] G16. `Practice` No game action is bound to browser or system shortcuts such as Ctrl/Cmd+W, Ctrl+R, F5, F11 or Alt+Tab.

### H. Screen and interface

- [ ] H1. `Recommended` In Unity 6, the canvas render size matches its CSS size, as it does by default. [66]
  - Note: when the two sizes differ, the browser stretches the output.
  - Note: a canvas can look blurry on high-DPI screens unless `devicePixelRatio` is applied. [67]
  - Unity: setting the `devicePixelRatio` config field to 1 forces standard-DPI rendering, which can help low-end mobile devices. [20]
- [ ] H2. `Recommended` On screens with a notch or rounded corners, interface elements stay inside the `env(safe-area-inset-*)` insets. [68]
- [ ] H3. `Recommended` The game works without screen orientation lock. [69]
  - Note: browsers usually allow orientation lock only on mobile devices in fullscreen.
- [ ] H4. `Practice` New players reach gameplay with one click at most.
- [ ] H5. `Practice` Buttons are big and spaced enough for fingers, so taps do not land on the wrong one.
- [ ] H6. `Practice` Every popup has a visible close button.
- [ ] H7. `Practice` Every visible button works on the current device; there are no placeholders, debug UI, FPS counters or test buttons.
- [ ] H8. `Practice` Icons are drawn, not emoji, and universal: a gear for settings, a speaker for sound, a globe for language.
- [ ] H9. `Practice` Cutscenes and intros can be skipped.
- [ ] H10. `Practice` The game tells the player clearly when all content is finished.

### I. Localization

- [ ] I1. `Practice` Every text in the game is translated, down to small labels and tooltips; only decorative text not needed to play, such as graffiti or signs, may stay as it is.
- [ ] I2. `Practice` Text fits its space in every language; Russian runs about 30% longer than English.
- [ ] I3. `Practice` Fonts contain every character of every supported language.
  - Unity: TextMeshPro font atlases include Cyrillic, or a fallback font covers it.

### J. Audio and pause

- [ ] J1. `Required` Audio starts only after the first click, touch or key press. [70, 71]
  - Note: a Web Audio `AudioContext` created before a user gesture starts suspended and is resumed after interaction. [72]
  - Note: Chrome applies its autoplay policy to the Web Audio API since Chrome 71. [73]
- [ ] J2. `Recommended` A loading or start screen gets a user interaction before the main content, so audio can start. [70]
- [ ] J3. `Recommended` In Unity 6, audio clips use the `CompressedInMemory` load type. [70]
  - Note: `DecompressOnLoad` clips might not be audible on iOS in Silent Mode.
- [ ] J4. `Recommended` The game treats the page turning hidden as a likely end of the session. [74]
  - Note: `visibilitychange` fires when the user switches tabs or minimizes the window; an iframe shares its parent's visibility, and blur alone does not mean hidden. [34]
- [ ] J5. `Practice` A pause button is available during gameplay.
- [ ] J6. `Practice` After any automatic pause during play, the game shows a pause screen and resumes on the player's input.
- [ ] J7. `Practice` Pause reasons stack, so the game resumes only after all of them end.
- [ ] J8. `Practice` Sound settings are saved and restored.
- [ ] J9. `Practice` Volume is consistent, with no sudden loud sounds.
- [ ] J10. `Practice` Audio comes back on iOS after a call or an app switch.
  - Unity: on each tap, resume the audio context if iOS suspended it.

### K. Multiplayer (If used)

- [ ] K1. `Required` Networking uses no direct TCP or UDP sockets. [27]
  - Note: browsers do not allow direct socket access from Web builds.
- [ ] K2. `Practice` A lost connection shows a message with a reconnect option, and the game never freezes.

### L. Content

- [ ] L1. `Required` The developer has the right to use all content in the game. [10, 11, 12, 13, 14, 75, 76, 77, 78, 79, 80]
  - Note: stated by 11 of 17 platforms, mandatory on 11.

### M. Testing

- [ ] M1. `Recommended` The build is tested from a web server, not opened from the file system. [81]
  - Note: opening a Web build from the file system might not work in some browsers.

### Good to know

- In Unity 6, Data Caching stores asset data in IndexedDB, and some browsers ask the user before caching data over a certain size; the default HTTP cache does not guarantee caching. [3, 82]
- In Unity 6, Name Files As Hashes lets an update go into the same server folder with only the changed files uploaded. [81]
- In Unity 6, the built-in Web templates suit testing and demos, and custom templates suit production; the `createUnityInstance()` `onProgress` callback reports progress from 0.0 to 1.0. [83, 84]
- In Unity 6, Web Player settings turn the splash screen and the Unity logo on or off, and Show Unity Logo is on by default; on the Unity 2022.3 Personal plan the splash screen cannot be disabled. [3, 85]
- In Unity 6, physics on the Web is not guaranteed to match the Unity Editor or other platforms. [5]
- In Unity 6, `Application.runInBackground` is false by default and the game pauses in the background; with Run In Background on, the Web update loop runs about once per second there. [3, 86]
- Mobile browsers might pause the game when the screen locks, even with Run In Background. [86]
- A tab that plays audio counts as foreground and is not throttled; Firefox desktop does not throttle inactive tabs that contain an `AudioContext`. [34, 87]
- In Unity 6, volume is the only Audio Mixer group property that can change on the Web; other properties and effects are not supported. [70]
- In Unity 6, setting `AudioListener.pause` to true pauses all AudioSources except those with `ignoreListenerPause` set. [88]
- Browsers store up to 5 MiB of `localStorage` per origin; in WebKit a cross-origin frame has its own storage partition and quota. [52, 53]
- Safari deletes script-writable storage after 7 days of Safari use without interaction on the site, and private browsing usually deletes data when it ends. [53, 89]
- In Unity 6, `Application.systemLanguage` reports the system language but might show a change only after a restart; `navigator.language` usually gives the browser UI language. [90, 91]

### Sources

1. [Deploy a Web application (Unity 6 Manual)](https://docs.unity.com/en-us/engine/6000.0/manual/platform-specific/webgl/building-distribution/deploying)
2. [Troubleshoot common Web build errors (Unity 6 Manual)](https://docs.unity.com/en-us/engine/6000.0/manual/platform-specific/webgl/develop/debugging/web-debugging-troubleshooting)
3. [Web Player settings (Unity 6 Manual)](https://docs.unity.com/en-us/engine/6000.0/manual/platform-specific/webgl/develop/class-player-settings-web-gl)
4. [Optimize Web platform for mobile (Unity 6 Manual)](https://docs.unity.com/en-us/engine/6000.0/manual/platform-specific/webgl/building-distribution/web-optimization-mobile)
5. [Web technical limitations (Unity 6 Manual)](https://docs.unity.com/en-us/engine/6000.0/manual/platform-specific/webgl/intro/technical-overview)
6. [CrazyGames: Gameplay requirements](https://docs.crazygames.com/requirements/gameplay/)
7. [GameMonetize: Public FAQ](https://gamemonetize.com/faq)
8. [Kongregate: Checklist to review before uploading a game](https://kongregatedevelopers.zendesk.com/hc/en-us/articles/44215514279693)
9. [Playgama: Technical Requirements](https://wiki.playgama.com/playgama/game-requirements/technical-requirements.md)
10. [VK: VK Mini Apps app placement rules (revision of 3 December 2026)](https://dev.vk.ru/ru/mini-apps-rules) (in Russian)
11. [WG Playground: Developer dashboard Add new game form](https://dash.wgplayground.com/dashboard/games#/games/new) (login required)
12. [Y8: Game requirements](https://docs.y8.com/studio/game-requirements/)
13. [Yandex Games: Full list of requirements](https://yandex.com/dev/games/doc/en/concepts/requirements)
14. [OK: OK app placement rules (English PDF)](https://apiok.ru/res/files/apps/OK_platform_rules_EN.pdf)
15. [Memory in Unity Web (Unity 6 Manual)](https://docs.unity.com/en-us/engine/6000.0/manual/platform-specific/webgl/develop/memory)
16. [Web performance considerations (Unity 6 Manual)](https://docs.unity.com/en-us/engine/6000.0/manual/platform-specific/webgl/develop/performance)
17. [Per-frame updates (Unity 6 Manual)](https://docs.unity.com/en-us/engine/6000.0/manual/scripting/managing-time-and-frame-rate/time-per-frame-updates)
18. [Window requestAnimationFrame method](https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame)
19. [Web browser compatibility (Unity 6 Manual)](https://docs.unity.com/en-us/engine/6000.0/manual/platform-specific/webgl/intro/browsercompatibility)
20. [Web template build configuration and interaction (Unity 6 Manual)](https://docs.unity.com/en-us/engine/6000.0/manual/platform-specific/webgl/building-distribution/templates/web-templates-build-configuration)
21. [MDN: Fullscreen API](https://developer.mozilla.org/en-US/docs/Web/API/Fullscreen_API)
22. [Input in Web (Unity 6 Manual)](https://docs.unity.com/en-us/engine/6000.0/manual/platform-specific/webgl/develop/input)
23. [MDN: Element requestPointerLock() method](https://developer.mozilla.org/en-US/docs/Web/API/Element/requestPointerLock)
24. [Cursor.lockState (Unity 6 Scripting API)](https://docs.unity.com/en-us/engine/6000.0/script-reference/unityengine/cursor/lockstate)
25. [MDN: Pointer Lock API](https://developer.mozilla.org/en-US/docs/Web/API/Pointer_Lock_API)
26. [iframe element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/iframe)
27. [Web networking (Unity 6 Manual)](https://docs.unity.com/en-us/engine/6000.0/manual/platform-specific/webgl/develop/networking)
28. [YouTube Playables: Stability and performance requirements](https://developers.google.com/youtube/gaming/playables/certification/requirements_stability)
29. [CrazyGames: Technical requirements](https://docs.crazygames.com/requirements/technical/)
30. [GameDistribution: FAQ: Game selection criteria](https://gamedistribution.com/developers/faq/general-questions/how-do-you-determine-which-games-to-publish/)
31. [OK: Mobile HTML5 games (Instant Games)](https://apiok.ru/apps/game_setup/instant_games) (in Russian)
32. [Y8: Developer Portal landing page and FAQ](https://developer.y8.com/)
33. [Unity 2022.3 Manual: WebGL browser compatibility](https://docs.unity3d.com/2022.3/Documentation/Manual/webgl-browsercompatibility.html)
34. [MDN: Page Visibility API](https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API)
35. [Heavy throttling of chained JS timers in Chrome 88](https://developer.chrome.com/blog/timer-throttling-in-chrome-88)
36. [CrazyGames: Advertisement requirements](https://docs.crazygames.com/requirements/ads/)
37. [GameDistribution: Quality Guidelines](https://gamedistribution.com/developers/quality-guidelines/)
38. [GamePix: Game Submission Guidelines](https://partners.gamepix.com/guidelines/submission)
39. [OK: Rules for ads in games on the OK games platform](https://apiok.ru/apps/game_setup/inapp_ads_rules) (in Russian)
40. [Playgama: Advertising and Payments Requirements](https://wiki.playgama.com/playgama/game-requirements/advertising-requirements.md)
41. [Poki: Requirements](https://developers.poki.com/guide/requirements-quality)
42. [VK: Ads in games: overview](https://dev.vk.ru/ru/games/monetization/ad/overview) (in Russian)
43. [Y8: Ad placement guidelines](https://docs.y8.com/sdk/ad-placement-guidelines/)
44. [YouTube Playables: Monetization requirements](https://developers.google.com/youtube/gaming/playables/certification/requirements_monetization)
45. [GamePix: GamePix SDK Integration Guide v3 (JavaScript)](https://partners.gamepix.com/sdk/doc/javascript)
46. [GameDistribution: FAQ: Rewarded Ads (HTML5/JS)](https://gamedistribution.com/developers/faq/gd%27s-sdk-integration/rewarded-ads-%28html5js%29/)
47. [Poki: SDK overview and events](https://developers.poki.com/guide/sdk-overview)
48. [WG Playground: WGPlayer advertising guidelines](https://wgplayer.com/advertising-guidelines.html)
49. [GameDistribution: GD-HTML5 wiki: SDK Implementation (edited 2021-12-09)](https://github.com/GameDistribution/GD-HTML5/wiki/SDK-Implementation)
50. [Lagged: Lagged SDK, JavaScript](https://lagged.dev/sdk)
51. [Portal Games: Advertisement setup](https://docs.portalapp.games/integration/ad/)
52. [Updates to Storage Policy (WebKit)](https://webkit.org/blog/14403/updates-to-storage-policy/)
53. [MDN: Storage quotas and eviction criteria](https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria)
54. [MDN: Window localStorage property](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
55. [PlayerPrefs (Unity 6 Scripting API)](https://docs.unity.com/en-us/engine/6000.0/script-reference/unityengine/playerprefs)
56. [WebGLInput.captureAllKeyboardInput (Unity 6 Scripting API)](https://docs.unity.com/en-us/engine/6000.0/script-reference/unityengine/webglinput/captureallkeyboardinput)
57. [KeyboardEvent code property](https://developer.mozilla.org/en-US/docs/Web/API/KeyboardEvent/code)
58. [WebGLInput.mobileKeyboardSupport (Unity 6 Scripting API)](https://docs.unity.com/en-us/engine/6000.0/script-reference/unityengine/webglinput/mobilekeyboardsupport)
59. [MDN: touch-action CSS property](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/touch-action)
60. [overscroll-behavior CSS property](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/overscroll-behavior)
61. [Event preventDefault method](https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault)
62. [MDN: user-select CSS property](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/user-select)
63. [MDN: Element contextmenu event](https://developer.mozilla.org/en-US/docs/Web/API/Element/contextmenu_event)
64. [Application.isMobilePlatform (Unity 6 Scripting API)](https://docs.unity.com/en-us/engine/6000.0/script-reference/unityengine/application/ismobileplatform)
65. [Vibration API](https://developer.mozilla.org/en-US/docs/Web/API/Vibration_API)
66. [Configure a Web canvas size (Unity 6 Manual)](https://docs.unity.com/en-us/engine/6000.0/manual/platform-specific/webgl/develop/canvas-size)
67. [Window devicePixelRatio property](https://developer.mozilla.org/en-US/docs/Web/API/Window/devicePixelRatio)
68. [env CSS function](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/env)
69. [ScreenOrientation lock method](https://developer.mozilla.org/en-US/docs/Web/API/ScreenOrientation/lock)
70. [Audio in Web (Unity 6 Manual)](https://docs.unity.com/en-us/engine/6000.0/manual/platform-specific/webgl/develop/audio)
71. [MDN: Autoplay guide for media and Web Audio APIs](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay)
72. [MDN: Web Audio API best practices](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Best_practices)
73. [Autoplay policy in Chrome](https://developer.chrome.com/blog/autoplay)
74. [MDN: Document visibilitychange event](https://developer.mozilla.org/en-US/docs/Web/API/Document/visibilitychange_event)
75. [GameDistribution: Developer Guidelines](https://static.gamedistribution.com/developer/developers-guidelines.html)
76. [GameMonetize: Blog: Cline and DeepSeek Unity upgrade](https://gamemonetize.com/blog/how-i-used-cline-and-deepseek-in-vs-code-to-upgrade-an-old-unity-game-fix-every-webgl-error-and-submit-it-to-gamemonetize)
77. [Kongregate: Developer Content Standards](https://kongregatedevelopers.zendesk.com/hc/en-us/articles/44202499794445)
78. [Playgama: Content Requirements](https://wiki.playgama.com/playgama/game-requirements/content-requirements.md)
79. [Poki: Terms and Conditions Poki for Developers (2024-03-13)](https://app.poki.dev/2024.03.13_Terms_and_Conditions_Poki_for_Developers.pdf)
80. [YouTube Playables: Trust and Safety requirements](https://developers.google.com/youtube/gaming/playables/certification/requirements_trustsafety)
81. [Web Build folder (Unity 6 Manual)](https://docs.unity.com/en-us/engine/6000.0/manual/platform-specific/webgl/building-distribution/building)
82. [Cache behavior in Web (Unity 6 Manual)](https://docs.unity.com/en-us/engine/6000.0/manual/platform-specific/webgl/develop/caching)
83. [Using Web templates (Unity 6 Manual)](https://docs.unity.com/en-us/engine/6000.0/manual/platform-specific/webgl/building-distribution/templates/web-templates-intro)
84. [Web template structure and instantiation (Unity 6 Manual)](https://docs.unity.com/en-us/engine/6000.0/manual/platform-specific/webgl/building-distribution/templates/web-templates-structure)
85. [Unity 2022.3 Manual: Splash Image Player settings](https://docs.unity3d.com/2022.3/Documentation/Manual/class-PlayerSettingsSplashScreen.html)
86. [Application.runInBackground (Unity 6 Scripting API)](https://docs.unity.com/en-us/engine/6000.0/script-reference/unityengine/application/runinbackground)
87. [Window setTimeout method](https://developer.mozilla.org/en-US/docs/Web/API/Window/setTimeout)
88. [Unity 6 Scripting API: AudioListener.pause](https://docs.unity.com/en-us/engine/6000.0/script-reference/unityengine/audiolistener/pause)
89. [Full Third-Party Cookie Blocking and More (WebKit)](https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/)
90. [Application.systemLanguage (Unity 6 Scripting API)](https://docs.unity.com/en-us/engine/6000.0/script-reference/unityengine/application/systemlanguage)
91. [Navigator language property](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/language)
