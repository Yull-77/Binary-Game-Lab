# Журнал разработки

Append-only журнал. Каждая запись описывает конкретную выполненную работу. Не записывай план как выполненную работу.

## Формат записи

### YYYY-MM-DD — TASK-ID — Краткое название

- **Запрос / цель:**
- **Выполнено:**
- **Изменённые / добавленные файлы:**
- **Версия:** номер или «не применимо»
- **Проверки:** точные команды и фактические результаты; либо «не запускались»
- **Результат:** готово / частично / заблокировано
- **Одобрение пользователя:** нет / ожидается / да (с указанием подтверждения)
- **Commit:** SHA или «не создан»
- **Следующий шаг:**

---

## 2026-12-27 — DOCS-001 — Начальная документационная основа

- **Запрос / цель:** подготовить постоянные инструкции и журналы, чтобы фиксировать ход разработки игры.
- **Выполнено:** добавлены AGENTS.md, статус рабочей версии, GDD и набор журналов проекта.
- **Изменённые / добавленные файлы:** документационные файлы в корне и каталоге docs/.
- **Версия:** игровая версия не создавалась.
- **Проверки:** проверено подключение GitHub и чтение README.md; проверка новых файлов будет зафиксирована после записи и повторного чтения.
- **Результат:** документационная основа подготовлена.
- **Одобрение пользователя:** не требуется для изменения кода; рабочая версия игры не менялась.
- **Commit:** будет заполнен после успешного commit.
- **Следующий шаг:** проверить опубликованные документы и зарегистрировать фактический commit SHA.


## 2026-12-27 — DOCS-001 — Публикация и проверка документации

- **Результат проверки:** все 14 добавленных файлов повторно прочитаны из GitHub; все пути доступны.
- **Проверка исходных файлов:** существующий README.md сохранён без изменений; игровой код не изменялся.
- **Одобрение пользователя:** рабочая версия игры не менялась; документы опубликованы по прямому запросу пользователя.
- **Commit SHA создания файлов:**
  - AGENTS.md — 197f047e2681a0efcfd8a0a29c3df1d129721124
  - WORKING_VERSION.md — 175d9dd5965ce755c617af5110d75cbd8601293a
  - CHANGELOG.md — 8437c471a66621246d94cf0d35f0d06f438238dd
  - docs/GAME_DESIGN.md — 038801c218857d26015ab88e146bd005b9bd1b1e
  - docs/DEVELOPMENT_LOG.md — 133c82758a77a3b5843dec7c967d7cfebf909499
  - docs/DECISION_LOG.md — 16365d4758287cb0480be0b9bcd12757bb4314a6
  - docs/VERSION_REGISTRY.md — 5f6ae28c6a5359fd32344f1a84b939787aa33ea7
  - docs/TEST_LOG.md — d9461e14fc7162b7ae550d6e79c1d784551de4bc
  - docs/BUG_LOG.md — 8898220c0818f3f65c75ba8f593d4f07f3c95044
  - docs/WORK_QUEUE.md — 9186b232c3b49e77ae7a8fdca220d3791688ba5a
  - docs/ROADMAP.md — 78705d752503d940f01e478dd34fce8e83c65aac
  - docs/RELEASE_AND_ROLLBACK.md — 4494dc1f39ff83dc5ff845151e1c1303034fe781
  - docs/ASSET_LOG.md — 991907e668dc9082eb062e3896c6be5e6219550a
  - docs/README.md — cf007fbe76c68400136279848ea5b9eb9779218c
- **Проверки:** все 14 файлов существуют и доступны для чтения.
- **Следующий шаг:** согласовать концепцию игры и техническую платформу; затем уточнить GDD.


## 2026-12-27 — GAME-000 — Первая браузерная оболочка v0.1.0

- **Запрос / цель:** подготовить запуск проекта в браузере через терминал.
- **Выполнено:** создана адаптивная браузерная оболочка с областью будущей игры, панелью состояния проекта и кнопкой локальной проверки интерфейса; добавлена инструкция запуска через Python HTTP server.
- **Изменённые / добавленные файлы:**
  - versions/v0.1.0/README.md
  - versions/v0.1.0/index.html
  - versions/v0.1.0/styles.css
  - versions/v0.1.0/app.js
- **Версия:** v0.1.0 — PROPOSED; не является рабочей версией и не содержит игрового симулятора.
- **Проверки:** Node.js v22.16.0 — `node --check app.js` PASS; Python 3.13.5 HTMLParser — PASS для полного HTML, обязательных ID и ссылок на CSS/JS; локальный `python3 -m http.server 8765` — HTTP 200 для / и /app.js. Полная визуальная проверка в пользовательском браузере не проводилась.
- **Результат:** техническая оболочка сохранена в отдельном каталоге.
- **Одобрение пользователя:** ожидается; рабочая версия не менялась.
- **Commit SHA:**
  - README — c3a30031c7caddece2e57efadd5c55c384e3626b
  - index.html — d3b5fc7e235b3f3fc01bb246cdade1296239c82b
  - styles.css — 1c499a8a35d2719abfd5c49d7b372fa7472b6e23
  - app.js / итоговое состояние версии — 2142b034072c54c4c02478529ab77670c7239392
- **Следующий шаг:** создать отдельную 3D-версию симулятора после уточнения исторического планера и выбора движка.

## 2026-12-27 — GAME-001 — Фиксация концепции авиасимулятора

- **Запрос / цель:** зафиксировать предоставленную пользователем идею игры.
- **Выполнено:** концепция записана в GDD и Decision Log: реалистичный браузерный 3D симулятор свободного полёта на планере эпохи Первой мировой войны, вид от первого лица, управление кнопками.
- **Изменённые / добавленные файлы:** docs/GAME_DESIGN.md, docs/DECISION_LOG.md, docs/WORK_QUEUE.md, docs/ROADMAP.md.
- **Версия:** игровая версия не менялась; v0.1.0 остаётся только стартовой оболочкой.
- **Проверки:** чтение и обновление документов через GitHub; визуальная/игровая проверка не относится к этой задаче.
- **Результат:** базовая концепция зафиксирована; точный исторический аппарат, аэродинамика и движок открыты.
- **Одобрение пользователя:** концепция прямо описана пользователем; Babylon.js не утверждён и остаётся предложением.
- **Commit SHA:**
  - GDD — 53f05448f029fb0084a80be715d5a5196155fee7
  - Decision Log — 58f845e5d7e3608bfdb8af177bc6672e79cc4910
  - Work Queue — 04d192cd8b53fb9f806add2e0c2738a4a45920dd
  - Roadmap — 663aced74a2474d649b568896f7aeb70f97c950a
- **Следующий шаг:** выбрать точную историческую модель планера и утвердить 3D движок.


## 2026-12-27 — GAME-002 — Уточнение типа самолёта и ручки газа

- **Запрос / цель:** уточнить, что симулятор посвящён моторному самолёту Первой мировой войны, и добавить требование сохраняемого положения ручки газа.
- **Выполнено:** GDD обновлён на моторный самолёт с двигателем и винтом; зафиксировано требование, что положение ручки газа остаётся после отпускания клавиши. Отдельно описано различие между положением команды газа и фактическими оборотами двигателя.
- **Изменённые / добавленные файлы:** docs/GAME_DESIGN.md, docs/DECISION_LOG.md, docs/WORK_QUEUE.md, docs/ROADMAP.md, CHANGELOG.md, docs/DEVELOPMENT_LOG.md, docs/TEST_LOG.md, README.md.
- **Версия:** код не менялся; v0.1.0 осталась неизменной и по-прежнему является только браузерной оболочкой.
- **Проверки:** исторические источники проверены — Western Front Association описывает фиксированный шаг винтов на военных самолётах Великой войны; материал Smithsonian подтверждает, что управляемый шаг пропеллера получил развитие позднее. Материал Historic Aircraft Association о SE5A показывает контроль и мониторинг RPM, плавное изменение газа и мониторинг оборотов в полёте. Это общие исторические ориентиры; точные параметры будут зависеть от выбранного самолёта.
- **Результат:** концепция и требование ручки газа обновлены в документации.
- **Одобрение пользователя:** прямое уточнение пользователя от 2026-12-27; техническая реализация ручки газа ещё не создана.
- **Commit SHA:**
  - GDD — 5cc0153c01579745568d4eefe765168acaa55f91
  - Decision Log — e8da4da35338c84efd532ed2f6cc3791912cb2a6
  - Work Queue — 77eb97b195aa95bf73041f0e7d6adc9cedd37862
  - Roadmap — 89ec6fb78a0349dee019d9d444456af528a72330
- **Следующий шаг:** выбрать конкретный моторный самолёт Первой мировой и подтвердить его двигатель, винт, приборы и органы управления.


## 2026-12-27 — GAME-002 — Выбор красного Fokker Dr.I

- **Запрос / цель:** определить историческую модель самолёта по уточнению пользователя о красном немецком истребителе с тремя ярусами крыльев.
- **Выполнено:** зафиксирован Fokker Dr.I (триплан) в красной окраске, вдохновлённой самолётом Манфреда фон Рихтгофена; обновлены GDD, Decision Log, Work Queue, Roadmap, README и журналы.
- **Изменённые / добавленные файлы:** docs/GAME_DESIGN.md, docs/DECISION_LOG.md, docs/WORK_QUEUE.md, docs/ROADMAP.md, README.md, CHANGELOG.md, docs/DEVELOPMENT_LOG.md.
- **Версия:** игровой код не менялся; отдельная игровая версия не создавалась.
- **Проверки:** изменения документации опубликованы через GitHub; повторное чтение обновлённых файлов необходимо для аудита.
- **Результат:** модель самолёта выбрана; техническая историческая проверка остаётся открытой.
- **Одобрение пользователя:** прямое подтверждение выбора трёх ярусов крыльев и красного немецкого самолёта от 2026-12-27.
- **Commit SHA публикации документов:**
  - GDD — 8f77617663d8194f01d107cead0f59c8be56f64a
  - Decision Log — 0d4ed608e19a4ab23356ec059ea27e70299ae99f
  - Work Queue — c0a170932978c106cac83a2ffd88a924bc662c56
  - Roadmap — 9fe8c1f62661755f5fe8bcb2e2ec93ef135dbdd5
  - README — b18f1d23e68119703ab2a40d1530235382274ffc
  - CHANGELOG — a0bc0707e8ce4af56db2357b5418402d9cc9d9d1
- **Следующий шаг:** собрать достоверные данные по Fokker Dr.I, включая двигатель, винт, кабину, приборы и характеристики.


## 2026-12-27 — GAME-002 — Историко-техническая справка Fokker Dr.I

- **Запрос / цель:** изучить реальные двигатель, винт, кабину, приборы, конструкцию и аэродинамические особенности выбранного красного Fokker Dr.I.
- **Выполнено:** создана отдельная справка AIRCRAFT_RESEARCH_FOKKER_DR1.md. Сведены данные музеев и профильных технических источников; отмечены варианты силовой установки, различия реплик, спорные исторические детали красной окраски и нерешённые вопросы по серийному номеру 425/17. В GDD, журнал решений, очередь задач, Roadmap, README и индекс документации внесены краткие выводы.
- **Изменённые / добавленные файлы:** docs/AIRCRAFT_RESEARCH_FOKKER_DR1.md, docs/GAME_DESIGN.md, docs/DECISION_LOG.md, docs/WORK_QUEUE.md, docs/ROADMAP.md, README.md, CHANGELOG.md, docs/README.md.
- **Версия:** игровой код не менялся; новая игровая версия не создавалась; v0.1.0 не изменялась.
- **Проверки:** использованы материалы National Museum of the United States Air Force, Museum of Flight, EAA Museum, Memorial Flight, The Great War Flying Museum и профильные источники по Oberursel/ротативным двигателям. Повторное чтение обновлённых файлов и сверка SHA будут зарегистрированы в TEST_LOG.
- **Результат:** исследовательская база подготовлена; GAME-002 переведена в REVIEW из-за открытых вопросов по точной конфигурации 425/17 и калибровочным параметрам.
- **Одобрение пользователя:** выбор самолёта подтверждён пользователем; предварительные технические параметры предложены на основании источников и ещё не утверждены как окончательная численная модель.
- **Commit SHA публикации:**
  - AIRCRAFT_RESEARCH_FOKKER_DR1.md — 46a91fb334d2c4d923d3d1f8ec73f1a300ee8303
  - GAME_DESIGN.md — 2457d93ee5c8780e692f51fb055eb67c2355049b
  - DECISION_LOG.md — 68d5e53730b779612897840e6bf79ec60f5168ab
  - WORK_QUEUE.md — b674b71e5db1e5daf977aaebfbc4ff4cf126a0d1
  - ROADMAP.md — 409d2b9d65e94f26dd58229f181cc2b54207b253
  - README.md — feb79484fa972b02816551661c1275e3a0f6d682
  - docs/README.md — a7c9b7c5d37df3ccc3ffe3be48b6b55582129f15
  - CHANGELOG.md — 5bf9bb65f030d286f6ffa7b88bcb174bb0a77767
- **Дополнительная проверка:** TEST-006 PASS; запись опубликована в docs/TEST_LOG.md, commit fa6cad359b9f2e12448a5cea22cee1bf9b8617c8.
- **Следующий шаг:** оформить математическую модель GAME-003 для трёх крыльев, ротативного двигателя, фиксированного винта, инерции вращения и сохраняемой команды газа.


## 2026-12-27 — GAME-003 — Математическая модель Fokker Dr.I

- **Запрос / цель:** разработать математическую архитектуру полёта выбранного Fokker Dr.I: аэродинамика триплана, шесть степеней свободы, двигатель, винт и управление мощностью.
- **Выполнено:** создана FLIGHT_MODEL_FOKKER_DR1.md с 6DOF уравнениями, кватернионной кинематикой, распределённой аэродинамикой трёх крыльев с интерференцией, отдельными хвостовыми поверхностями, моделью фиксированного винта, балансом момента ротативного двигателя, гироскопическими членами, сохраняемой командой газа и перечнем параметров, которые нужно калибровать. Уточнена историческая логика управления двигателем на основе руководства Oberursel U.I и родства Ur.II с Le Rhône 9J.
- **Изменённые / добавленные файлы:** docs/FLIGHT_MODEL_FOKKER_DR1.md, docs/GAME_DESIGN.md, docs/DECISION_LOG.md, docs/WORK_QUEUE.md, docs/ROADMAP.md, docs/AIRCRAFT_RESEARCH_FOKKER_DR1.md, README.md, docs/README.md, CHANGELOG.md, docs/DEVELOPMENT_LOG.md, docs/TEST_LOG.md.
- **Версия:** игровой код не менялся; новая игровая версия не создавалась; v0.1.0 остаётся неизменной.
- **Проверки:** будет выполнено повторное чтение и аудит опубликованных документов; численное моделирование и игровые тесты не запускались.
- **Результат:** инженерная спецификация-кандидат подготовлена; GAME-003 переведена в REVIEW; калибровочные данные вынесены в GAME-007.
- **Одобрение пользователя:** пользователь прямо попросил приступить к математической модели; это не означает одобрения конкретных численных коэффициентов или реализации.
- **Commit SHA публикации:**
  - FLIGHT_MODEL_FOKKER_DR1.md — 10a2d6f61ab7182dc12d5195289f4f7f3ae05807
  - GAME_DESIGN.md — f9a7ca556da6892bfe55a8224a3d8f3a958c0d35
  - AIRCRAFT_RESEARCH_FOKKER_DR1.md — 542f6d891df70de0778830f0b69a0494424941b0
  - DECISION_LOG.md — eec18f227a6a750dbf1a57cc494de6c47798d4d4
  - WORK_QUEUE.md — 2e16cf2ca51e7dd6364cffe6ce7ddf9aa6d4b35f
  - ROADMAP.md — a53189a3a5b9f29187171929c03db3e3666f66b0
  - README.md — 714906c3d74c3e8a0293e1902dfb8f798c7c127d
  - docs/README.md — b61b47d294a40b3ef6bda1d11fe8910ce869ccf8
  - CHANGELOG.md — c14d89eab79c3ecea10c5c2f6c65d702d5a95b84
- **Следующий шаг:** собрать недостающие аэродинамические/инерционные/пропеллерные данные и решить техстек перед отдельной кодовой версией.


## 2026-12-27 — GAME-005 — Commit-реестр v0.2.0 и документация

- **Commit SHA snapshot v0.2.0:** 09f01892426c4d06087ca7b8ad5565f5f2286fd8.
- **Commit SHA файлов snapshot:** index.html af3e60308a398af809e62fd4204d9a9ec0b3ae37; styles.css 3a841aaaf89ee84c501bc62d09bb470efd9ddd81; app.js 387a1bcb4bda154800cb9eb8d060d7068c634c20; README.md 09f01892426c4d06087ca7b8ad5565f5f2286fd8.
- **Commit SHA конфигурации CI:** c4231935d0496ce4c4658571283d1f9753aaac2f.
- **Commit SHA документации:** VERSION_REGISTRY.md 1117e10a60c95546bf1fe09a124b4492e0a6fcaf; WORK_QUEUE.md baef7765b66ff1a181e224d33338af42c3305fd2; ROADMAP.md 0cff2dec2a1cdbe905cba6994dab0c8971bd26ce; DECISION_LOG.md c4ccfc6980d024ee0143c9773c7d8caec441c657; GAME_DESIGN.md d6d6539eb7702332dec65e4fc2e6be484788aee2; README.md 66d3891e6b7af90cb16a3e295e538c7fd224f1a0; CHANGELOG.md f225ff9fc109c2dcee5697a011b58231196c33d9; ASSET_LOG.md 066c291ce60a75b250c9b7fbcfc4da8459adeb0e.
- **Следующий шаг:** получить результат локального запуска и браузерного тестирования v0.2.0; исправления вносить только отдельным следующим snapshot.


## v0.2.1 — standalone startup packaging fix (2026-12-27)
- Root cause: the v0.2.0 standalone bundle executed its inline game script in the document head before the deferred Babylon.js script ran and before the game DOM elements existed. The startup guard returned early, so the Start button never received its event handler.
- Fix: standalone bundle loads Babylon.js synchronously in the head and places the inline game script after the page markup, immediately before the closing body tag.
- New immutable files: `versions/v0.2.1/index.html`, `styles.css`, `app.js`, `README.md`; distributable: `dist/fokker-dr1-flight-v0.2.1.html`.
- Distribution commit: `518d5eee845eb7aa793684a484f46f9b1607893f`.
- Static validation: verified Babylon.js script precedes inline app code and app code is after the body start/DOM markup.
- Not tested: live iOS browser, desktop browser, WebGL rendering, flight controls, physics.
- v0.2.0 and v0.1.0 remain unchanged. v0.2.1 is proposed and has not been approved as the working version.


## v0.3.0 — playable Canvas flight build (2026-12-27)
- Added `versions/v0.3.0/fokker-dr1-flight.html` as a self-contained browser game with Canvas rendering, mobile joystick, throttle slider, rudder buttons, cockpit/chase views, flight telemetry, engine RPM/fuel, and keyboard controls.
- This is a 2D/2.5D game build; it does not meet the original full-3D simulator target. Do not describe it as a finished 3D simulator.
- Static file retrieval verified. No live browser, touch-device, gameplay or physics test has been performed.
- Status: proposed; user approval required before treating it as the working version.


## v0.4.1 — 3D free-flight build (2026-12-27)
- Created complete standalone HTML browser build at `versions/v0.4.1/index.html` and `dist/fokker-dr1-free-flight-v0.4.1.html`; README at `versions/v0.4.1/README.md`.
- Main game file commit: `5664861c2c5231b11fff0e6e5b5b938dae2e11db`; distribution commit: `d1f193bf26df63d02bdadc1fbd96524b0e02798d`.
- Implementation: Babylon.js 9.40.0, 3D Fokker Dr.I triplane with three wings, wing ribs, struts/wires, radial engine, cockpit and wheels; animated propeller; rolling terrain and procedural field texture; trees, valley river, airstrip/hangar and cloud clusters; chase and cockpit cameras; simplified free-flight force model; mobile joystick, throttle/mixture, rudder buttons, desktop controls.
- Static validation: inline JavaScript parsed successfully with Node.js `new Function()`; the external Babylon.js script precedes the game code. Verified the file was re-read from GitHub.
- Live browser/WebGL/gameplay validation remains NOT RUN. The available headless browser runner rejected both local HTTP and file navigation with `ERR_BLOCKED_BY_ADMINISTRATOR`; this is an environment limitation, not a successful gameplay test.
- A premature empty placeholder at `versions/v0.4.0/index.html` was accidentally committed (commit `99ca8113e23fd975b40bc4d7f9f719d4716366ad`). It is kept immutable; complete runnable snapshot is v0.4.1.
- Status: PROPOSED; not approved as working version. Prior versions remain untouched.


## v0.4.2 — flight handling refinement (2026-12-27)
- Built from the immutable v0.4.1 snapshot into new paths: `versions/v0.4.2/index.html`, `versions/v0.4.2/README.md`, `dist/fokker-dr1-free-flight-v0.4.2.html`.
- Main game snapshot commit: `478737ddc030e0963f803cf232d9f418c72595ee`; distribution commit: `e97be23840ce2c5cc5f224e1c04fdc75e68a21bb`.
- Fixed bank input direction so a right joystick deflection lowers the right wing. Changed the lift model from a speed-only placeholder to an angle-of-attack-based lift/drag approximation; set a trimmed initial pitch.
- Static validation on local distributable: inline JavaScript parsed successfully using Node.js `new Function()`; verified version label, angle-of-attack term and corrected roll sign.
- Browser/WebGL/iPhone interaction tests remain NOT RUN due the headless navigation restriction described in TEST-009.
- Status: PROPOSED; prior snapshots were not modified.


## v0.4.3 — initial lift correction (2026-12-27)
- Created `versions/v0.4.3/index.html`, `versions/v0.4.3/README.md`, and `dist/fokker-dr1-free-flight-v0.4.3.html`.
- Main file commit: `c4e4c07634953ae9dba29c920ccecd76ecda9b8e`; distribution commit: `a50c1fe15dd271c00e8d29c6197124a978c37728`.
- Diagnosis: the previous model computed lift as proportional only to angle of attack, giving almost zero lift near the initial trimmed attitude. v0.4.3 adds a baseline lift coefficient and neutral initial attitude.
- Static validation: embedded JavaScript parsed successfully with V8 `new Function()`; GitHub file was re-read.
- Live browser/WebGL/device test remains NOT RUN. Status PROPOSED.


## 2026-12-27 — v0.4.4 — startup trim and lift correction
- Created a new immutable version; v0.4.3 and earlier snapshots were not modified.
- Source audit found v0.4.3 initial state still used `FromEulerAngles(-.075,0,0)`, while resetFlight used neutral attitude. This mismatch could create negative angle of attack at spawn and suppress lift.
- Changed initial attitude to neutral and baseline lift coefficient to 0.40.
- Added matching standalone distribution and README.
- Static JavaScript parse passed. No browser/WebGL or device flight test was available.
- Status: PROPOSED; no working-version switch.


## v0.4.5 — 2026-12-27 procedural flight audio
- Added synthesized radial-engine tone and harmonic, RPM-linked propeller pulsing, and speed-responsive filtered airflow noise using the Web Audio API.
- Added an in-game sound toggle; audio initializes after the user's start gesture to satisfy browser autoplay policies.
- No external audio assets. Flight physics was not changed; the reported descent remains unresolved.
- Status: PROPOSED. Static syntax and source assertions passed; actual browser audio playback not tested.


## v0.4.6 — 2026-12-28 flight-model sign correction
- Corrected angle-of-attack sign so a nose-up attitude relative to the flight path yields positive alpha and increasing positive lift coefficient.
- Added a gentle positive-alpha nose-down restoring term and stronger angular-rate damping; adjusted post-critical-angle lift reduction and drag.
- Preserved v0.4.5 procedural engine/propeller/wind audio.
- Static JavaScript parse and mathematical sign/CL checks passed; actual browser flight behavior remains NOT RUN.
- Status: PROPOSED; user approval required before changing the working version.


## v0.4.7 — 2026-12-28 pitch joystick direction
- Fixed the pitch-control sign so pulling the mobile joystick toward the pilot raises the nose and pushing it forward lowers the nose.
- Corrected keyboard mapping to W nose-up / S nose-down.
- Preserved v0.4.6 angle-of-attack and stability changes and v0.4.5 audio.
- Static JavaScript parse and source assertions passed; actual browser/device input and flight tests remain NOT RUN.
- Status: PROPOSED; working version not switched.


## 2026-12-28 — v0.4.8 — более естественное управление Fokker Dr.I
- Источник: `versions/v0.4.7/index.html`; создан новый неизменяемый snapshot `versions/v0.4.8/index.html`.
- Изменены: прогрессивная кривая управляющего ввода; плавное следование поверхностей за командами; зависимость эффективности управления и демпфирования от динамического давления; оценка бокового скольжения и восстанавливающий момент рыскания.
- Визуальные элероны верхнего крыла, руль высоты и руль направления привязаны к сглаженным положениям управляющих поверхностей.
- Не заявляется полная 6DOF-физика: распределённая аэродинамика трёх крыльев, гироскопическая связь ротативного двигателя и исторически подтверждённые производные управления остаются будущими задачами.
- Snapshot commit: 118de1ea91865a1c6b4ffd13fe575b986f94cd6e; README commit: fa8d91347a8a9423ea300f5203d4d54372217a9a; standalone distribution commit: a56bad21eea00b56e3f21032e110ffa7febc78b6.
- Статус: PROPOSED; одобрение/переключение рабочей версии не выполнялось.


## 2026-12-28 — v0.4.9 — камера преследования самолёта
- Создан отдельный snapshot `versions/v0.4.9/index.html` на основе v0.4.8.
- Внешняя камера теперь следует за самолётом с плавным инерционным запаздыванием; точка взгляда сглаживается отдельно и вынесена вперёд по траектории.
- Переключение камеры и сброс полёта переинициализируют chase-camera state.
- Snapshot commit: 7e1fd30bb07b6902b44f55e3584d352241deace3; README commit: 185e94ef1dd1aa7de0350a9d9b2ce1890df25c99; standalone distribution commit: 17b4f49f188707d624547f31ebf1d927fddcbdf3.
- Статус: PROPOSED; рабочая версия не переключена.


## 2026-12-28 — v0.4.10 — вертикальный рычаг газа слева
- Источник: `versions/v0.4.9/index.html`; создан новый неизменяемый snapshot `versions/v0.4.10/index.html`.
- Газ вынесен в отдельный вертикальный блок слева от джойстика; верхнее положение — 100%, нижнее — 0%. Справа оставлены смесь, рулевые кнопки и сброс.
- Сохранены обработчик ввода газа, обновление процента, синхронизация с клавишами R/F и восстановление значения при сбросе.
- Snapshot commit: 887f1ed22e758e043a8b66dcf1027dcc18273b23; README commit: 7eacebb029b3d3624afc8cf1a8eae1ed91d3762d; standalone distribution commit: 2c92ff0eb70629609df494c4a6854cbe7193b180.
- JavaScript parse и source assertions: PASS. Визуальная браузерная, WebGL, мобильная сенсорная и игровая проверка: NOT RUN.
- Статус: PROPOSED; рабочая версия не переключена.

## 2026-12-28 — v0.4.11 — компактные авиационные приборы
- Источник: неизменяемый snapshot `versions/v0.4.10/index.html`; создан новый snapshot `versions/v0.4.11/index.html`.
- Удалена занимающая ширину строка цифровых readout скорости, высоты и курса; создан компактный адаптивный кластер из четырёх круглых приборов: указатель скорости, высотомер, авиагоризонт и компас.
- Стрелки скорости и высоты привязаны к текущим значениям состояния; компас поворачивает шкалу по курсу. Авиагоризонт получает крен из направлений локальных осей самолёта, тангаж — из вертикальной составляющей направления полёта.
- Обороты двигателя и топливо оставлены в компактной строке возле названия самолёта. Джойстик, газ, смесь, руль, камера, аудио и физика не менялись.
- Snapshot commit: 50909755c10b6bea2637a57023684548e76388b8; README commit: 80953ac8d8ca9e5ce33c9632a1364dfb1de9a4a7; standalone distribution commit: dfc93189341f205983eed3b5f50f3cf5d506f6c2.
- JavaScript parse, структурные assertions и проверки диапазонов шкал: PASS. Браузерный/WebGL рендеринг, реальные размеры на телефоне и визуальная проверка знака авиагоризонта: NOT RUN.
- Статус: PROPOSED; рабочая версия не переключена.

## 2026-12-28 — v0.4.12 — тахометр и топливомер
- Источник: `versions/v0.4.11/index.html`; создан новый неизменяемый snapshot `versions/v0.4.12/index.html`.
- Обороты и остаток топлива перенесены из строки рядом с названием самолёта в два круглых прибора: тахометр (0–1200 об/мин) и топливомер (0–52 л).
- Указатели и цифровые значения обновляются в `updateHud()` от `state.rpm` и `state.fuel`; расчёт двигателя и расход топлива не изменялись.
- Сохранены скорость, высота, авиагоризонт, компас, управление, камера и звук.
- Snapshot commit: a86236b63210eae980d98cc3c6c5a12d1df5927f; README commit: 7ea2f5e9d64062737f8cd955e12e58a50c7dc044; standalone distribution commit: 4dd1897f66163b5a07edd49260bd858bc0af15b5.
- JavaScript parse, source assertions, числовые проверки шкал: PASS. Браузер/WebGL, узкие экраны, мобильная визуальная проверка: NOT RUN.
- Статус: PROPOSED; рабочая версия не переключена.


## v0.4.13 — 2026-12-28 — визуальное окружение
- Создан отдельный неизменяемый снимок versions/v0.4.13/index.html и standalone-файл dist/fokker-dr1-free-flight-v0.4.13.html.
- Небо: процедурный купол, атмосферная дымка у горизонта, малоконтрастные перистые следы, ACES tone mapping.
- Земля: текстура полей 2048×2048 с нерегулярными контурами, строками посевов, лесополосами и дорогами; слегка уточнён рельеф; число инстансов деревьев увеличено с 210 до 330.
- Облака: 20 многослойных формаций, мягкие объёмные лопасти и медленный дрейф.
- updatePhysics и прежние controls/HUD/audio/camera logic не изменялись.
- Snapshot commit: 1d38c362573b2cb2477711db274764a0dcc131bd; README commit: fb62d3d4fd73abd508cad4444cac59cf63e60868; distribution commit: 904ae77e3ff32044b850b2733012854dba6848e0.
- Статус: PROPOSED; переключение рабочей версии не выполнялось.


## 2026-12-28 — v0.4.14 — усиление визуальной читаемости окружения
- Источник: `versions/v0.4.13/index.html`; создан новый snapshot `versions/v0.4.14/index.html` и standalone `dist/fokker-dr1-free-flight-v0.4.14.html`.
- Добавлены 64 самостоятельных рельефно-согласованных поля с шестью вариантами оттенка; плотность сетки земли увеличена с 176 до 208 subdivisions.
- Количество деревьев увеличено с 330 до 1050, часть деревьев организована в лесополосы.
- Облачные формации увеличены, добавлены семь ближних формаций у стартовой зоны; камера преследования приближена.
- updatePhysics, controls, HUD и audio logic сохранены без изменений.
- Snapshot commit: 191b4e8ec6989a426868d64fcd5a64df18087be6; README commit: db9b703afe7e57b856d847c43837c4a8e39c793d; distribution commit: 433a7971cbe92eaafe2e449107d4cdc00a711650.
- JavaScript parse и шесть source assertions: PASS. Браузер/WebGL/iPhone/FPS визуальная проверка: NOT RUN.
- Статус: PROPOSED; рабочая версия не переключена.


## 2026-12-28 — v0.4.15 — новая графическая основа сцены
- Источник: неизменяемый snapshot `versions/v0.4.14/index.html`; создан отдельный snapshot `versions/v0.4.15/index.html`, README и standalone distribution.
- Поверхность земли переработана в единый сельский ландшафт с нерегулярными полями, рядами посевов, лесными массивами, дорогами и bump-картой микрорельефа; 304 subdivisions. Удалены отдельные яркие геометрические плашки полей.
- Добавлены текстура коры и органически деформированные кроны деревьев; создано 930 tree instances.
- Облака получили мягкую альфа-текстуру и полупрозрачные слои; река — плоская лента, следующая поверхности рельефа.
- Геометрия трёх крыльев заменена на cambered/tapered airfoil meshes с рёбрами и тканой микрофактурой полотна.
- Переработаны атмосферное освещение, туман, ACES tone mapping и shadow mapping.
- updatePhysics сохранена побайтно относительно v0.4.14; controls, HUD, приборы и audio logic сохранены.
- Snapshot commit: 597f8c00993424390a3d64cea2a5128afe8fd1a0; README commit: 7686b669a30edf0d229070a325f4fdef6ff39b26; distribution commit: 9c5681b29462fd880a1b04d8ce31aa55e4f1f0b6.
- V8 syntax parse, static source assertions и точное сравнение updatePhysics: PASS. Browser/WebGL/iPhone/FPS rendering: NOT RUN.
- Статус: PROPOSED; одобрение и переключение рабочей версии не выполнялись.


## v0.4.16 — 2026-12-28
- На базе v0.4.15 выполнена стабилизация: прозрачные облака заменены непрозрачными материалами; отключены shadow mapping и vignette; снижена плотность тумана.
- Добавлены диагностические сообщения для ошибок инициализации, отрисовки кадра и изменения размера; HUD обновляется каждый кадр, включая паузу.
- Сохранены отдельные snapshot и standalone distribution; предыдущие версии не изменялись.
- Статические проверки: JS parse и DOM ID/guard assertions — см. TEST_LOG.
- Статус: PROPOSED, browser/WebGL visual test не выполнен, рабочая версия не переключена.

## v0.4.17
- Root cause from user screenshot: `makeLandscape()` called `shadowGenerator.addShadowCaster(...)` although no `shadowGenerator` was initialized after shadow mapping was disabled.
- Removed all stale shadow-caster calls. No intentional changes to flight physics, controls, or HUD logic.
- Status remains PROPOSED pending user validation and approval.

## v0.4.18
- Based on user-provided v0.4.17 runtime screenshot: game starts, aircraft is rendered, and instrument values are visible. Remaining visual concerns are dark terrain and disjointed dark cloud clusters.
- Increased ambient/hemispheric lighting, subtle terrain emissive contribution, reduced bump intensity, and brightened/denser cloud puffs.
- The two blue handles and translucent selection region in the screenshot may be iOS page-selection UI; sky-dome geometry was not changed on that uncertain evidence.
- Status remains PROPOSED; no working-version switch.
