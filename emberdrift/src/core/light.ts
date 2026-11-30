export function lightRadius(g:any){return 2.5+g.spark.energy/18}
export function visibleCells(cave:any,g:any){const r=lightRadius(g);const out:string[]=[];for(let y=0;y<cave.height;y++)for(let x=0;x<cave.width;x++){const dx=x-g.spark.x,dy=y-g.spark.y;if(dx*dx+dy*dy<=r*r)out.push(`${x},${y}`)}return out}
