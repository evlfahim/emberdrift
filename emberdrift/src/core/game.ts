import {findClearCell} from "./cave"
export function createGame(seed:number,cave?:any){const g:any={seed,time:0,spark:{x:0,y:0,vx:0,vy:0,energy:100},state:"ready"};if(cave){const s=findClearCell(cave,1,Math.floor(cave.height/2));g.spark.x=s.x+0.5;g.spark.y=s.y+0.5}return g}
export function step(g:any,dt:number,input:{x:number,y:number}){g.time+=dt;g.spark.vx+=input.x*dt;g.spark.vy+=input.y*dt;g.spark.x+=g.spark.vx*dt;g.spark.y+=g.spark.vy*dt;g.spark.energy=Math.max(0,g.spark.energy-dt*2);return g}
