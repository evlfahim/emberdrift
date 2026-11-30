# Changelog

## 0.1.0

- Seeded procedural cave generation (deterministic replay, `?seed=`)
- Dynamic spark light radius tied to energy; gloom zones shrink visibility and increase drain
- Fog-of-war visibility revealing walls, motes, gloom, and exit
- Energy/heat loop: light reveals more but drains the spark; motes grant +8 energy
- Short run goals: reach exit, collect motes, avoid gloom
- Pause / reset / export run seed and result (clipboard + alert)
- Keyboard (WASD/arrows, Space, P/R/E) and pointer/touch controls (virtual joystick + LIGHT toggle)
- Pure TypeScript core (no DOM) with Vitest tests; Canvas2D web shell
