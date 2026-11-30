import {applyInput} from "../src/core/physics"
import {createGame} from "../src/core/game"
import {describe,it,expect} from "vitest"
describe("physics",()=>{it("drains faster when light is on",()=>{const a=createGame(3),b=createGame(3);applyInput(a,{x:0,y:0,light:true},1);applyInput(b,{x:0,y:0,light:false},1);expect(a.spark.energy).toBeLessThan(b.spark.energy)})})
