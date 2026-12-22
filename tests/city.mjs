import assert from 'node:assert/strict'
import {cells,id,nearest,places,route,xy} from '../src/grid.ts'
const start=id(876,540)
const seen=new Set([start])
for(const pos of seen){
  for(const d of [1,-1,160,-160])if(cells.has(pos+d))seen.add(pos+d)
}
assert.equal(seen.size,cells.size)
for(const [x,y] of [[876,420],[528,264],[1200,276],[408,552],[1320,564],[480,660],[696,816]]){
  assert(!cells.has(id(x,y)), 'Obstacle '+[x,y])
}
for(const [x,y] of [[888,252],[1500,456],[1500,660],[1224,612],[876,756]]){
  assert(seen.has(id(x,y)), 'Accès '+[x,y])
}
for(const [i,p] of places.entries()){
  const end=nearest(p.x+(i===3?-36:36),p.y)
  const [x,y]=xy(end)
  assert(Math.hypot(x-p.x,y-p.y)<60)
  assert.equal(route(start,end).at(-1),end)
}
console.log(seen.size,'cases reliées, 5 PNJ accessibles')
