import {createGame, step} from "../src/core/game"
import {describe,it,expect} from "vitest"
describe("core",()=>{it("creates a seeded game",()=>{expect(createGame(7).seed).toBe(7)})})
describe("step",()=>{it("moves and drains energy",()=>{const g=createGame(1);step(g,0.5,{x:2,y:0});expect(g.spark.x).toBeGreaterThan(0);expect(g.spark.energy).toBeLessThan(100)})})
