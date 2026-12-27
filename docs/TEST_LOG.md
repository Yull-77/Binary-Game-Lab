# Журнал тестирования

Фиксируй каждый фактический запуск тестов, ручную проверку, сборку и проверку совместимости. Не объявляй тест успешным, если он не запускался.

## Формат записи

### YYYY-MM-DD — TEST-ID — Версия

- **Объект проверки:**
- **Среда / платформа:**
- **Команда или шаги:**
- **Ожидаемый результат:**
- **Фактический результат:**
- **Статус:** PASS / FAIL / BLOCKED / NOT RUN
- **Связанные ошибки:**
- **Commit SHA:**

---

## 2026-12-27 — TEST-001 — Проверка исходного состояния репозитория

- **Объект проверки:** доступ к приватному репозиторию и чтение исходного README.md.
- **Среда / платформа:** GitHub; ветка main.
- **Команда или шаги:** проверка списка доступных репозиториев и получение содержимого README.md через подключение GitHub.
- **Ожидаемый результат:** репозиторий доступен на чтение.
- **Фактический результат:** репозиторий Yull-77/Binary-Game-Lab найден, README.md прочитан.
- **Статус:** PASS для проверки доступа; игровые тесты не проводились.
- **Связанные ошибки:** нет данных.
- **Commit SHA:** будет указан после публикации этого документа.


## 2026-12-27 — TEST-002 — Проверка опубликованной документации

- **Объект проверки:** все 14 новых файлов документации.
- **Среда / платформа:** GitHub, репозиторий Yull-77/Binary-Game-Lab, ветка main.
- **Команда или шаги:** повторно получить каждый файл по его пути через GitHub и проверить успешное чтение.
- **Ожидаемый результат:** каждый новый файл существует и читается.
- **Фактический результат:** все 14 файлов прочитаны успешно.
- **Статус:** PASS.
- **Связанные ошибки:** не обнаружены.
- **Commit SHA:** результат обновления этого журнала возвращён GitHub.


## 2026-12-27 — TEST-003 — Проверка браузерной оболочки v0.1.0

- **Объект проверки:** HTML-страница и JavaScript браузерной оболочки.
- **Среда / платформа:** Node.js v22.16.0; Python 3.13.5; локальный HTTP server.
- **Команда или шаги:**
  - `node --check app.js`
  - разбор полного `index.html` встроенным Python HTMLParser;
  - проверка обязательных ID: `check-button`, `test-feedback`, `viewport-status`, `canvas-status`;
  - проверка ссылок на `styles.css` и `app.js`;
  - запуск `python3 -m http.server 8765` и HTTP GET к `/` и `/app.js`.
- **Ожидаемый результат:** синтаксис JavaScript корректен, HTML разбирается, необходимые элементы существуют, локальный сервер отдаёт страницу и скрипт.
- **Фактический результат:** все перечисленные проверки прошли; HTTP 200 для `/` и `/app.js`.
- **Статус:** PASS для локальных smoke tests.
- **Ограничения:** реальный визуальный запуск в браузере, проверка CSS-рендеринга и тестирование на разных браузерах/устройствах ещё не проводились.
- **Связанные ошибки:** не обнаружены в этих smoke tests.
- **Commit SHA:** v0.1.0, итоговое состояние файлов — `2142b034072c54c4c02478529ab77670c7239392`.


## 2026-12-27 — TEST-004 — Повторная проверка документации после уточнения концепции

- **Объект проверки:** обновлённые GDD, журнал решений, очередь задач и дорожная карта.
- **Среда / платформа:** GitHub, репозиторий Yull-77/Binary-Game-Lab, ветка main.
- **Команда или шаги:** прочитать обновлённые документы по каждому пути через GitHub.
- **Ожидаемый результат:** документы доступны и содержат актуальную концепцию моторного самолёта и требование ручки газа.
- **Фактический результат:** обновления записаны и получены от GitHub с новыми blob SHA; отдельная проверка всех обновлённых файлов будет выполнена после публикации журналов.
- **Статус:** PASS для записи и чтения GDD/Decision Log/Work Queue/Roadmap; визуальные и игровые тесты не проводились.
- **Ограничения:** никакая новая игровая физика или ручка газа ещё не реализована.
- **Связанные ошибки:** не зарегистрированы.
- **Commit SHA:** GDD 5cc0153c01579745568d4eefe765168acaa55f91; DECISION_LOG e8da4da35338c84efd532ed2f6cc3791912cb2a6; WORK_QUEUE 77eb97b195aa95bf73041f0e7d6adc9cedd37862; ROADMAP 89ec6fb78a0349dee019d9d444456af528a72330.


## 2026-12-27 — TEST-005 — Проверка согласованности обновлённой концепции

- **Объект проверки:** README, GDD, Decision Log, Work Queue, Roadmap, Development Log, Test Log, Changelog; неизменность файлов v0.1.0.
- **Среда / платформа:** GitHub, Yull-77/Binary-Game-Lab, ветка main.
- **Команда или шаги:** повторно прочитать каждый указанный файл через GitHub по пути; сверить наличие требований о моторном самолёте и ручке газа; сравнить SHA файлов v0.1.0 с ранее зафиксированными.
- **Ожидаемый результат:** все документы читаются и содержат новую согласованную концепцию; первоначальная версия кода не меняется.
- **Фактический результат:** все 8 документов прочитаны; в README, GDD, Decision Log, Work Queue, Roadmap, Development Log, Test Log и Changelog присутствуют моторная концепция и/или требование ручки газа. SHA файлов v0.1.0 не изменились: README 6a18a18157e106b5462f18e2bd93a573c4ca71e5; index.html d93b8e3a1f34173c3dd654ceac7c71453472f567; styles.css 6d0182e2768135e5a515aa5d33f975082d93ea4b; app.js dad6da4e8f3b5f65cc89e7c05b0aaa9e268ced7b.
- **Статус:** PASS для проверки документации и неизменности snapshot; игровые физические тесты не проводились.
- **Связанные ошибки:** не обнаружены.
- **Commit SHA:** публикация этой записи вернула отдельный commit GitHub.


## 2026-12-27 — TEST-006 — Проверка публикации технической справки Fokker Dr.I

- **Объект проверки:** новая техническая справка и связанные проектные документы.
- **Среда / платформа:** GitHub, Yull-77/Binary-Game-Lab, ветка main.
- **Команда или шаги:** получить обновлённые документы по путям через GitHub; проверить наличие источников, технических разделов, статусов REVIEW/TODO и неизменность snapshot v0.1.0.
- **Ожидаемый результат:** исследовательская справка доступна; GDD и журналы ссылаются на неё; игровой код не меняется.
- **Фактический результат:** все 10 связанных документов (исследовательская справка, GDD, Decision Log, Work Queue, Roadmap, README, Changelog, Development Log, Test Log и индекс docs) повторно получены из GitHub и доступны. В исследовательской справке найдены разделы о двигателе, винте, органах управления и источниках. В Work Queue задача GAME-002 имеет статус REVIEW, GAME-003 остаётся TODO. SHA файлов неизменяемого snapshot v0.1.0 совпадают с ранее зафиксированными: README 6a18a18157e106b5462f18e2bd93a573c4ca71e5; index.html d93b8e3a1f34173c3dd654ceac7c71453472f567; styles.css 6d0182e2768135e5a515aa5d33f975082d93ea4b; app.js dad6da4e8f3b5f65cc89e7c05b0aaa9e268ced7b.
- **Статус:** PASS для публикации и повторного чтения документации; PASS для проверки неизменности v0.1.0. Игровые/браузерные тесты не запускались, поскольку игровой код не изменялся.
- **Связанные ошибки:** не обнаружены в проверке документации.
- **Commit SHA связанных изменений:** справка 46a91fb334d2c4d923d3d1f8ec73f1a300ee8303; GDD 2457d93ee5c8780e692f51fb055eb67c2355049b; Decision Log 68d5e53730b779612897840e6bf79ec60f5168ab; Work Queue b674b71e5db1e5daf977aaebfbc4ff4cf126a0d1; Roadmap 409d2b9d65e94f26dd58229f181cc2b54207b253; README feb79484fa972b02816551661c1275e3a0f6d682; docs index a7c9b7c5d37df3ccc3ffe3be48b6b55582129f15; Changelog 5bf9bb65f030d286f6ffa7b88bcb174bb0a77767; Development Log 5de0de4f0d46b27de1a9f2585c0302d27e23eac5.


## 2026-12-27 — TEST-007 — Публикация спецификации полётной модели

- **Объект проверки:** FLIGHT_MODEL_FOKKER_DR1.md и связанные документы.
- **Среда / платформа:** GitHub, Yull-77/Binary-Game-Lab, ветка main.
- **Команда или шаги:** повторно получить опубликованные документы и проверить доступность спецификации, статус GAME-003, ссылки на документы и неизменность файлов v0.1.0.
- **Ожидаемый результат:** спецификация и связанные записи доступны; v0.1.0 не изменяется.
- **Фактический результат:** повторно прочитаны FLIGHT_MODEL_FOKKER_DR1.md, GAME_DESIGN.md, AIRCRAFT_RESEARCH_FOKKER_DR1.md, DECISION_LOG.md, WORK_QUEUE.md, ROADMAP.md, README.md, docs/README.md, CHANGELOG.md, DEVELOPMENT_LOG.md и TEST_LOG.md; все файлы существуют и доступны. Проверены признаки 6DOF, взаимодействия трёх крыльев, гироскопической связи, модели фиксированного винта и сохраняемой команды газа. GAME-003 имеет статус REVIEW, GAME-007 — TODO. SHA файлов неизменяемого snapshot v0.1.0 совпадают с исходным аудитом: README 6a18a18157e106b5462f18e2bd93a573c4ca71e5; index.html d93b8e3a1f34173c3dd654ceac7c71453472f567; styles.css 6d0182e2768135e5a515aa5d33f975082d93ea4b; app.js dad6da4e8f3b5f65cc89e7c05b0aaa9e268ced7b.
- **Статус:** PASS для публикации/чтения документации и неизменности v0.1.0. Численная валидация уравнений, игровые тесты и браузерное тестирование NOT RUN; код модели не создавался.
- **Связанные ошибки:** не выявлены при аудите документов; открытые численные данные отмечены в спецификации.
- **Commit SHA публикации документов:** FLIGHT_MODEL_FOKKER_DR1.md 10a2d6f61ab7182dc12d5195289f4f7f3ae05807; GAME_DESIGN.md f9a7ca556da6892bfe55a8224a3d8f3a958c0d35; AIRCRAFT_RESEARCH_FOKKER_DR1.md 542f6d891df70de0778830f0b69a0494424941b0; DECISION_LOG.md eec18f227a6a750dbf1a57cc494de6c47798d4d4; WORK_QUEUE.md 2e16cf2ca51e7dd6364cffe6ce7ddf9aa6d4b35f; ROADMAP.md a53189a3a5b9f29187171929c03db3e3666f66b0; README.md 714906c3d74c3e8a0293e1902dfb8f798c7c127d; docs/README.md b61b47d294a40b3ef6bda1d11fe8910ce869ccf8; CHANGELOG.md c14d89eab79c3ecea10c5c2f6c65d702d5a95b84; DEVELOPMENT_LOG.md bfd2e3f64256d5297b7b8bfd9f86155315620663.


## 2026-12-27 — TEST-008 — Аудит файлов v0.2.0

- **Объект проверки:** snapshot v0.2.0 и его связанная документация.
- **Среда / платформа:** GitHub, Yull-77/Binary-Game-Lab, ветка main.
- **Команда или шаги:** повторно получить четыре файла v0.2.0 через GitHub; проверить наличие и непустое содержимое; сравнить snapshot commit SHA; проверить регистрацию версии и инструкцию запуска.
- **Ожидаемый результат:** все четыре файла доступны; v0.2.0 зарегистрирована как PROPOSED; v0.1.0 остаётся неизменной.
- **Фактический результат:** повторное чтение GitHub доступно для четырёх файлов; запись версии и инструкции опубликованы. SHA каталога snapshot — 09f01892426c4d06087ca7b8ad5565f5f2286fd8. Четыре файла v0.1.0 сохраняют прежние SHA (README 6a18a18157e106b5462f18e2bd93a573c4ca71e5; index.html d93b8e3a1f34173c3dd654ceac7c71453472f567; styles.css 6d0182e2768135e5a515aa5d33f975082d93ea4b; app.js dad6da4e8f3b5f65cc89e7c05b0aaa9e268ced7b).
- **Статус:** PASS для наличия/чтения GitHub-файлов и неизменности v0.1.0. JavaScript syntax, HTML parser, локальный HTTP smoke test, WebGL rendering и реальная проверка flight handling — NOT RUN. Попытка скачать исходник в контейнер для node --check завершилась DNS-ошибкой raw.githubusercontent.com. GitHub Actions workflow создан (commit c4231935d0496ce4c4658571283d1f9753aaac2f), но список запусков пуст; результат CI отсутствует.
- **Связанные ошибки:** runtime-дефекты пока неизвестны, потому что браузерный тест не выполнен. Ограничения модели перечислены в versions/v0.2.0/README.md.
- **Commit SHA:** запись опубликована после обновления документации.


## TEST-009 — v0.4.1 standalone 3D build
- **Date:** 2026-12-27
- **Static JS parse:** PASS — embedded application script compiled with Node.js `new Function()`.
- **Load order:** PASS — Babylon.js CDN script is in the document head, application code is after the parsed page markup.
- **GitHub artifact:** PASS — v0.4.1 game and standalone distribution files were created and re-read.
- **Desktop browser / WebGL:** NOT RUN — headless Chromium navigation to both local HTTP and file URLs was blocked by the execution environment (`ERR_BLOCKED_BY_ADMINISTRATOR`).
- **iPhone Safari / touch controls / gameplay / flight model:** NOT RUN.
- **Conclusion:** source package exists and passes static parsing; do not mark gameplay or rendering as tested. User approval is still required before any working-version switch.


## TEST-010 — v0.4.2 handling refinement
- **Date:** 2026-12-27
- **JavaScript syntax:** PASS — inline application script compiles with Node.js `new Function()`.
- **Version / physics source checks:** PASS — v0.4.2 label, angle-of-attack lift formula and corrected right-roll input are present.
- **GitHub files:** created as immutable version and distribution paths; retrieval check pending in this log entry.
- **Live browser / WebGL / iPhone controls / gameplay:** NOT RUN. Do not claim runtime success.
- **Status:** Static checks pass; gameplay is unverified; proposed build only.


## TEST-011 — v0.4.3 initial lift correction
- Date: 2026-12-27
- JavaScript syntax: PASS (V8 parse via `new Function()`).
- GitHub file retrieval: PASS.
- Lift/trim source patch presence: PASS.
- Actual flight behavior, WebGL, mobile and desktop browser: NOT RUN. This correction is reasoned from the source, not confirmed by runtime testing.


## TEST-012 — v0.4.4 startup trim correction
- Date: 2026-12-27
- Source audit: PASS — confirmed v0.4.3 initial quaternion used -0.075 rad while reset used 0 rad.
- Patch assertions: PASS — v0.4.4 initial quaternion is neutral and baseline lift coefficient is 0.40.
- JavaScript syntax: PASS — inline application script compiled with V8 `new Function()`.
- GitHub immutable snapshot and distribution: created; commit SHAs recorded in version registry after creation.
- Browser/WebGL, iPhone Safari, live flight and handling: NOT RUN. Do not claim the aircraft has been verified to stay airborne.
- Status: static checks only; proposed build.


## TEST-013 — v0.4.5 procedural audio
- Date: 2026-12-27
- JavaScript syntax: PASS (V8 `new Function()`).
- Source assertions: PASS — sound toggle, Web Audio API, engine oscillators, RPM-linked modulation, wind noise and per-frame parameter updates are present.
- GitHub immutable snapshot and standalone distribution created.
- Actual browser/phone audio playback: NOT RUN. Flight model unchanged; user-reported descent remains unresolved.
- Status: static checks only; proposed build.


## TEST-014 — v0.4.6 angle-of-attack correction
- Date: 2026-12-28
- JavaScript syntax: PASS (V8 `new Function()`).
- Formula assertions: PASS — positive nose-up alpha is computed as the negative body-up/airflow dot-product arcsine; restoring pitch term uses the corrected sign.
- Numerical trend check: PASS — at nose-up 0°, 5°, 10°, alpha is 0°, 5°, 10° and the linear CL stage rises approximately 0.400, 0.732, 1.063 before stall limiting.
- Audio regression source checks: PASS — engine/propeller/wind AudioContext code and sound toggle retained.
- Actual browser/WebGL/device gameplay and real flight handling: NOT RUN. Do not state that stable flight is confirmed.
- Status: static/source-level checks only; proposed build.


## TEST-015 — v0.4.7 pitch joystick direction
- Date: 2026-12-28
- JavaScript syntax: PASS (V8 new Function()).
- Source assertions: PASS — pull-back joystick input now drives nose-up pitch; push-forward drives nose-down; W/S keyboard mapping is W nose-up and S nose-down.
- GitHub immutable snapshot and standalone distribution created.
- Browser/device interaction and real flight: NOT RUN.
- Status: static checks only; proposed build.


## TEST-016 — v0.4.8 handling refinement
- Дата: 2026-12-28.
- JavaScript syntax: PASS — inline script compiled with V8 `new Function()`.
- Source assertions: PASS — progressive input curve, actuator lag, dynamic-pressure scaling, aileron/elevator/rudder state and sideslip yaw term are present; legacy direct-control formula removed.
- Numerical trend checks: PASS — control authority increases with airspeed and decreases with altitude; small joystick inputs are softened and full input remains full-scale.
- GitHub immutable snapshot and standalone distribution: created; commit SHAs recorded in development log and version registry.
- Browser/WebGL rendering, touch controls on a real device, and actual flight response: NOT RUN.
- Status: source/static checks only; PROPOSED build; no working-version switch.


## TEST-017 — v0.4.9 chase camera
- Дата: 2026-12-28.
- JavaScript syntax: PASS — inline script compiled with V8 `new Function()`.
- Source assertions: PASS — smoothed camera position/target, aircraft-relative offset, forward look-ahead and reset initialization present.
- Numerical smoothing checks: PASS — exponential interpolation is positive, bounded and frame-rate-aware for 30/60 FPS.
- GitHub immutable snapshot and standalone distribution: created; exact content re-read verification pending in this entry.
- Browser/WebGL visual tracking and real-device testing: NOT RUN.
- Status: source/static checks only; PROPOSED.


## TEST-018 — v0.4.10 vertical throttle control
- Дата: 2026-12-28.
- JavaScript syntax: PASS — inline script compiled with V8 `new Function()`.
- Source assertions: PASS — standalone vertical 0–100 throttle range on left; existing throttle input handler, HUD percentage, reset value and R/F keyboard synchronization retained; mixture slider remains on right.
- GitHub immutable snapshot, README and standalone distribution created.
- Browser/WebGL layout, Safari/Chrome vertical-range rendering, real-device touch/drag and gameplay: NOT RUN.
- Status: static/source-level checks only; PROPOSED.

## TEST-019 — v0.4.11 compact flight instruments
- Дата: 2026-12-28.
- JavaScript syntax: PASS — встроенный скрипт скомпилирован через V8 `new Function()`.
- Source assertions: PASS — четыре прибора (скорость, высота, авиагоризонт, курс), обновление стрелок/шкалы/элементов, компактные media queries; старые широкие digital readouts удалены.
- Numerical checks: PASS — шкалы указателей проверены на минимуме, середине, максимуме и насыщении диапазона.
- Управление газа, смесь, джойстик, камера и старые ключевые элементы сохранены в HTML.
- GitHub snapshot, README и standalone distribution созданы; точное повторное чтение файлов проверяется после публикации.
- Браузер/WebGL, разные размеры экрана, Safari/Chrome, мобильное касание и фактическое визуальное поведение авиагоризонта: NOT RUN.
- Статус: статические проверки; PROPOSED; рабочая версия не переключена.

## TEST-020 — v0.4.12 RPM and fuel gauges
- Дата: 2026-12-28.
- JavaScript syntax: PASS — inline script compiled with V8 `new Function()`.
- Source assertions: PASS — тахометр и топливомер имеют отдельные SVG-стрелки и значения, оба обновляются от state; прежние четыре прибора сохранены; цифровые readouts RPM/fuel из верхней панели удалены.
- Numerical checks: PASS — обе шкалы проверены на минимуме, середине и максимуме.
- GitHub snapshot, README и standalone distribution созданы; exact read-back verification выполняется после публикации.
- Browser/WebGL, mobile viewport, Safari/Chrome visual rendering: NOT RUN.
- Status: static checks only; PROPOSED; no working-version switch.


## TEST-021 — v0.4.13 immersive environment graphics
- Дата: 2026-12-28.
- JavaScript syntax: PASS — inline script compiled with V8 new Function().
- Source assertions: PASS — atmospheric sky dome, ACES tone mapping, 2048×2048 terrain texture, crop-row/field-detail code, terrain subdivision increase, layered cloud lobes, drifting cloud update and legacy HUD/controls are present.
- Regression check: PASS — updatePhysics function is byte-for-byte unchanged from v0.4.12.
- GitHub immutable snapshot, README and standalone distribution created; exact read-back verification follows.
- Desktop/mobile browser, Babylon.js WebGL rendering, performance/FPS, Safari/Chrome and visual inspection: NOT RUN.
- Status: static checks only; PROPOSED; working version unchanged.


## TEST-022 — v0.4.14 terrain and cloud readability
- Дата: 2026-12-28.
- JavaScript syntax: PASS — inline script compiled with V8 `new Function()`.
- Source assertions: PASS — 64 terrain-conforming field patches, 1050 tree instances, 208 terrain subdivisions, seven added nearby cloud formations, enlarged cloud lobes and closer chase camera.
- Regression scope: updatePhysics, input handlers, HUD and audio source retained from v0.4.13.
- GitHub immutable snapshot, README and standalone distribution created; exact read-back verification pending.
- Browser/WebGL rendering, Safari/iOS device appearance and FPS: NOT RUN.
- Status: static checks only; PROPOSED; working version unchanged.


## TEST-023 — v0.4.15 visual pipeline rebuild
- Дата: 2026-12-28.
- JavaScript syntax: PASS — inline application script compiled using V8 `new Function()`.
- Source assertions: PASS — version/title, 304-subdivision terrain, terrain micro-normal detail, airfoil mesh, soft cloud alpha texture, river ribbon, retained joystick, throttle, fuel gauge and physics regression.
- Regression check: PASS — `updatePhysics(dt)` is byte-for-byte identical to v0.4.14.
- GitHub snapshot, README and standalone distribution created; exact content read-back verification recorded separately after publication.
- Browser/WebGL rendering, Safari/iPhone visual appearance, GPU load and FPS: NOT RUN. This entry does not claim photorealistic output has been confirmed on screen.
- Status: static/source checks only; PROPOSED; working version unchanged.


## TEST-024 — v0.4.16 render/HUD safeguards
- JavaScript syntax parse: PASS.
- DOM reference check: PASS — все `$(id)` соответствуют существующим DOM ID..
- Startup/frame error guards: PASS.
- Opaque cloud material and shadows disabled: PASS.
- HUD update while paused: PASS.
- Browser/WebGL/Safari/iPhone visual test: NOT RUN; не заявляется как проверенный.
- Status: PROPOSED; рабочая версия не переключена.

## TEST-025 — v0.4.17 static regression check
- PASS: no `shadowGenerator.addShadowCaster` references remain in v0.4.17 source.
- PASS: source snapshot and distribution were created from the same patched content.
- NOT RUN: real iPhone Safari/WebGL runtime test; user confirmation required.

## TEST-026 — v0.4.18 static checks
- PASS: v0.4.17 stale `shadowGenerator.addShadowCaster` calls remain absent.
- PASS: terrain light-lift and lower bump settings present.
- PASS: cloud lightening and increased puff density settings present.
- NOT RUN: real iPhone Safari/WebGL visual regression test. User visual confirmation required.
