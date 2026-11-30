import {generateCave} from "../src/core/cave"
import {describe,it,expect} from "vitest"
describe("cave",()=>{it("is deterministic",()=>{expect(generateCave(42)).toEqual(generateCave(42))})})
