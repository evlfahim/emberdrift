export function createGame(seed:number){return {seed,time:0,spark:{x:0,y:0,vx:0,vy:0,energy:100},state:"ready"}}
export function step(g:any,dt:number,input:{x:number,y:number}){g.time+=dt;g.spark.vx+=input.x*dt;g.spark.vy+=input.y*dt;g.spark.x+=g.spark.vx*dt;g.spark.y+=g.spark.vy*dt;g.spark.energy=Math.max(0,g.spark.energy-dt*2);return g}
