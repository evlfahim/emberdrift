import {describe,it,expect} from "vitest"
import {createGame} from "../src/core/game"
import {generateCave} from "../src/core/cave"
import {applyInput} from "../src/core/physics"
import {runGoal} from "../src/core/goals"
describe("integration",()=>{it("runs a seeded session",()=>{const cave=generateCave(123);const g=createGame(123);for(let i=0;i<120;i++)applyInput(g,{x:0.2,y:0,light:true},1/60);expect(["playing","won","lost"]).toContain(runGoal(g,cave))})})
