import {createGame} from "../src/core/game"
import {generateCave} from "../src/core/cave"
import {describe,it,expect} from "vitest"
describe("core",()=>{it("creates a seeded game",()=>{expect(createGame(7).seed).toBe(7)})
it("starts spark in a clear cell when cave given",()=>{const cave=generateCave(7);const g=createGame(7,cave);expect(cave.cells[Math.floor(g.spark.y)]?.[Math.floor(g.spark.x)]).toBe(0)})})
