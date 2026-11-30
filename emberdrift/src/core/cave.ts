export function generateCave(seed:number){
  let s=seed>>>0;
  const rnd=()=>((s=(s*1664525+1013904223)>>>0)/4294967296);
  const width=32,height=24;
  const cells:number[][]=[];
  for(let y=0;y<height;y++){const row:number[]=[];for(let x=0;x<width;x++){row.push(rnd()<0.32?1:0)}cells.push(row)}
  // force exit cell clear
  const exit={x:width-2,y:Math.floor(height/2)};
  cells[exit.y]![exit.x]=0;
  // start cell clear
  const start={x:1,y:Math.floor(height/2)};
  cells[start.y]![start.x]=0;
  const clearCells:{x:number,y:number}[]=[];
  for(let y=0;y<height;y++)for(let x=0;x<width;x++){if(!cells[y]![x])clearCells.push({x,y})}
  const pick=(n:number,exclude:Set<string>)=>{
    const pool=clearCells.filter(c=>!exclude.has(`${c.x},${c.y}`));
    const out:{x:number,y:number}[]=[];
    const used=new Set<string>();
    let guard=0;
    while(out.length<n&&guard++<500){
      const c=pool[Math.floor(rnd()*pool.length)];
      if(!c)break;
      const k=`${c.x},${c.y}`;
      if(used.has(k))continue;
      used.add(k);out.push(c);
    }
    return out;
  };
  const startKey=`${start.x},${start.y}`,exitKey=`${exit.x},${exit.y}`;
  const motes=pick(5,new Set([startKey,exitKey])).map(c=>({...c,taken:false}));
  const gloom=pick(6,new Set([startKey,exitKey,...motes.map(m=>`${m.x},${m.y}`)]));
  return {width,height,cells,exit,start,motes,gloom};
}
export function isWall(cave:any,x:number,y:number){if(x<0||y<0||x>=cave.width||y>=cave.height)return true;return cave.cells[y]?.[x]===1}
export function findClearCell(cave:any,preferX?:number,preferY?:number){const px=preferX??1,py=preferY??Math.floor(cave.height/2);for(let r=0;r<Math.max(cave.width,cave.height);r++){for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){const x=px+dx,y=py+dy;if(x>=0&&y>=0&&x<cave.width&&y<cave.height&&!isWall(cave,x,y))return {x,y}}}return {x:1,y:1}}
export function inGloom(cave:any,x:number,y:number){const cx=Math.floor(x),cy=Math.floor(y);return (cave.gloom||[]).some((g:any)=>g.x===cx&&g.y===cy)}
