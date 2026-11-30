import {visibleCells} from "../src/core/light"
import {describe,it,expect} from "vitest"
describe("light",()=>{it("reveals nearby cells",()=>{const cave={width:5,height:5,cells:[]};const g={spark:{x:2,y:2,energy:100}};expect(visibleCells(cave,g).length).toBeGreaterThan(1)})})
