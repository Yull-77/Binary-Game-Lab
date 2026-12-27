# Журнал изменений

Этот журнал ведётся в хронологическом порядке. Новые записи добавляются, старые не удаляются и не переписываются. Здесь фиксируются заметные изменения проекта; подробности разработки находятся в `docs/DEVELOPMENT_LOG.md`.

## 2026-12-27 — Документационная основа

- Добавлены правила работы агентов и разработчиков в `AGENTS.md`.
- Добавлен статус рабочей версии в `WORKING_VERSION.md`.
- Подготовлены журналы разработки, решений, тестов, ошибок, ресурсов и версий.
- Игровой код не изменялся.
- Игровая версия не выпускалась и не активировалась.

## 2026-12-27 — v0.1.0 (PROPOSED) — Первая браузерная оболочка

- Добавлена адаптивная стартовая страница браузерной игры.
- Добавлены панель состояния проекта, игровая область-заглушка и самопроверка загрузки HTML/CSS/JavaScript.
- Добавлена инструкция запуска через локальный HTTP-сервер Python.
- Игровая механика, уровни и сохранения пока не реализованы.
- Версия ожидает проверки и явного одобрения; рабочую версию проекта не меняли.


## 2026-12-27 — Подтверждение концепции авиасимулятора

- Зафиксирована концепция реалистичного 3D авиасимулятора свободного полёта на планере эпохи Первой мировой войны.
- Основной вид: от первого лица.
- Управление: кнопками клавиатуры.
- Основной приоритет: правдоподобная аэродинамика и поведение планера.
- Конкретная модель аппарата и 3D движок пока не утверждены.
- См. `docs/GAME_DESIGN.md` и `docs/DECISION_LOG.md`.


## 2026-12-27 — Уточнение концепции: моторный самолёт Первой мировой

- Уточнено, что симулятор изображает моторный самолёт Первой мировой войны с двигателем и воздушным винтом, а не безмоторный планер.
- Добавлено требование к ручке газа: последнее установленное положение сохраняется после отпускания клавиши.
- Фактические обороты двигателя рассчитываются отдельно от положения ручки и зависят от режима двигателя, винта и нагрузки.
- Конкретная модель самолёта и силовая установка пока не выбраны.
- v0.1.0 и игровой код не изменялись.


## 2026-12-27 — Выбор исторического самолёта: красный Fokker Dr.I

- Пользователь выбрал немецкий красный Fokker Dr.I с тремя ярусами крыльев — триплан.
- Визуальный ориентир — самолёт Манфреда фон Рихтгофена («Красного барона»).
- В GDD, журнал решений, очередь задач, дорожную карту и README внесён выбранный самолёт.
- Двигатель, винт, точная окраска/маркировка и лётные характеристики остаются предметом исторической проверки.
- Игровой код не изменялся; новая игровая версия не создавалась, рабочая версия не менялась.


## 2026-12-27 — Историко-техническое исследование Fokker Dr.I

- Добавлена справка docs/AIRCRAFT_RESEARCH_FOKKER_DR1.md с музейными и историко-техническими источниками.
- Зафиксирован предварительный базовый вариант силовой установки: ротативный Oberursel Ur.II, 9 цилиндров, около 110 л.с.; винт — деревянный, двухлопастный, фиксированного шага, около 2,60–2,62 м.
- Описаны конструкция трёх крыльев, управление, минимальный набор приборов, характеристики и неопределённости окраски.
- Отдельно отмечены отличия музейных реплик от оригинального самолёта и необходимость точной проверки конфигурации 425/17.
- Игровой код и версия v0.1.0 не изменялись; рабочая версия не менялась.


## 2026-12-27 — Математическая спецификация полёта Fokker Dr.I

- Добавлена docs/FLIGHT_MODEL_FOKKER_DR1.md: корпусная 6DOF модель, кватернион, силы и моменты, взаимодействие трёх крыльев, органы управления, ротативный двигатель, фиксированный винт, гироскопическая связь и план калибровки.
- Уточнена модель управления Oberursel: основная сохраняемая команда мощности, отдельная топливная коррекция и отдельное состояние зажигания; блимпинг не заменяет основной рычаг.
- В историческую справку добавлено уточнение по заводскому руководству Oberursel U.I 100 PS; отмечено, что оно не является прямой документацией Ur.II.
- GAME-003 переведена в REVIEW: математическая архитектура описана, численная калибровка и реализация не выполнены.
- Игровой код и v0.1.0 не изменялись; рабочая версия не менялась.


## 2026-12-27 — v0.2.0 (PROPOSED) — Первый 3D-прототип Fokker Dr.I

- Добавлен отдельный неизменяемый снимок versions/v0.2.0/: HTML, CSS, JavaScript и инструкция запуска.
- Добавлена процедурная 3D-модель красного триплана Fokker Dr.I со стойками, расчалками, винтом, шасси и немецкой маркировкой.
- Добавлены вид из кабины и внешняя камера, открытая сцена, ландшафт и облака.
- Добавлены свободный полёт, управление по трём осям, сохраняемая команда мощности, отдельная коррекция смеси, выключение зажигания, RPM, топливо и телеметрия.
- Используется закреплённый Babylon.js 9.40.0 CDN для прототипа; self-hosting и production tech stack остаются открытыми.
- Физика в v0.2.0 упрощённая и предварительная; полная 6DOF спецификация пока не реализована, численная калибровка не проведена.
- Статус версии — PROPOSED; пользовательское браузерное тестирование и одобрение ожидаются. Рабочая версия не менялась.


## v0.2.1 — 2026-12-27
- Fixed standalone HTML script execution order: Babylon.js now loads before the inline game code, and the game code runs after the page DOM is parsed.
- Added immutable version files under `versions/v0.2.1/` and standalone distributable `dist/fokker-dr1-flight-v0.2.1.html`.
- The v0.2.0 files were not modified or deleted.
- Status: proposed; static script-order check passed. Live browser/iOS gameplay testing remains pending.


## v0.3.0 — 2026-12-27
- Added a standalone, touch-friendly Canvas flight-game build with a visible red Fokker Dr.I, scrolling terrain/clouds, chase and cockpit presentation, persistent throttle, engine RPM, and keyboard/touch flight controls.
- This is a 2D/2.5D playable prototype, not the promised full 3D simulator.
- Status: proposed; not approved as the working version. Browser/device playtesting remains pending.


## v0.4.1 — 2026-12-27
- Added a true 3D free-flight scene for the Fokker Dr.I using Babylon.js 9.40.0: detailed three-wing aircraft mesh, animated propeller, cockpit, landing gear, rural terrain, fields, river, trees, hangar, runway and 3D cloud clusters.
- Added mobile joystick, throttle and mixture sliders, rudder buttons, chase/cockpit cameras, pause/reset and desktop keyboard controls.
- The build is an early 3D gameplay prototype with simplified flight dynamics; it is not a finished or historically validated simulator.
- v0.4.1 is PROPOSED and does not replace the working version without user approval.
- Note: an empty v0.4.0 placeholder file was committed prematurely (commit `99ca8113e23fd975b40bc4d7f9f719d4716366ad`). It is retained unchanged; the complete build is v0.4.1.


## v0.4.2 — 2026-12-27
- Tuned free-flight dynamics using an angle-of-attack lift/drag approximation and corrected the right-roll control direction.
- Refined initial trimmed attitude and updated the standalone HTML title/version label.
- v0.4.2 is PROPOSED; it has not been browser/device tested and does not replace the working version.


## v0.4.3 — 2026-12-27
- Fixed an early-flight descent issue by adding baseline wing lift at zero angle of attack and resetting initial attitude to neutral trim.
- New immutable version and standalone distribution; prior versions retained unchanged.
- Status: PROPOSED; static JavaScript parse passed, live browser testing pending.


## [0.4.4] - 2026-12-27
- Fixed the actual startup trim defect: initial aircraft quaternion in v0.4.3 still had a -0.075 rad pitch despite reset using neutral attitude, producing negative angle of attack and insufficient lift.
- Set initial attitude to neutral and raised zero-angle baseline lift coefficient from 0.36 to 0.40.
- New immutable snapshot: `versions/v0.4.4/`; standalone distribution: `dist/fokker-dr1-free-flight-v0.4.4.html`.
- Status: PROPOSED. Static syntax check passed; browser/WebGL and actual flight behavior not tested.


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


## v0.4.8 — 2026-12-28 управление с аэродинамической реакцией
- Добавлены плавное движение управляющих поверхностей и прогрессивная чувствительность джойстика.
- Реакция тангажа, крена и рыскания зависит от динамического давления; добавлены отдельные демпфирование и восстанавливающая реакция на скольжение.
- Сохранены звуковая система, 3D-сцена, самолёт и исправленное направление тангажа из v0.4.7.
- Статус: PROPOSED. Браузерная/устройственная проверка не выполнялась; рабочая версия не переключена.


## v0.4.9 — 2026-12-28 плавная камера преследования
- Внешняя камера плавно следует за самолётом с инерционным запаздыванием, учитывает ориентацию и смотрит немного вперёд по траектории.
- Камера кабины и модель полёта не изменялись.
- Статус: PROPOSED; визуальная проверка в браузере не выполнена.


## v0.4.10 — 2026-12-28 левый вертикальный рычаг газа
- Газ перенесён из правого горизонтального блока в отдельный вертикальный ползунок слева; 100% сверху, 0% снизу.
- Значение газа отображается в процентах; управление мышью/касанием, сброс и клавиши R/F продолжают синхронизироваться с состоянием двигателя.
- Джойстик, смесь, руль направления, камера, звук и физическая модель сохранены.
- Новая версия PROPOSED; браузерная и реальная сенсорная проверка не выполнены.

## v0.4.11 — 2026-12-28 компактная приборная панель и авиагоризонт
- Широкая цифровая строка скорости/высоты/курса заменена компактным рядом круглых приборов.
- Добавлены аналоговые указатели скорости и высоты, динамический авиагоризонт и курсовой компас.
- Обороты двигателя и остаток топлива перенесены в компактную строку рядом с названием самолёта.
- Управление, физика полёта, камера и звук не изменялись.
- JavaScript parse, структурные assertions и числовые проверки шкал: PASS; браузерная и мобильная визуальная проверка: NOT RUN.
- Статус: PROPOSED; рабочая версия не переключена.

## v0.4.12 — 2026-12-28 тахометр и указатель топлива
- Цифровые обороты и остаток топлива удалены из строки возле названия самолёта.
- Добавлены аналоговый тахометр 0–1200 об/мин и указатель топлива 0–52 л; стрелки и значения связаны с текущими state.rpm/state.fuel.
- Сохранены четыре прибора v0.4.11; управление и физика не менялись.
- JavaScript parse, source assertions и числовые проверки шкал: PASS; браузерная/мобильная визуальная проверка: NOT RUN.
- Статус: PROPOSED; рабочая версия не переключена.


## [v0.4.13] — 2026-12-28 — PROPOSED
- Added a procedural atmospheric sky dome with blue zenith, horizon haze and subtle cirrus texture.
- Enabled ACES tone mapping and refined ambient/sun lighting.
- Rebuilt the agricultural ground texture at 2048×2048 with irregular field parcels, crop rows, tree belts and country lanes.
- Added finer rolling-terrain variation and increased tree instances.
- Reworked cumulus clouds into layered rounded formations and added slow cloud drift.
- Flight physics, controls, cameras, sound and six flight instruments are unchanged.
- Browser/WebGL and device visual tests are not yet run; proposal only.


## [v0.4.14] — 2026-12-28 — усиленная читаемость ландшафта
- Добавлены 64 отдельные поверхности сельскохозяйственных участков, подогнанные по высоте рельефа.
- Увеличена плотность деревьев и сформированы лесополосы; число деревьев увеличено до 1050.
- Облачные формации увеличены, добавлены ближе к стартовой зоне; внешняя камера приближена к самолёту.
- Уточнена сетка рельефа (208 subdivisions) и усилена яркость текстуры земли.
- Физика полёта, управление, звук и приборы не изменялись.
- JavaScript parse и source assertions: PASS. Реальный браузер/WebGL/mobile rendering: NOT RUN.
- Статус: PROPOSED; рабочая версия не переключена.


## [v0.4.15] — 2026-12-28 — переработка графической основы
- Переработана процедурная поверхность сельской местности: нерегулярные поля, посевные ряды, лесные массивы и дороги объединены в одну детализированную карту; добавлена микрорельефная bump-карта.
- Сетка рельефа увеличена до 304 subdivisions, изменена функция высот.
- Деревья получили текстуру коры и более органичную деформированную геометрию крон; число инстансов — 930.
- Облака получили мягкую альфа-текстуру и дополнительные полупрозрачные слои; река заменена лентой воды, повторяющей рельеф.
- Три крыла самолёта заменены на профилированную геометрию с выпуклым профилем, сужением к законцовкам и тонкими рёбрами; добавлена микрофактура ткани.
- Переработаны направленное освещение, атмосферная дымка, ACES tone mapping и тени.
- Функция updatePhysics, управление, HUD, приборы и звук сохранены.
- JavaScript parse, source assertions и сравнение updatePhysics: PASS. Реальный браузер/WebGL/iPhone/FPS тест: NOT RUN.
- Статус: PROPOSED; рабочая версия не переключена.


## v0.4.16 — 2026-12-28 — стабилизация рендеринга и приборов
- Создан отдельный snapshot `versions/v0.4.16/index.html` (commit `63b5a8a8470d6b516b949b657af1c49127107849`) и README `versions/v0.4.16/README.md` (commit `fc2aa2477ef4b580d32aca34c1e318fae2f32231`).
- Standalone distribution `dist/fokker-dr1-free-flight-v0.4.16.html` (commit `7bc6fe0a1436ed189f3517cf61ff230e0d922139`).
- Упрощены материалы облаков до непрозрачных, отключены тени и виньетка, снижена плотность тумана. Добавлена видимая диагностика ошибок запуска/кадра/resize; HUD обновляется также в паузе.
- Статус: PROPOSED; рабочая версия не переключена.

## v0.4.17 — proposed
- Fixed startup crash: removed stale `shadowGenerator.addShadowCaster(...)` calls after shadow mapping had been disabled in v0.4.16.
- Preserved v0.4.16 and all earlier version snapshots.

## v0.4.17 — proposed
- Fixed startup crash by removing stale `shadowGenerator.addShadowCaster(...)` calls after shadow mapping was disabled in v0.4.16.

## v0.4.18 — proposed
- Visual pass: brighter ambient/hemispheric fill, subtle terrain emissive lift, lower terrain bump intensity, and brighter denser clouds with reduced underside contrast.
- Retains the v0.4.17 startup correction. No flight-control or instrument logic changes intended.
