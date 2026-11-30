# EmberDrift

Browser atmospheric exploration: guide a spark through procedural caves. Light is the mechanic: it reveals the cave but drains energy.

## Run

```bash
npm install
npm run dev
```

Open the printed local URL. Controls: WASD/arrows move, hold Space to dim light, seed via ?seed=123.

## Test/build

```bash
npm test
npm run build
```

## Plugin

Core logic lives in src/core with no DOM imports. Reuse it by importing the package and passing your own renderer/input/save adapters: createGame(seed), applyInput(game,input,dt), generateCave(seed), visibleCells(cave,game), runGoal(game,cave). Wrap it as a browser/Node/Electron plugin without changing game rules.
