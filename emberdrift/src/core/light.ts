import {inGloom} from "./cave"
export function lightRadius(g:any,cave?:any){
  const base=2.5+g.spark.energy/18;
  return cave&&inGloom(cave,g.spark.x,g.spark.y)?base*0.55:base;
}
export function visibleCells(cave:any,g:any){const r=lightRadius(g,cave);const out:string[]=[];for(let y=0;y<cave.height;y++)for(let x=0;x<cave.width;x++){const dx=x-g.spark.x,dy=y-g.spark.y;if(dx*dx+dy*dy<=r*r)out.push(`${x},${y}`)}return out}
