import {findClearCell} from "./cave"
export function createGame(seed:number,cave?:any){
  const g:any={seed,time:0,spark:{x:0.5,y:0.5,vx:0,vy:0,energy:100},state:"playing",motesCollected:0};
  if(cave){const s=cave.start||findClearCell(cave,1,Math.floor(cave.height/2));g.spark.x=s.x+0.5;g.spark.y=s.y+0.5}
  return g;
}
