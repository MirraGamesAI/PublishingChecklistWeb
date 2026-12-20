### Общий чек-лист

Здесь собрано то, что относится к игре на Unity WebGL на любой площадке: правила движка и браузера с техническим источником, правила, указанные не меньше чем на 9 из 17 площадок и не опровергнутые ни одной, и инженерная практика. Чек-лист каждой площадки добавляет ее собственные правила и значения.

Проверено 2026-12-19.

### A. Сборка

- [ ] A1. `Обязательно` В Unity 6 сервер отправляет нужные сборке заголовки ответа; для нативной распаковки в браузере `Content-Encoding` соответствует сжатию: `gzip` для файлов `.gz` и `br` для `.br`. [1]
  - Примечание: ошибка `Incorrect header check` в консоли браузера обычно значит, что сервер настроен неверно. [2]
  - Unity: если сервер настроить нельзя, включите `Decompression Fallback`; он увеличивает загрузчик, снижает эффективность загрузки и отключает потоковую компиляцию WebAssembly. [1, 3]
- [ ] A2. `Обязательно` В Unity 6 сервер отправляет `Content-Type: application/wasm` для файлов `.wasm`, `.wasm.gz` и `.wasm.br`. [1]
- [ ] A3. `Обязательно` Сборка со сжатием Brotli, рассчитанная на нативную распаковку в браузере, раздается по HTTPS. [1]
  - Примечание: Chrome и Firefox распаковывают Brotli нативно только по HTTPS; для мобильных сборок без HTTPS Unity 6 советует gzip. [4]
- [ ] A4. `Обязательно` В Unity 6 AssetBundles для Web-сборки используют сжатие LZ4; AssetBundles со сжатием LZMA не загружаются. [2]
- [ ] A5. `Обязательно` В Unity 6 игра не использует ни управляемые потоки C#, ни таймеры `System.Threading`. [5]
  - Unity: для асинхронной работы используйте `Awaitable` или корутины; тайм-ауты `CancellationTokenSource` в Web никогда не срабатывают. [5]
- [ ] A6. `Обязательно` Если в Unity 6 включена экспериментальная опция Native C/C++ Multithreading, страница работает в безопасном контексте с нужными кросс-доменными заголовками. [5]
  - Примечание: заголовки такие: `Cross-Origin-Opener-Policy: same-origin`, `Cross-Origin-Embedder-Policy: require-corp` и `Cross-Origin-Resource-Policy: cross-origin`.
- [ ] A7. `Рекомендуется` В Unity 6 экспериментальная опция Native C/C++ Multithreading остается выключенной, кроме случаев проверки будущих веб-возможностей. [3]
  - Примечание: не все браузеры поддерживают `SharedArrayBuffer`.
- [ ] A8. `Рекомендуется` В Unity 6 сервер отправляет `Content-Type: application/javascript` для файлов сборки `.js`, `.js.gz` и `.js.br`. [1]
  - Примечание: некоторые серверы не добавляют его автоматически.
- [ ] A9. `Рекомендуется` Для мобильных релизных сборок в Unity 6 Development Build выключен, а Code Optimization выставлен в Disk Size with LTO. [4]
  - Примечание: настройка Compression Format действует только на релизные сборки; отладочные сборки не сжимаются. [1]
- [ ] A10. `Рекомендуется` В Unity 6 релизные сборки используют External debug symbols, которые лежат на сервере отдельным файлом. [3]

### B. Загрузка и производительность

- [ ] B1. `Обязательно` Игра не вылетает при обычном игровом процессе. [6, 7, 8, 9, 10, 11, 12, 13, 14]
  - Примечание: указано на 9 из 17 площадок, обязательно на 9.
- [ ] B2. `Рекомендуется` В Unity 6 Maximum Memory Size остается на значении по умолчанию 2048 МБ. [3]
  - Примечание: в Firefox и Chrome есть известные ошибки для сборок больше 2048 МБ; настройка доходит до 4096 МБ.
- [ ] B3. `Рекомендуется` В Unity 6 куча Unity остается настолько малой, насколько позволяет игра. [15]
  - Примечание: автоматическое изменение размера кучи может вызвать сбой игры, если браузер не может выделить непрерывный блок памяти.
  - Unity: выставьте Memory Growth Mode в Geometric, рекомендуемый режим. [3]
- [ ] B4. `Рекомендуется` В мобильных браузерах Initial Memory Size в Unity 6 соответствует обычному использованию кучи в игре. [15]
  - Примечание: Initial Memory Size по умолчанию равен 32 МБ. [3]
- [ ] B5. `Рекомендуется` В Unity 6 временные выделения памяти не растут квадратично в пределах одного кадра, как при конкатенации строк в цикле. [15]
  - Примечание: сборка мусора идет только в конце каждого кадра, когда управляемый код не выполняется. [15]
  - Unity: используйте `StringBuilder` или заранее выделенные буферы.
- [ ] B6. `Рекомендуется` В Unity 6 для новых браузеров включен WebAssembly 2023, в который входит SIMD. [16]
- [ ] B7. `Рекомендуется` Число вызовов отрисовки за кадр остается малым благодаря инстансингу и батчингу. [16]
  - Примечание: WebGL выполняет вызовы отрисовки медленнее, чем нативный OpenGL.
- [ ] B8. `Рекомендуется` В Unity 6 `Application.targetFrameRate` остается на значении по умолчанию `-1`, если игра не ограничивает частоту намеренно. [16]
  - Примечание: Unity не может узнать частоту кадров браузера и считает, что дисплей работает на 60 fps. [16]
- [ ] B9. `Рекомендуется` Движение за кадр умножается на `Time.deltaTime`, поэтому объекты движутся с постоянной скоростью при любой частоте кадров. [17]
  - Примечание: кроме 60 Гц, распространены дисплеи с частотой 75, 120 и 144 Гц; анимация без привязки к прошедшему времени идет на них быстрее. [18]

### C. Поведение в браузере

- [ ] C1. `Обязательно` На десктопе целевые браузеры 64-разрядные и поддерживают WebGL 2 и WebAssembly; других десктопных браузеров Web-контент Unity 6 не поддерживает. [19]
- [ ] C2. `Обязательно` Полноэкранный режим включается только по действию пользователя, никогда при запуске. [20, 21, 22]
  - Примечание: в стороннем iframe полноэкранный режим заблокирован, если встраивающая страница его не разрешила. [21]
  - Unity: в Unity 6 запрашивайте полноэкранный режим или захват курсора по событию нажатия кнопки мыши или клавиши, а не отпускания; Unity отправляет запрос при следующем событии пользователя. [22]
- [ ] C3. `Обязательно` Захват курсора запрашивается только по действию пользователя, например по нажатию кнопки. [22, 23, 24]
  - Примечание: запрос захвата сразу после того, как игрок снял захват курсора клавишей Esc, не проходит даже при активации пользователем. [23]
  - Примечание: iframe в песочнице блокирует захват указателя, если не задан `allow-pointer-lock`. [25]
  - Unity: в Unity 6 Esc снимает захват; при включенном по умолчанию в Web `stickyCursorLock` `Cursor.lockState` остается `Locked` и захват возвращается при следующем фокусе на холсте. [22]
- [ ] C4. `Рекомендуется` Игра работает без диалогов `alert`, `confirm` и `prompt`. [26]
  - Примечание: iframe в песочнице блокирует их, если не задан `allow-modals`.
- [ ] C5. `Обязательно` Каждый сервер, к которому обращается игра, кроме хоста контента, разрешает запрос через CORS. [27]
- [ ] C6. `Обязательно` Никакой код не блокирует выполнение, синхронно ожидая сетевую передачу. [27]
- [ ] C7. `Обязательно` Датчики устройства читаются только в безопасном контексте (HTTPS). [22]
- [ ] C8. `Обязательно` Игра работает в каждом браузере, который площадка называет обязательным. [9, 10, 11, 13, 28, 29, 30, 31, 32]
  - Примечание: указано на 9 из 17 площадок, обязательно на 9.
- [ ] C9. `Рекомендуется` На мобильных игра работает в iOS Safari 15 и новее и в Chrome 58 и новее на Android: эти браузеры поддерживает Unity 6 Web. [19]
  - Примечание: Unity советует последние версии браузеров; более старые могут не запускать контент Unity. [19]
  - Примечание: руководство Unity 2022.3 сообщает, что Unity WebGL не поддерживает мобильные устройства. [33]
- [ ] C10. `Рекомендуется` Загрузки идут по HTTPS; в Unity 6 Allow downloads over HTTP остается в значении по умолчанию Not Allowed. [3]
- [ ] C11. `Рекомендуется` Игровая логика не рассчитывает на то, что таймеры и `requestAnimationFrame` работают, пока вкладка скрыта. [34]
  - Примечание: в Unity 6 при включенном Run In Background большинство браузеров обновляет скрытую вкладку примерно раз в секунду, поэтому `Time.time` растет медленнее. [16]
  - Примечание: Chrome проверяет таймеры на скрытых страницах раз в секунду, а с Chrome 88 при интенсивном троттлинге раз в минуту. [35]
- [ ] C12. `Практика` Страница никогда не перезагружается и не переходит на другой адрес во время игры.

### D. Интеграция SDK

- [ ] D1. `Практика` Игра все равно запускается, если SDK площадки не загрузился, например из-за блокировщика рекламы.
- [ ] D2. `Практика` Отсутствие или сбой SDK аналитики никогда не блокирует игру и не приводит к ее падению.

### E. Реклама (Если есть)

- [ ] E1. `Обязательно` Реклама идет только через SDK площадки; никакая другая рекламная сеть не используется. [8, 13, 36, 37, 38, 39, 40, 41, 42, 43, 44]
  - Примечание: указано на 11 из 17 площадок, обязательно на 11.
- [ ] E2. `Обязательно` Реклама за вознаграждение запускается только тогда, когда игрок сам решил ее посмотреть. [39, 40, 42, 43, 44, 45, 46, 47, 48]
  - Примечание: указано на 9 из 17 площадок, обязательно на 9.
- [ ] E3. `Обязательно` Межстраничная реклама показывается только в естественных паузах игры, например между уровнями. [13, 36, 38, 39, 40, 42, 43, 44, 47, 48, 49, 50, 51]
  - Примечание: указано на 13 из 17 площадок, обязательно на 11.

### F. Сохранения и аккаунты

- [ ] F1. `Обязательно` Каждая запись в хранилище браузера обрабатывает `QuotaExceededError`. [52, 53]
- [ ] F2. `Рекомендуется` Игра продолжает работать, когда пользователь блокирует хранилище и обращение к `localStorage` выбрасывает `SecurityError`. [54]
  - Примечание: блокировка cookie, вероятно, считается блокировкой хранилища. [54]
  - Примечание: Safari не поддерживает IndexedDB для контента в iframe. [19]
- [ ] F3. `Обязательно` В Unity 6 данные `PlayerPrefs` укладываются в 1 МБ: больше Unity в IndexedDB в Web не хранит. [55]
- [ ] F4. `Обязательно` В Unity 6 файлы, записанные в `Application.persistentDataPath`, сохраняются: `autoSyncPersistentDataPath` равен true или после записи вызывается `JS_FileSystem_Sync()`. [20]
- [ ] F5. `Рекомендуется` В Unity 6 в `PlayerPrefs` нет конфиденциальных данных. [55]
  - Примечание: Unity хранит их без шифрования.
- [ ] F6. `Практика` Игра загружает сохраненные данные до начала игры и до любого сохранения.
- [ ] F7. `Практика` Прогресс сохраняется сразу после каждого значимого действия: прохождения уровня, разблокировки, покупки.
- [ ] F8. `Практика` Сохранения объединяются в пакеты, не чаще одного раза в 3 секунды.
- [ ] F9. `Практика` Сохранения из старых версий загружаются без ошибок.
- [ ] F10. `Практика` Отсутствующее или битое сохранение запускает новую игру, а не приводит к сбою.

### G. Управление

- [ ] G1. `Обязательно` В Unity 6 `WebGLInput.captureAllKeyboardInput` выключен, если другим HTML-полям ввода на странице нужен ввод с клавиатуры. [56]
  - Примечание: по умолчанию Unity Web обрабатывает весь ввод с клавиатуры, который получает страница, даже когда у холста нет фокуса. [22]
- [ ] G2. `Рекомендуется` Ни одно игровое действие не опирается только на клавишу Esc. [22]
  - Примечание: браузеры могут не передавать Esc игре, а Safari блокирует Esc для переключения в полноэкранный режим.
- [ ] G3. `Рекомендуется` Клавиши обрабатываются по физическому положению, поэтому WASD остается на тех же клавишах в AZERTY и других раскладках. [57]
  - Примечание: Unity 6 Web не поддерживает сопоставление физической и активной раскладки клавиатуры в Input System. [5]
- [ ] G4. `Рекомендуется` В Unity 6 ввод текста на мобильных идет через видимое поле ввода. [22]
  - Примечание: `HideMobileInput` в TextMeshPro в Web не действует; виртуальная клавиатура опирается на видимое текстовое поле.
  - Unity: при включенном по умолчанию `WebGLInput.mobileKeyboardSupport` выбор поля ввода открывает клавиатуру браузера. [58]
- [ ] G5. `Рекомендуется` У холста игры задан `touch-action: none`. [59]
  - Примечание: `overscroll-behavior` на `html` и `body` не дает прокрутке передаваться наружу и жесту обновления страницы работать из iframe. [60]
  - Примечание: `preventDefault()` на событии ввода отменяет действия по умолчанию, например прокрутку страницы. [61]
- [ ] G6. `Рекомендуется` Текст на странице игры нельзя выделить, для этого задан `user-select: none`. [62]
- [ ] G7. `Рекомендуется` Правый клик по холсту вызывает `preventDefault()`, поэтому контекстное меню не открывается. [63]
  - Примечание: в Firefox Shift плюс правый клик все равно показывает меню.
- [ ] G8. `Рекомендуется` Игра просит нажать кнопку геймпада, прежде чем проверять подключенные геймпады. [22]
- [ ] G9. `Рекомендуется` В Unity 6 ввод, зависящий от устройства, не опирается только на `Application.isMobilePlatform`. [64]
  - Примечание: в Web он может сообщать неточное значение в некоторых браузерах.
- [ ] G10. `Рекомендуется` Вибрация служит только дополнительной обратной связью; без нее в игру можно играть так же. [65]
  - Примечание: Vibration API ничего не делает на устройствах без поддержки вибрации.
- [ ] G11. `Практика` На десктопе всю игру можно пройти с клавиатурой и мышью.
- [ ] G12. `Практика` На мобильных всю игру можно пройти, используя только касания.
- [ ] G13. `Практика` Подсказки соответствуют устройству: на мобильных нет названий клавиш и их значков, на десктопе нет сенсорных элементов управления и текстов "коснитесь".
- [ ] G14. `Практика` У каждого текста с названием клавиши, клика или касания есть версия для другого устройства.
- [ ] G15. `Практика` У ввода нет задержки, и никакой ввод не теряется.
- [ ] G16. `Практика` Ни одно игровое действие не привязано к сочетаниям браузера или системы вроде Ctrl/Cmd+W, Ctrl+R, F5, F11 или Alt+Tab.

### H. Экран и интерфейс

- [ ] H1. `Рекомендуется` В Unity 6 размер отрисовки холста совпадает с его размером в CSS, как и по умолчанию. [66]
  - Примечание: когда размеры различаются, браузер растягивает картинку.
  - Примечание: на экранах с высокой плотностью пикселей холст может выглядеть размытым, если не применен `devicePixelRatio`. [67]
  - Unity: значение 1 в поле конфигурации `devicePixelRatio` включает отрисовку со стандартной плотностью, что может помочь слабым мобильным устройствам. [20]
- [ ] H2. `Рекомендуется` На экранах с вырезом или скругленными углами элементы интерфейса остаются внутри отступов `env(safe-area-inset-*)`. [68]
- [ ] H3. `Рекомендуется` Игра работает без блокировки ориентации экрана. [69]
  - Примечание: браузеры обычно разрешают блокировку ориентации только на мобильных устройствах в полноэкранном режиме.
- [ ] H4. `Практика` Новые игроки доходят до игрового процесса не больше чем за один клик.
- [ ] H5. `Практика` Кнопки достаточно крупные и разнесены, чтобы касание пальцем не попадало на соседнюю кнопку.
- [ ] H6. `Практика` У каждого всплывающего окна есть видимая кнопка закрытия.
- [ ] H7. `Практика` Каждая видимая кнопка работает на текущем устройстве; нет заглушек, отладочного интерфейса, счетчиков FPS и тестовых кнопок.
- [ ] H8. `Практика` Значки нарисованы, а не emoji, и универсальны: шестеренка для настроек, динамик для звука, глобус для языка.
- [ ] H9. `Практика` Катсцены и заставки можно пропустить.
- [ ] H10. `Практика` Игра ясно сообщает игроку, когда весь контент пройден.

### I. Локализация

- [ ] I1. `Практика` Каждый текст в игре переведен, вплоть до мелких подписей и подсказок; как есть могут остаться только декоративные тексты, не нужные для игры, например граффити или вывески.
- [ ] I2. `Практика` Текст помещается в отведенное место на каждом языке; русский текст примерно на 30% длиннее английского.
- [ ] I3. `Практика` В шрифтах есть все символы каждого поддерживаемого языка.
  - Unity: атласы шрифтов TextMeshPro включают кириллицу, или ее покрывает запасной шрифт.

### J. Звук и пауза

- [ ] J1. `Обязательно` Звук запускается только после первого клика, касания или нажатия клавиши. [70, 71]
  - Примечание: `AudioContext` Web Audio, созданный до жеста пользователя, стартует приостановленным и возобновляется после взаимодействия. [72]
  - Примечание: Chrome применяет свою политику автовоспроизведения к Web Audio API с Chrome 71. [73]
- [ ] J2. `Рекомендуется` Экран загрузки или стартовый экран получает действие пользователя до основного контента, чтобы мог запуститься звук. [70]
- [ ] J3. `Рекомендуется` В Unity 6 аудиоклипы используют тип загрузки `CompressedInMemory`. [70]
  - Примечание: клипы `DecompressOnLoad` могут быть не слышны на iOS в беззвучном режиме.
- [ ] J4. `Рекомендуется` Игра считает скрытие страницы вероятным концом сеанса. [74]
  - Примечание: `visibilitychange` срабатывает, когда пользователь переключает вкладки или сворачивает окно; iframe делит видимость с родителем, а одно только событие blur не значит, что страница скрыта. [34]
- [ ] J5. `Практика` Во время игры доступна кнопка паузы.
- [ ] J6. `Практика` После любой автоматической паузы во время игрового процесса игра показывает экран паузы и продолжается по вводу игрока.
- [ ] J7. `Практика` Причины паузы складываются, поэтому игра продолжается только после того, как закончатся все они.
- [ ] J8. `Практика` Настройки звука сохраняются и восстанавливаются.
- [ ] J9. `Практика` Громкость выровнена, внезапных громких звуков нет.
- [ ] J10. `Практика` Звук возвращается на iOS после звонка или переключения приложения.
  - Unity: при каждом касании возобновляйте аудиоконтекст, если iOS его приостановила.

### K. Мультиплеер (Если есть)

- [ ] K1. `Обязательно` Сетевой обмен не использует прямые сокеты TCP или UDP. [27]
  - Примечание: браузеры не разрешают прямой доступ к сокетам из Web-сборок.
- [ ] K2. `Практика` При потере соединения игра показывает сообщение с возможностью переподключиться и никогда не зависает.

### L. Контент

- [ ] L1. `Обязательно` У разработчика есть право использовать весь контент игры. [10, 11, 12, 13, 14, 75, 76, 77, 78, 79, 80]
  - Примечание: указано на 11 из 17 площадок, обязательно на 11.

### M. Тестирование

- [ ] M1. `Рекомендуется` Сборку проверяют с веб-сервера, а не открывают из файловой системы. [81]
  - Примечание: Web-сборка, открытая из файловой системы, может не работать в некоторых браузерах.

### Полезно знать

- В Unity 6 Data Caching хранит данные ассетов в IndexedDB, а некоторые браузеры спрашивают пользователя перед кешированием данных выше определенного размера; HTTP-кеш по умолчанию кеширование не гарантирует. [3, 82]
- В Unity 6 Name Files As Hashes позволяет выложить обновление в ту же папку на сервере, загрузив только измененные файлы. [81]
- В Unity 6 встроенные Web-шаблоны подходят для тестов и демо, а собственные для продакшена; колбэк `onProgress` в `createUnityInstance()` сообщает прогресс от 0,0 до 1,0. [83, 84]
- В Unity 6 настройки Web Player включают и выключают заставку и логотип Unity, а Show Unity Logo включен по умолчанию; на плане Personal в Unity 2022.3 заставку отключить нельзя. [3, 85]
- В Unity 6 физика в Web не гарантированно совпадает с физикой в редакторе Unity или на других платформах. [5]
- В Unity 6 `Application.runInBackground` по умолчанию false, и игра в фоне ставится на паузу; при включенном Run In Background цикл обновления Web в фоне идет примерно раз в секунду. [3, 86]
- Мобильные браузеры могут ставить игру на паузу при блокировке экрана, даже при включенном Run In Background. [86]
- Вкладка, которая воспроизводит звук, считается активной и не троттлится; десктопный Firefox не троттлит неактивные вкладки с `AudioContext`. [34, 87]
- В Unity 6 громкость - единственное свойство группы Audio Mixer, которое можно менять в Web; другие свойства и эффекты не поддерживаются. [70]
- В Unity 6 установка `AudioListener.pause` в true ставит на паузу все AudioSource, кроме тех, у которых задан `ignoreListenerPause`. [88]
- Браузеры хранят до 5 MiB `localStorage` на источник; в WebKit у фрейма с другого источника свой раздел хранилища и своя квота. [52, 53]
- Safari удаляет данные хранилища, доступные скриптам, через 7 дней использования Safari без взаимодействия с сайтом, а приватный просмотр обычно удаляет данные по завершении. [53, 89]
- В Unity 6 `Application.systemLanguage` сообщает язык системы, но изменение может появиться только после перезапуска; `navigator.language` обычно дает язык интерфейса браузера. [90, 91]

### Источники

1. [Развертывание Web-приложения (Unity 6 Manual)](https://docs.unity.com/en-us/engine/6000.0/manual/platform-specific/webgl/building-distribution/deploying)
2. [Устранение типичных ошибок Web-сборки (Unity 6 Manual)](https://docs.unity.com/en-us/engine/6000.0/manual/platform-specific/webgl/develop/debugging/web-debugging-troubleshooting)
3. [Настройки Web Player (Unity 6 Manual)](https://docs.unity.com/en-us/engine/6000.0/manual/platform-specific/webgl/develop/class-player-settings-web-gl)
4. [Оптимизация Web-платформы для мобильных (Unity 6 Manual)](https://docs.unity.com/en-us/engine/6000.0/manual/platform-specific/webgl/building-distribution/web-optimization-mobile)
5. [Технические ограничения Web (Unity 6 Manual)](https://docs.unity.com/en-us/engine/6000.0/manual/platform-specific/webgl/intro/technical-overview)
6. [CrazyGames: Требования к игровому процессу](https://docs.crazygames.com/requirements/gameplay/)
7. [GameMonetize: Публичный FAQ](https://gamemonetize.com/faq)
8. [Kongregate: Чек-лист перед загрузкой игры](https://kongregatedevelopers.zendesk.com/hc/en-us/articles/44215514279693)
9. [Playgama: Технические требования](https://wiki.playgama.com/playgama/game-requirements/technical-requirements.md)
10. [VK: Правила размещения приложений VK Mini Apps (редакция от 3 декабря 2026)](https://dev.vk.ru/ru/mini-apps-rules) (на русском)
11. [WG Playground: Форма добавления новой игры в кабинете разработчика](https://dash.wgplayground.com/dashboard/games#/games/new) (нужен вход)
12. [Y8: Требования к играм](https://docs.y8.com/studio/game-requirements/)
13. [Yandex Games: Полный список требований](https://yandex.com/dev/games/doc/en/concepts/requirements)
14. [OK: Правила размещения приложений в OK (PDF на английском)](https://apiok.ru/res/files/apps/OK_platform_rules_EN.pdf)
15. [Память в Unity Web (Unity 6 Manual)](https://docs.unity.com/en-us/engine/6000.0/manual/platform-specific/webgl/develop/memory)
16. [Производительность Web (Unity 6 Manual)](https://docs.unity.com/en-us/engine/6000.0/manual/platform-specific/webgl/develop/performance)
17. [Обновления за кадр (Unity 6 Manual)](https://docs.unity.com/en-us/engine/6000.0/manual/scripting/managing-time-and-frame-rate/time-per-frame-updates)
18. [Метод Window requestAnimationFrame](https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame)
19. [Совместимость Web с браузерами (Unity 6 Manual)](https://docs.unity.com/en-us/engine/6000.0/manual/platform-specific/webgl/intro/browsercompatibility)
20. [Конфигурация сборки Web-шаблона и взаимодействие (Unity 6 Manual)](https://docs.unity.com/en-us/engine/6000.0/manual/platform-specific/webgl/building-distribution/templates/web-templates-build-configuration)
21. [MDN: Fullscreen API](https://developer.mozilla.org/en-US/docs/Web/API/Fullscreen_API)
22. [Ввод в Web (Unity 6 Manual)](https://docs.unity.com/en-us/engine/6000.0/manual/platform-specific/webgl/develop/input)
23. [MDN: Метод Element requestPointerLock()](https://developer.mozilla.org/en-US/docs/Web/API/Element/requestPointerLock)
24. [Cursor.lockState (Unity 6 Scripting API)](https://docs.unity.com/en-us/engine/6000.0/script-reference/unityengine/cursor/lockstate)
25. [MDN: Pointer Lock API](https://developer.mozilla.org/en-US/docs/Web/API/Pointer_Lock_API)
26. [Элемент iframe](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/iframe)
27. [Сеть в Web (Unity 6 Manual)](https://docs.unity.com/en-us/engine/6000.0/manual/platform-specific/webgl/develop/networking)
28. [YouTube Playables: Требования к стабильности и производительности](https://developers.google.com/youtube/gaming/playables/certification/requirements_stability)
29. [CrazyGames: Технические требования](https://docs.crazygames.com/requirements/technical/)
30. [GameDistribution: FAQ: Критерии отбора игр](https://gamedistribution.com/developers/faq/general-questions/how-do-you-determine-which-games-to-publish/)
31. [OK: Мобильные HTML5-игры (Instant Games)](https://apiok.ru/apps/game_setup/instant_games) (на русском)
32. [Y8: Страница портала разработчиков и FAQ](https://developer.y8.com/)
33. [Unity 2022.3 Manual: Совместимость WebGL с браузерами](https://docs.unity3d.com/2022.3/Documentation/Manual/webgl-browsercompatibility.html)
34. [MDN: Page Visibility API](https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API)
35. [Жесткий троттлинг цепочек таймеров JS в Chrome 88](https://developer.chrome.com/blog/timer-throttling-in-chrome-88)
36. [CrazyGames: Требования к рекламе](https://docs.crazygames.com/requirements/ads/)
37. [GameDistribution: Руководство по качеству](https://gamedistribution.com/developers/quality-guidelines/)
38. [GamePix: Правила отправки игр](https://partners.gamepix.com/guidelines/submission)
39. [OK: Правила рекламы в играх на игровой платформе OK](https://apiok.ru/apps/game_setup/inapp_ads_rules) (на русском)
40. [Playgama: Требования к рекламе и платежам](https://wiki.playgama.com/playgama/game-requirements/advertising-requirements.md)
41. [Poki: Требования](https://developers.poki.com/guide/requirements-quality)
42. [VK: Реклама в играх: обзор](https://dev.vk.ru/ru/games/monetization/ad/overview) (на русском)
43. [Y8: Рекомендации по размещению рекламы](https://docs.y8.com/sdk/ad-placement-guidelines/)
44. [YouTube Playables: Требования к монетизации](https://developers.google.com/youtube/gaming/playables/certification/requirements_monetization)
45. [GamePix: Руководство по интеграции GamePix SDK v3 (JavaScript)](https://partners.gamepix.com/sdk/doc/javascript)
46. [GameDistribution: FAQ: Реклама за вознаграждение (HTML5/JS)](https://gamedistribution.com/developers/faq/gd%27s-sdk-integration/rewarded-ads-%28html5js%29/)
47. [Poki: Обзор SDK и события](https://developers.poki.com/guide/sdk-overview)
48. [WG Playground: Рекомендации WGPlayer по рекламе](https://wgplayer.com/advertising-guidelines.html)
49. [GameDistribution: вики GD-HTML5: Внедрение SDK (изменено 2021-12-09)](https://github.com/GameDistribution/GD-HTML5/wiki/SDK-Implementation)
50. [Lagged: Lagged SDK, JavaScript](https://lagged.dev/sdk)
51. [Portal Games: Настройка рекламы](https://docs.portalapp.games/integration/ad/)
52. [Обновления политики хранилища (WebKit)](https://webkit.org/blog/14403/updates-to-storage-policy/)
53. [MDN: Квоты хранилища и критерии вытеснения](https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria)
54. [MDN: Свойство Window localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
55. [PlayerPrefs (Unity 6 Scripting API)](https://docs.unity.com/en-us/engine/6000.0/script-reference/unityengine/playerprefs)
56. [WebGLInput.captureAllKeyboardInput (Unity 6 Scripting API)](https://docs.unity.com/en-us/engine/6000.0/script-reference/unityengine/webglinput/captureallkeyboardinput)
57. [Свойство code у KeyboardEvent](https://developer.mozilla.org/en-US/docs/Web/API/KeyboardEvent/code)
58. [WebGLInput.mobileKeyboardSupport (Unity 6 Scripting API)](https://docs.unity.com/en-us/engine/6000.0/script-reference/unityengine/webglinput/mobilekeyboardsupport)
59. [MDN: Свойство CSS touch-action](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/touch-action)
60. [Свойство CSS overscroll-behavior](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/overscroll-behavior)
61. [Метод Event preventDefault](https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault)
62. [MDN: Свойство CSS user-select](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/user-select)
63. [MDN: Событие contextmenu у Element](https://developer.mozilla.org/en-US/docs/Web/API/Element/contextmenu_event)
64. [Application.isMobilePlatform (Unity 6 Scripting API)](https://docs.unity.com/en-us/engine/6000.0/script-reference/unityengine/application/ismobileplatform)
65. [Vibration API](https://developer.mozilla.org/en-US/docs/Web/API/Vibration_API)
66. [Настройка размера Web-холста (Unity 6 Manual)](https://docs.unity.com/en-us/engine/6000.0/manual/platform-specific/webgl/develop/canvas-size)
67. [Свойство Window devicePixelRatio](https://developer.mozilla.org/en-US/docs/Web/API/Window/devicePixelRatio)
68. [Функция CSS env](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/env)
69. [Метод ScreenOrientation lock](https://developer.mozilla.org/en-US/docs/Web/API/ScreenOrientation/lock)
70. [Звук в Web (Unity 6 Manual)](https://docs.unity.com/en-us/engine/6000.0/manual/platform-specific/webgl/develop/audio)
71. [MDN: Руководство по автовоспроизведению медиа и Web Audio API](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay)
72. [MDN: Лучшие практики Web Audio API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Best_practices)
73. [Политика автовоспроизведения в Chrome](https://developer.chrome.com/blog/autoplay)
74. [MDN: Событие visibilitychange у Document](https://developer.mozilla.org/en-US/docs/Web/API/Document/visibilitychange_event)
75. [GameDistribution: Руководство для разработчиков](https://static.gamedistribution.com/developer/developers-guidelines.html)
76. [GameMonetize: Блог: обновление игры на Unity с Cline и DeepSeek](https://gamemonetize.com/blog/how-i-used-cline-and-deepseek-in-vs-code-to-upgrade-an-old-unity-game-fix-every-webgl-error-and-submit-it-to-gamemonetize)
77. [Kongregate: Стандарты контента для разработчиков](https://kongregatedevelopers.zendesk.com/hc/en-us/articles/44202499794445)
78. [Playgama: Требования к контенту](https://wiki.playgama.com/playgama/game-requirements/content-requirements.md)
79. [Poki: Условия для разработчиков Poki (2024-03-13)](https://app.poki.dev/2024.03.13_Terms_and_Conditions_Poki_for_Developers.pdf)
80. [YouTube Playables: Требования к доверию и безопасности](https://developers.google.com/youtube/gaming/playables/certification/requirements_trustsafety)
81. [Папка Web Build (Unity 6 Manual)](https://docs.unity.com/en-us/engine/6000.0/manual/platform-specific/webgl/building-distribution/building)
82. [Поведение кеша в Web (Unity 6 Manual)](https://docs.unity.com/en-us/engine/6000.0/manual/platform-specific/webgl/develop/caching)
83. [Использование Web-шаблонов (Unity 6 Manual)](https://docs.unity.com/en-us/engine/6000.0/manual/platform-specific/webgl/building-distribution/templates/web-templates-intro)
84. [Структура Web-шаблона и создание экземпляра (Unity 6 Manual)](https://docs.unity.com/en-us/engine/6000.0/manual/platform-specific/webgl/building-distribution/templates/web-templates-structure)
85. [Unity 2022.3 Manual: Настройки Player для заставки](https://docs.unity3d.com/2022.3/Documentation/Manual/class-PlayerSettingsSplashScreen.html)
86. [Application.runInBackground (Unity 6 Scripting API)](https://docs.unity.com/en-us/engine/6000.0/script-reference/unityengine/application/runinbackground)
87. [Метод Window setTimeout](https://developer.mozilla.org/en-US/docs/Web/API/Window/setTimeout)
88. [Unity 6 Scripting API: AudioListener.pause](https://docs.unity.com/en-us/engine/6000.0/script-reference/unityengine/audiolistener/pause)
89. [Полная блокировка сторонних cookie и не только (WebKit)](https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/)
90. [Application.systemLanguage (Unity 6 Scripting API)](https://docs.unity.com/en-us/engine/6000.0/script-reference/unityengine/application/systemlanguage)
91. [Свойство Navigator language](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/language)
