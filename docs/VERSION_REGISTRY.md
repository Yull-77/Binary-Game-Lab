# Реестр версий

Реестр хранит историю всех предложенных, одобренных и архивных версий. Записи не удаляются. Каждая версия игрового кода должна иметь отдельный неизменяемый снимок в `versions/<version>/`.

## Правила

- Каждое изменение кода создаёт новый номер версии и новый каталог снимка.
- Не редактировать и не удалять опубликованные каталоги версий.
- Статусы: **PROPOSED**, **APPROVED / WORKING**, **SUPERSEDED**, **REJECTED**.
- Новая версия не становится рабочей автоматически.
- Поля «одобрено» и «активировано» заполняются только после явного подтверждения пользователя.
- Указывай точный commit SHA и путь снимка, чтобы можно было найти и восстановить состояние.
- Не переиспользуй номер версии даже после отклонения.

## Текущая версия

- **Последняя одобренная версия игрового кода:** не назначена.
- **Рабочая версия:** не назначена.
- **Последняя предложенная версия:** v0.4.13.\n- v0.4.2 — уточнённая модель подъёмной силы и направление крена; PROPOSED, проверка браузера ожидается.\n- v0.4.1 — ранний 3D-прототип свободного полёта, PROPOSED; реальный браузерный/WebGL тест пока не выполнен.\n- v0.4.0 — INCOMPLETE: преждевременно создан пустой placeholder-файл; сохранён без перезаписи, runnable-сборка находится в v0.4.1.
- v0.1.0 — техническая браузерная оболочка.
- v0.2.0 — первый 3D-прототип свободного полёта; PROPOSED, ожидает проверок и одобрения, не является рабочей версией.

## История

| Версия | Статус | Дата | Путь снимка | Commit SHA | Одобрение / примечание |
|---|---|---|---|---|---|
| — | — | — | — | — | До 2026-12-27 игровые версии ещё не создавались |
| v0.1.0 | PROPOSED | 2026-12-27 | `versions/v0.1.0/` | `2142b034072c54c4c02478529ab77670c7239392` | Первая браузерная оболочка; ожидает проверки и явного одобрения |
| v0.2.0 | PROPOSED | 2026-12-27 | `versions/v0.2.0/` | `09f01892426c4d06087ca7b8ad5565f5f2286fd8` | Первый 3D-прототип Fokker Dr.I; Babylon.js 9.40.0, упрощённая предварительная физика; локальная/браузерная проверка и одобрение ожидаются |

## Шаблон новой записи

| Версия | Статус | Дата | Путь снимка | Commit SHA | Одобрение / примечание |
|---|---|---|---|---|---|
| vX.Y.Z | PROPOSED | YYYY-MM-DD | versions/vX.Y.Z/ | SHA | Ожидает явного одобрения |


| v0.4.0 | INCOMPLETE | 2026-12-27 | `versions/v0.4.0/index.html` | `99ca8113e23fd975b40bc4d7f9f719d4716366ad` | Premature empty placeholder; immutable and not runnable. Complete build is v0.4.1. |
| v0.4.1 | PROPOSED | 2026-12-27 | `versions/v0.4.1/` | `5664861c2c5231b11fff0e6e5b5b938dae2e11db` | First standalone 3D free-flight build; static JS syntax verified; browser/WebGL test pending. |


## v0.4.2 — 2026-12-27 handling refinement
- New immutable snapshot: `versions/v0.4.2/`; distribution: `dist/fokker-dr1-free-flight-v0.4.2.html`.
- Commit: `478737ddc030e0963f803cf232d9f418c72595ee`; distribution commit: `e97be23840ce2c5cc5f224e1c04fdc75e68a21bb`.
- Status: PROPOSED; angle-of-attack lift/drag approximation and right-roll input correction; browser test pending.


## v0.4.3 — 2026-12-27 initial lift correction
- Snapshot: `versions/v0.4.3/`; distribution: `dist/fokker-dr1-free-flight-v0.4.3.html`.
- Commit: `c4e4c07634953ae9dba29c920ccecd76ecda9b8e`; distribution commit: `a50c1fe15dd271c00e8d29c6197124a978c37728`.
- Status: PROPOSED; baseline lift at zero AoA and neutral initial trim; browser verification pending.


## v0.4.4 — 2026-12-27 startup trim correction
- Snapshot: `versions/v0.4.4/`; distribution: `dist/fokker-dr1-free-flight-v0.4.4.html`.
- Snapshot commit: 16dae1bf506c73ef16da890c97bd930cbf4e5472; README commit: 801f3566689284bce880617f423a2c5ece3926d2; distribution commit: da99383a939003d55f9e99f932e09ba6c209a7c5.
- Status: PROPOSED; neutral initial attitude and baseline lift coefficient 0.40; browser verification pending.


## v0.4.5 — 2026-12-27 procedural flight audio
- Snapshot: `versions/v0.4.5/`; distribution: `dist/fokker-dr1-free-flight-v0.4.5.html`.
- Snapshot commit: 3e826af5765b04d26a4861e5dbe147684a917db; README commit: 1d0cc5744cc2a27cfa9610b8e0a4fc404d239016; distribution commit: 95e4d03c0921a6770207331a45b7c2782aaf4e65.
- Status: PROPOSED; synthesized engine/propeller and airflow audio; actual playback verification pending; flight physics unchanged.


## v0.4.6 — 2026-12-28 flight-model sign correction
- Snapshot: `versions/v0.4.6/`; distribution: `dist/fokker-dr1-free-flight-v0.4.6.html`.
- Snapshot commit: 962d565bbf182ee6c35b7868fb026c1f981d6eed; README commit: b31fe151d760fad952575718ea00c5df7f6cbd07; distribution commit: 97139f35237203a52b448d0cd574fc19036a5dd0.
- Status: PROPOSED; angle-of-attack sign and pitch stability correction; sound retained; browser flight verification pending.


## v0.4.7 — 2026-12-28 pitch joystick direction
- Snapshot: `versions/v0.4.7/`; distribution: `dist/fokker-dr1-free-flight-v0.4.7.html`.
- Snapshot commit: 41dbed5ba5cb6bb1c66de7869864e42161e680c4; README commit: 62647053e84e8e260810b0eb570f9e9bd9b00e87; distribution commit: 3634441cfe81397f2a8923d532642df2a51a26fb.
- Status: PROPOSED; joystick pitch direction corrected; browser/device verification pending.


## v0.4.8 — 2026-12-28 более естественное управление
- Snapshot: `versions/v0.4.8/index.html`; commit: 118de1ea91865a1c6b4ffd13fe575b986f94cd6e.
- README: `versions/v0.4.8/README.md`; commit: fa8d91347a8a9423ea300f5203d4d54372217a9a.
- Standalone distribution: `dist/fokker-dr1-free-flight-v0.4.8.html`; commit: a56bad21eea00b56e3f21032e110ffa7febc78b6.
- Статус: PROPOSED; прогрессивное управление, сглаживание рулевых поверхностей, зависимость управляющей эффективности от динамического давления, восстанавливающее рыскание по боковому скольжению. Браузерная и лётная проверка ожидаются.


## v0.4.9 — 2026-12-28 плавная камера преследования
- Snapshot: `versions/v0.4.9/index.html`; commit: 7e1fd30bb07b6902b44f55e3584d352241deace3.
- README: `versions/v0.4.9/README.md`; commit: 185e94ef1dd1aa7de0350a9d9b2ce1890df25c99.
- Standalone distribution: `dist/fokker-dr1-free-flight-v0.4.9.html`; commit: 17b4f49f188707d624547f31ebf1d927fddcbdf3.
- Статус: PROPOSED; плавное инерционное следование внешней камеры, отдельное сглаживание точки взгляда и упреждение по траектории. Визуальная браузерная проверка ожидается.


## v0.4.10 — 2026-12-28 левый вертикальный рычаг газа
- Snapshot: `versions/v0.4.10/index.html`; commit: 887f1ed22e758e043a8b66dcf1027dcc18273b23.
- README: `versions/v0.4.10/README.md`; commit: 7eacebb029b3d3624afc8cf1a8eae1ed91d3762d.
- Standalone distribution: `dist/fokker-dr1-free-flight-v0.4.10.html`; commit: 2c92ff0eb70629609df494c4a6854cbe7193b180.
- Статус: PROPOSED; газ перенесён в вертикальный ползунок слева; браузерная и сенсорная проверка ожидается.

## v0.4.11 — 2026-12-28 компактные авиационные приборы
- Snapshot: `versions/v0.4.11/index.html`; commit: 50909755c10b6bea2637a57023684548e76388b8.
- README: `versions/v0.4.11/README.md`; commit: 80953ac8d8ca9e5ce33c9632a1364dfb1de9a4a7.
- Standalone distribution: `dist/fokker-dr1-free-flight-v0.4.11.html`; commit: dfc93189341f205983eed3b5f50f3cf5d506f6c2.
- Статус: PROPOSED; компактные аналоговые приборы скорости/высоты, авиагоризонт и компас; браузерная и мобильная визуальная проверка ожидается.

## v0.4.12 — 2026-12-28 тахометр и топливомер
- Snapshot: `versions/v0.4.12/index.html`; commit: a86236b63210eae980d98cc3c6c5a12d1df5927f.
- README: `versions/v0.4.12/README.md`; commit: 7ea2f5e9d64062737f8cd955e12e58a50c7dc044.
- Standalone distribution: `dist/fokker-dr1-free-flight-v0.4.12.html`; commit: 4dd1897f66163b5a07edd49260bd858bc0af15b5.
- Статус: PROPOSED; шесть круглых приборов (скорость, высота, авиагоризонт, курс, обороты, топливо); визуальная проверка ожидается.


## v0.4.13 — 2026-12-28 immersive environment graphics
- Snapshot: versions/v0.4.13/index.html; commit: 1d38c362573b2cb2477711db274764a0dcc131bd.
- README: versions/v0.4.13/README.md; commit: fb62d3d4fd73abd508cad4444cac59cf63e60868.
- Standalone distribution: dist/fokker-dr1-free-flight-v0.4.13.html; commit: 904ae77e3ff32044b850b2733012854dba6848e0.
- Status: PROPOSED; procedural atmospheric sky, refined terrain/fields, layered drifting cumulus and tone mapping. Physics and controls unchanged. Browser/WebGL verification pending.


## v0.4.14 — 2026-12-28 усиленная читаемость ландшафта
- Snapshot: `versions/v0.4.14/index.html`; commit: 191b4e8ec6989a426868d64fcd5a64df18087be6.
- README: `versions/v0.4.14/README.md`; commit: db9b703afe7e57b856d847c43837c4a8e39c793d.
- Standalone distribution: `dist/fokker-dr1-free-flight-v0.4.14.html`; commit: 433a7971cbe92eaafe2e449107d4cdc00a711650.
- Status: PROPOSED; более читаемые поля, лесополосы, увеличенные близкие облака и приближённая внешняя камера. Физика/управление без изменений. Browser/WebGL verification pending.


## v0.4.15 — 2026-12-28 — новая графическая основа
- Snapshot: `versions/v0.4.15/index.html`; commit: 597f8c00993424390a3d64cea2a5128afe8fd1a0.
- README: `versions/v0.4.15/README.md`; commit: 7686b669a30edf0d229070a325f4fdef6ff39b26.
- Standalone distribution: `dist/fokker-dr1-free-flight-v0.4.15.html`; commit: 9c5681b29462fd880a1b04d8ce31aa55e4f1f0b6.
- Статус: PROPOSED; единая детализированная карта сельской местности, bump-рельеф, более естественные деревья/облака/вода, профилированные крылья, тканые материалы, улучшенные свет и тени. Физика полёта сохранена. Статические проверки пройдены; браузерная визуальная проверка ожидается.


## v0.4.16 — 2026-12-28 — render/HUD stabilization
- Snapshot: `versions/v0.4.16/index.html`; commit: `63b5a8a8470d6b516b949b657af1c49127107849`.
- README: `versions/v0.4.16/README.md`; commit: `fc2aa2477ef4b580d32aca34c1e318fae2f32231`.
- Standalone distribution: `dist/fokker-dr1-free-flight-v0.4.16.html`; commit: `7bc6fe0a1436ed189f3517cf61ff230e0d922139`.
- Status: PROPOSED; previous versions preserved; working version unchanged.

| v0.4.17 | PROPOSED | `versions/v0.4.17/index.html` | `dist/fokker-dr1-free-flight-v0.4.17.html` | Removed stale shadow caster calls causing startup crash. |

| v0.4.18 | PROPOSED | `versions/v0.4.18/index.html` | `dist/fokker-dr1-free-flight-v0.4.18.html` | Terrain lighting and cloud appearance tuning; no intended flight/HUD logic changes. |
