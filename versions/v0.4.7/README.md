# Fokker Dr.I — v0.4.7

Предлагаемая standalone 3D-сборка свободного полёта.

## Исправление управления тангажом
- Исправлен знак управляющего воздействия по тангажу: тяга джойстика на себя теперь поднимает нос; от себя — опускает.
- Исправлено соответствие клавиш: W — нос вверх, S — нос вниз.
- Сохранены исправления угла атаки и продольной устойчивости из v0.4.6, а также процедурный звук.

## Проверки
- JavaScript syntax: PASS (V8 new Function()).
- Source assertions: PASS — pull-back maps to nose-up; push-forward maps to nose-down; W/S mapping checked.
- Actual browser/device controls and flight: NOT RUN.
- Status: PROPOSED; working version not switched.
