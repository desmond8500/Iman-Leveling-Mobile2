// Coordonnées des pieds en pixels du fond V3. Les cases font 12 px.
export const places = [
  {name:'Marché',who:'Awa',x:180,y:636,color:0xe64988,style:1,
    line:'J’ai trouvé ce livre sous mon étal. Peux-tu le rapporter à la bibliothèque ?'},
  {name:'Bibliothèque',who:'Fatou',x:1404,y:204,color:0x2884db,style:1,
    line:'Merci ! Moussa cherchait ce livre. Dis-lui qu’il peut le récupérer ici.'},
  {name:'Mosquée',who:'Moussa',x:240,y:204,color:0xffecd0,style:2,
    line:'Tu as retrouvé mon livre ! Merci d’en avoir pris soin.'},
  {name:'Jardin',who:'Mariama',x:936,y:120,color:0x22b285,style:1,
    line:'Depuis cette allée, tu peux longer la mer des deux côtés.'},
  {name:'Basket',who:'Issa',x:1572,y:552,color:0xe75b2d,style:0,
    line:'On joue après les cours. Tu peux aussi entrer par le trottoir.'}
]
const paths=[
 [264,300,1464,420],[324,420,1248,492],[384,492,1200,552],
 [468,552,1188,588],[636,588,1092,612],[768,600,960,744],
 [216,204,336,300],[1368,204,1512,300],[828,204,948,300],
 [852,108,924,216],[612,108,1188,120],
 [0,744,1774,780],[0,696,672,744],[1068,696,1774,744],
 [144,636,312,696],[1200,552,1236,564],[1224,564,1236,696],
 [1464,396,1524,492],[1296,480,1716,624],[1476,624,1524,696]
]
const blocks=[[804,372,948,456],[600,576,636,624],[1080,576,1128,624],
 [384,528,420,564],[1284,528,1320,588],[1692,528,1734,588]]
export const id=(x:number,y:number)=>Math.round(y/12)*160+Math.round(x/12)
export const xy=(n:number)=>[n%160*12,Math.floor(n/160)*12]
export const cells=new Set<number>()
for(let y=0;y<888;y+=12)for(let x=0;x<1774;x+=12){
 const inside=([l,t,r,b]:number[])=>x>=l&&x<=r&&y>=t&&y<=b
 if(paths.some(inside)&&!blocks.some(inside)&&
    !places.some(p=>Math.abs(x-p.x)<24&&Math.abs(y-p.y)<12))cells.add(id(x,y))
}
export function nearest(x:number,y:number){
 let best=Infinity, result=0
 for(const n of cells){
   const [a,b]=xy(n),d=(x-a)**2+(y-b)**2
   if(d<best){best=d;result=n}
 }
 return result
}
export function route(start:number,end:number){
 const prev=new Map([[start,start]]),queue=[start]
 for(let i=0;i<queue.length;i++){
   const n=queue[i]
   if(n===end){
     const path:number[]=[]
     for(let k=end;k!==start;k=prev.get(k)!)path.push(k)
     return path.reverse()
   }
   for(const k of [n-1,n+1,n-160,n+160]){
     if(!cells.has(k)||prev.has(k))continue
     prev.set(k,n);queue.push(k)
   }
 }
 return []
}
