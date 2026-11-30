import {describe,it,expect} from "vitest"
import {parseSeed,resetGame,exportResult,togglePause} from "../src/core/session"
import {createGame} from "../src/core/game"
import {generateCave} from "../src/core/cave"
import {applyInput} from "../src/core/physics"
describe("session",()=>{
  it("parses valid seed",()=>{expect(parseSeed("123")).toEqual({seed:123,valid:true})})
  it("rejects invalid seed",()=>{expect(parseSeed("abc").valid).toBe(false);expect(parseSeed("-5").valid).toBe(false);expect(parseSeed("1.5").valid).toBe(false)})
  it("pauses and resumes",()=>{const cave=generateCave(7);const g=createGame(7,cave);togglePause(g);expect(g.paused).toBe(true);const t=g.time;applyInput(g,{x:1,y:0,light:true},0.1,cave);expect(g.time).toBe(t);togglePause(g);applyInput(g,{x:1,y:0,light:true},0.1,cave);expect(g.time).toBeGreaterThan(t)})
  it("resets game and motes",()=>{const cave=generateCave(7);const g=createGame(7,cave);g.motesCollected=3;cave.motes![0]!.taken=true;resetGame(g,cave);expect(g.motesCollected).toBe(0);expect(cave.motes![0]!.taken).toBe(false);expect(g.state).toBe("playing")})
  it("exports result",()=>{const cave=generateCave(7);const g=createGame(7,cave);const r=exportResult(g,cave);expect(r.seed).toBe(7);expect(r.totalMotes).toBe(cave.motes.length);expect(r.state).toBe("playing")})
})
