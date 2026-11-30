import {createGame} from "../src/core/game"
import {describe,it,expect} from "vitest"
describe("core",()=>{it("creates a seeded game",()=>{expect(createGame(7).seed).toBe(7)})})
