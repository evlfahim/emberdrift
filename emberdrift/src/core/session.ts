import {createGame} from "./game"
import {generateCave} from "./cave"
export function parseSeed(raw:string|null):{seed:number,valid:boolean}{
  if(raw===null||raw==="")return {seed:Math.floor(Math.random()*100000),valid:false}
  const n=Number(raw)
  if(!Number.isFinite(n)||n<0||!Number.isInteger(n))return {seed:1,valid:false}
  return {seed:n>>>0,valid:true}
}
export function resetGame(g:any,cave:any){
  const fresh=createGame(g.seed,cave)
  g.time=0;g.spark=fresh.spark;g.state="playing";g.motesCollected=0;g.paused=false
  if(cave&&cave.motes)for(const m of cave.motes)m.taken=false
  return g
}
export function exportResult(g:any,cave:any){
  return {seed:g.seed,state:g.state,motesCollected:g.motesCollected||0,totalMotes:cave?.motes?.length||0,time:Math.round((g.time||0)*10)/10,energy:Math.round(g.spark.energy)}
}
export function togglePause(g:any){if(g.state==="won"||g.state==="lost")return g;g.paused=!g.paused;return g}
