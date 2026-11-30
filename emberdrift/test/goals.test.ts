import {runGoal} from "../src/core/goals"
import {createGame} from "../src/core/game"
import {describe,it,expect} from "vitest"
describe("goals",()=>{it("detects win near exit",()=>{const g=createGame(9);g.spark.x=30;g.spark.y=12;expect(runGoal(g,{width:32,height:24})).toBe("won")})})
