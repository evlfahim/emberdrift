import {createGame} from "../core/game"
import {generateCave} from "../core/cave"
import {applyInput} from "../core/physics"
import {visibleCells} from "../core/light"
import {parseSeed,resetGame,exportResult,togglePause} from "../core/session"
const canvas=document.querySelector<HTMLCanvasElement>("#game")!;const ctx=canvas.getContext("2d")!;
const statusEl=document.querySelector<HTMLDivElement>("#status")!;
const helpEl=document.querySelector<HTMLDivElement>("#help")!;
const {seed,valid}=parseSeed(new URLSearchParams(location.search).get("seed"));
let cave=generateCave(seed);let game=createGame(seed,cave);
const keys=new Set<string>();
addEventListener("keydown",e=>{
  const k=e.key.toLowerCase();keys.add(k);
  if(k==="p")togglePause(game);
  if(k==="r")resetGame(game,cave);
  if(k==="e")doExport();
  if(k===" ")e.preventDefault();
});
addEventListener("keyup",e=>keys.delete(e.key.toLowerCase()));
// pointer / touch joystick
const joy=document.querySelector<HTMLDivElement>("#joy")!;
const knob=document.querySelector<HTMLDivElement>("#joy-knob")!;
const lightBtn=document.querySelector<HTMLButtonElement>("#btn-light")!;
let joyVec={x:0,y:0};let joyId:number|null=null;
function joyMove(e:PointerEvent){
  const r=joy.getBoundingClientRect();
  const cx=r.left+r.width/2,cy=r.top+r.height/2;
  let dx=(e.clientX-cx)/(r.width/2),dy=(e.clientY-cy)/(r.height/2);
  const len=Math.hypot(dx,dy);if(len>1){dx/=len;dy/=len}
  joyVec={x:Math.abs(dx)<0.2?0:dx,y:Math.abs(dy)<0.2?0:dy};
  knob.style.transform=`translate(${dx*34}px,${dy*34}px)`;
}
joy.addEventListener("pointerdown",e=>{joyId=e.pointerId;joy.setPointerCapture(e.pointerId);joyMove(e)});
joy.addEventListener("pointermove",e=>{if(e.pointerId===joyId)joyMove(e)});
const joyEnd=(e:PointerEvent)=>{if(e.pointerId===joyId){joyId=null;joyVec={x:0,y:0};knob.style.transform=""}};
joy.addEventListener("pointerup",joyEnd);joy.addEventListener("pointercancel",joyEnd);
let touchLight=true;
lightBtn.addEventListener("pointerdown",e=>{e.preventDefault();touchLight=!touchLight;lightBtn.classList.toggle("off",!touchLight)});
function input(){
  const kx=(keys.has("d")||keys.has("arrowright")?1:0)-(keys.has("a")||keys.has("arrowleft")?1:0);
  const ky=(keys.has("s")||keys.has("arrowdown")?1:0)-(keys.has("w")||keys.has("arrowup")?1:0);
  const x=kx||joyVec.x,y=ky||joyVec.y;
  const light=keys.has(" ")?false:touchLight;
  return {x,y,light};
}
function doExport(){const r=exportResult(game,cave);const text=JSON.stringify(r,null,2);try{navigator.clipboard?.writeText(text)}catch{}alert(text)}
document.querySelector<HTMLButtonElement>("#btn-pause")!.addEventListener("click",()=>togglePause(game));
document.querySelector<HTMLButtonElement>("#btn-reset")!.addEventListener("click",()=>resetGame(game,cave));
document.querySelector<HTMLButtonElement>("#btn-export")!.addEventListener("click",doExport);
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
    ctx.fillStyle=wall?"#2a1f18":"#10131d";ctx.fillRect(x*cw,y*ch,cw-1,ch-1);
    if(!wall&&cave.gloom.some((g:any)=>g.x===x&&g.y===y)){
      ctx.fillStyle="rgba(60,30,120,0.55)";ctx.fillRect(x*cw,y*ch,cw-1,ch-1);
      ctx.fillStyle="rgba(150,110,255,0.35)";ctx.font=`${Math.min(cw,ch)*0.5}px system-ui`;ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText("~",(x+0.5)*cw,(y+0.5)*ch);
    }
  }
  // exit: teal diamond with glow
  const ex=cave.exit.x,ey=cave.exit.y;
  if(vis.has(`${ex},${ey}`)){
    const cx=(ex+0.5)*cw,cy=(ey+0.5)*ch,s=Math.min(cw,ch)*0.42;
    ctx.save();ctx.shadowColor="#3affc0";ctx.shadowBlur=14;
    ctx.fillStyle="#3affc0";ctx.beginPath();ctx.moveTo(cx,cy-s);ctx.lineTo(cx+s,cy);ctx.lineTo(cx,cy+s);ctx.lineTo(cx-s,cy);ctx.closePath();ctx.fill();ctx.restore();
  }
  // motes: bright cyan orbs with halo
  for(const m of cave.motes){if(m.taken||!vis.has(`${m.x},${m.y}`))continue;
    const cx=(m.x+0.5)*cw,cy=(m.y+0.5)*ch,r=Math.min(cw,ch)*0.2;
    ctx.save();ctx.shadowColor="#7ad7ff";ctx.shadowBlur=10;
    ctx.fillStyle="#bfeaff";ctx.beginPath();ctx.arc(cx,cy,r,0,Math.PI*2);ctx.fill();ctx.restore();
  }
  // spark
  const sx=game.spark.x*cw,sy=game.spark.y*ch;
  ctx.save();ctx.shadowColor="#ffd27a";ctx.shadowBlur=18;
  ctx.fillStyle="#ffd27a";ctx.beginPath();ctx.arc(sx,sy,8,0,Math.PI*2);ctx.fill();ctx.restore();
  const r=exportResult(game,cave);
  statusEl.textContent=`seed ${seed}${valid?"":" (invalid, using fallback)"} · ${game.paused?"PAUSED":game.state.toUpperCase()} · energy ${Math.round(game.spark.energy)} · motes ${r.motesCollected}/${r.totalMotes} · t ${r.time}s`;
  helpEl.textContent=game.paused?"Paused — press P to resume · R reset · E export":"WASD/arrows move · hold Space to dim light · P pause · R reset · E export";
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame)
