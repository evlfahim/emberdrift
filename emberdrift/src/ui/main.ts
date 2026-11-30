import {createGame} from "../core/game"
import {generateCave} from "../core/cave"
import {applyInput} from "../core/physics"
import {visibleCells} from "../core/light"
const canvas=document.querySelector<HTMLCanvasElement>("#game")!;const ctx=canvas.getContext("2d")!;
const rawSeed=new URLSearchParams(location.search).get("seed");
const seed=rawSeed===null?Math.floor(Math.random()*100000):(Number.isFinite(Number(rawSeed))?Number(rawSeed)>>>0:1);
const cave=generateCave(seed);const game=createGame(seed,cave);
const keys=new Set<string>();addEventListener("keydown",e=>keys.add(e.key.toLowerCase()));addEventListener("keyup",e=>keys.delete(e.key.toLowerCase()));
function input(){return {x:(keys.has("d")||keys.has("arrowright")?1:0)-(keys.has("a")||keys.has("arrowleft")?1:0),y:(keys.has("s")||keys.has("arrowdown")?1:0)-(keys.has("w")||keys.has("arrowup")?1:0),light:!keys.has(" ")}}
let last=performance.now();
function frame(now:number){
  const dt=Math.min(0.033,(now-last)/1000);last=now;
  applyInput(game,input(),dt,cave);
  ctx.fillStyle="#07080d";ctx.fillRect(0,0,canvas.width,canvas.height);
  const vis=new Set(visibleCells(cave,game));
  const cw=canvas.width/cave.width,ch=canvas.height/cave.height;
  for(let y=0;y<cave.height;y++)for(let x=0;x<cave.width;x++){
    if(!vis.has(`${x},${y}`))continue;
    const wall=cave.cells[y]?.[x]===1;
    ctx.fillStyle=wall?"#2a1f18":"#10131d";
    ctx.fillRect(x*cw,y*ch,cw-1,ch-1);
    if(!wall&&cave.gloom.some((g:any)=>g.x===x&&g.y===y)){ctx.fillStyle="rgba(40,20,80,0.55)";ctx.fillRect(x*cw,y*ch,cw-1,ch-1)}
  }
  // exit
  const ex=cave.exit.x,ey=cave.exit.y;
  if(vis.has(`${ex},${ey}`)){ctx.fillStyle="#3affc0";ctx.beginPath();ctx.arc((ex+0.5)*cw,(ey+0.5)*ch,Math.min(cw,ch)*0.3,0,Math.PI*2);ctx.fill()}
  // motes
  for(const m of cave.motes){if(m.taken)continue;if(!vis.has(`${m.x},${m.y}`))continue;ctx.fillStyle="#7ad7ff";ctx.beginPath();ctx.arc((m.x+0.5)*cw,(m.y+0.5)*ch,Math.min(cw,ch)*0.18,0,Math.PI*2);ctx.fill()}
  // spark
  ctx.fillStyle="#ffd27a";ctx.beginPath();ctx.arc(game.spark.x*cw,game.spark.y*ch,8,0,Math.PI*2);ctx.fill();
  ctx.fillStyle="#f5e7c8";ctx.font="16px system-ui";
  ctx.fillText(`seed ${seed}  ${game.state}  energy ${Math.round(game.spark.energy)}  motes ${game.motesCollected}/${cave.motes.length}`,12,24);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame)
