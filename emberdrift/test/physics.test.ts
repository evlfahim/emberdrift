import {applyInput} from "../src/core/physics"
import {createGame} from "../src/core/game"
import {generateCave} from "../src/core/cave"
import {describe,it,expect} from "vitest"
describe("physics",()=>{
it("drains faster when light is on",()=>{const a=createGame(3),b=createGame(3);applyInput(a,{x:0,y:0,light:true},1);applyInput(b,{x:0,y:0,light:false},1);expect(a.spark.energy).toBeLessThan(b.spark.energy)})
it("clamps to cave bounds and blocks on walls",()=>{const cave=generateCave(123);const g=createGame(123,cave);for(let i=0;i<200;i++)applyInput(g,{x:-1,y:-1,light:false},1/60,cave);expect(g.spark.x).toBeGreaterThanOrEqual(0.5);expect(g.spark.y).toBeGreaterThanOrEqual(0.5);expect(g.spark.x).toBeLessThan(cave.width);expect(g.spark.y).toBeLessThan(cave.height)})
it("starts in a clear cell",()=>{const cave=generateCave(123);const g=createGame(123,cave);expect(cave.cells[Math.floor(g.spark.y)]?.[Math.floor(g.spark.x)]).toBe(0)})
})
