import {isWall,inGloom} from "./cave"
import {runGoal} from "./goals"
export function applyInput(g:any,input:{x:number,y:number,light:boolean},dt:number,cave?:any){
  if(g.state==="won"||g.state==="lost"||g.paused)return g;
  const ax=input.x*14,ay=input.y*14;
  g.spark.vx+=ax*dt;g.spark.vy+=ay*dt;g.spark.vx*=0.92;g.spark.vy*=0.92;
  let nx=g.spark.x+g.spark.vx*dt,ny=g.spark.y+g.spark.vy*dt;
  if(cave){
    const w=cave.width,h=cave.height;
    if(isWall(cave,Math.floor(nx),Math.floor(g.spark.y))){nx=g.spark.x;g.spark.vx=0}
    if(isWall(cave,Math.floor(g.spark.x),Math.floor(ny))){ny=g.spark.y;g.spark.vy=0}
    nx=Math.max(0.5,Math.min(w-0.5,nx));ny=Math.max(0.5,Math.min(h-0.5,ny));
  }
  g.spark.x=nx;g.spark.y=ny;g.time=(g.time||0)+dt;
  const gloom=cave&&inGloom(cave,nx,ny);
  const drain=(input.light?4:1.5)*(gloom?1.6:1);
  g.spark.energy=Math.max(0,g.spark.energy-drain*dt);
  if(cave&&cave.motes){
    const cx=Math.floor(nx),cy=Math.floor(ny);
    for(const m of cave.motes){if(!m.taken&&m.x===cx&&m.y===cy){m.taken=true;g.motesCollected=(g.motesCollected||0)+1;g.spark.energy=Math.min(100,g.spark.energy+8)}}
  }
  g.state=cave?runGoal(g,cave):(g.spark.energy<=0?"lost":"playing");
  return g;
}
