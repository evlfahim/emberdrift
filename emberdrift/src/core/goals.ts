export function runGoal(g:any,cave:any){
  const exit=cave.exit||{x:cave.width-2,y:Math.floor(cave.height/2)};
  const dx=exit.x-g.spark.x,dy=exit.y-g.spark.y;
  if(dx*dx+dy*dy<1.5)return "won";
  if(g.spark.energy<=0)return "lost";
  return "playing";
}
