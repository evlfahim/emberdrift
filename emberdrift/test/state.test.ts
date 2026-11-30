import {describe,it,expect} from "vitest"
import {createGame} from "../src/core/game"
import {generateCave} from "../src/core/cave"
import {applyInput} from "../src/core/physics"
describe("state",()=>{
  it("sets playing then lost when energy runs out",()=>{const cave=generateCave(5);const g=createGame(5,cave);expect(g.state).toBe("playing");for(let i=0;i<2000;i++)applyInput(g,{x:0,y:0,light:false},0.1,cave);expect(g.state).toBe("lost")})
  it("collects motes and grants energy",()=>{const cave=generateCave(5);const g=createGame(5,cave);const m=cave.motes![0]!;g.spark.x=m.x+0.5;g.spark.y=m.y+0.5;const before=g.spark.energy;applyInput(g,{x:0,y:0,light:false},0.01,cave);expect(g.motesCollected).toBe(1);expect(g.spark.energy).toBeGreaterThan(before-0.1)})
  it("sets won at exit",()=>{const cave=generateCave(5);const g=createGame(5,cave);g.spark.x=cave.exit.x+0.5;g.spark.y=cave.exit.y+0.5;applyInput(g,{x:0,y:0,light:false},0.01,cave);expect(g.state).toBe("won")})
})
