# EmberDrift

A seeded browser atmospheric exploration where a tiny spark survives procedural caves by managing light, visibility, and momentum — not by passive idle ticks.

![EmberDrift screenshot](docs/screenshots/emberdrift.png)

## Why it is better than the alternatives

| Alternative | What it offers | What EmberDrift does differently |
| --- | --- | --- |
| Generic idle games | Progress from timer payouts | Progress comes from player-guided light and route choices |
| Procedural cave demos | Caves that look nice | Visibility is a real mechanic: energy, fog, and risk |
| Light-only visuals | Light as decoration | Light reveals structure, enemies/motes, and the exit |
| Single-file web toys | One-off demos | Core logic is separated, testable, and wrappable as a plugin |

## Features

- Seeded procedural cave generation with deterministic replay (`?seed=123`)
- Dynamic spark light radius tied to energy and danger (gloom zones shrink it)
- Fog-of-war visibility that reveals walls, motes, gloom, and the exit
- Energy/heat loop: spending light reveals more but drains the spark
- Short run goals: reach the exit, collect motes, avoid gloom zones
- Pause / reset / export run seed and result (clipboard + alert)
- Keyboard and pointer controls with touch fallback (virtual joystick + LIGHT toggle)
- Pure core engine with no DOM dependency for plugin reuse

## Install and run

```bash
npm install
npm run dev
```

Open the printed local URL. Controls: WASD/arrows move, hold Space to dim light, P pause, R reset, E export result. Seed via `?seed=123` (invalid seeds fall back safely). On-screen Pause/Reset/Export buttons and a help line are included; touch devices get a virtual joystick and a LIGHT toggle automatically.

## Tests

```bash
npm test        # vitest run
npm run build   # tsc --noEmit && vite build
```

## Plugin

Core logic lives in `src/core` with no DOM imports. Reuse it by importing the package and passing your own renderer/input/save adapters:

- `createGame(seed, cave?)` — fresh game state
- `generateCave(seed)` — deterministic cave (walls, exit, start, motes, gloom)
- `applyInput(game, input, dt, cave?)` — physics, collision, energy, motes, state
- `visibleCells(cave, game)` / `lightRadius(game, cave?)` — visibility
- `runGoal(game, cave)` — playing / won / lost
- `parseSeed`, `resetGame`, `exportResult`, `togglePause` from `session.ts`

Wrap it as a browser/Node/Electron plugin without changing game rules.
