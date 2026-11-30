# EmberDrift

Browser atmospheric exploration: guide a spark through procedural caves. Light is the mechanic: it reveals the cave but drains energy.

## Run

```bash
npm install
npm run dev
```

Open the printed local URL. Controls: WASD/arrows move, hold Space to dim light, P pause, R reset, E export result (seed/state/motes/time/energy). Seed via ?seed=123 (invalid seeds fall back safely). On-screen Pause/Reset/Export buttons and help line included. Touch devices get a virtual joystick and a LIGHT toggle button (shown automatically on coarse pointers). Exit renders as a glowing teal diamond, motes as cyan orbs, gloom zones as purple-tinted cells with a "~" marker.

## Test/build

```bash
npm test
npm run build
```

## Plugin

Core logic lives in src/core with no DOM imports. Reuse it by importing the package and passing your own renderer/input/save adapters: createGame(seed), applyInput(game,input,dt), generateCave(seed), visibleCells(cave,game), runGoal(game,cave). Wrap it as a browser/Node/Electron plugin without changing game rules.
