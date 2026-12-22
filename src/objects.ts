import Phaser from 'phaser'

export type Item = {
  key:string; name:string; verb:string; text:string; result:string
  x:number; y:number; tx:number; ty:number; width:number; height:number
}
export const outside:Item[]=[
  {key:'water',name:'Fontaine',verb:'Remplir la gourde',text:'Le jardin a besoin d’eau. Remplis ta gourde pour arroser les fleurs.',result:'Gourde pleine ! Monte les marches derrière la fontaine.',x:882,y:404,tx:876,ty:480,width:132,height:120},
  {key:'flowers',name:'Jardinière',verb:'Arroser',text:'Les fleurs ont soif. Un peu d’eau les aiderait.',result:'Les fleurs se redressent. Merci pour ton aide !',x:750,y:145,tx:852,ty:156,width:166,height:84},
  {key:'bench',name:'Banc',verb:'Regarder sous le banc',text:'Quelque chose dépasse sous le siège…',result:'Un marque-page oublié ! Dépose-le dans le livre de la bibliothèque.',x:690,y:255,tx:684,ty:300,width:86,height:60},
  {key:'hoop',name:'Panier de basket',verb:'Tirer',text:'Vise le panier depuis la ligne de lancer franc.',result:'Bien joué ! Le ballon est passé dans le filet.',x:1700,y:529,tx:1596,ty:516,width:86,height:116}
]
export const indoors:Item[][]=[
  [{key:'fruit',name:'Étal de fruits',verb:'Préparer un panier',text:'Awa veut offrir des fruits à une famille du quartier.',result:'Mangues et bananes sont prêtes à être partagées.',x:735,y:130,tx:696,ty:224,width:190,height:112}],
  [{key:'book',name:'Livre ouvert',verb:'Déposer le marque-page',text:'Un livre attend son marque-page. Regarde sous le banc de la place.',result:'Le marque-page est de nouveau à sa place.',x:452,y:119,tx:444,ty:213,width:164,height:96}],
  [{key:'lamp',name:'Lanterne',verb:'Allumer',text:'Éclaire doucement la salle de prière.',result:'Une lumière dorée éclaire la salle.',x:344,y:112,tx:348,ty:216,width:95,height:118}]
]
export const all=[...outside,...indoors.flat()]
const storage='iman:objects:v1'
export function collected(){
  try{
    const keys=JSON.parse(localStorage.getItem(storage)||'[]')
    return new Set(all.filter(o=>Array.isArray(keys)&&keys.includes(o.key)).map(o=>o.key))
  }catch{return new Set<string>()}
}
export function decorate(scene:Phaser.Scene,items:Item[]){
  const found=collected()
  const marks=items.map(o=>scene.add.text(o.x,o.y,'✦',{fontSize:'27px',color:'#ffe477',stroke:'#21363a',strokeThickness:5})
    .setOrigin(.5).setDepth(950))
  function refresh(){
    items.forEach((o,i)=>{
      marks[i].setText(found.has(o.key)?'✓':'✦').setColor(found.has(o.key)?'#8cffe2':'#ffe477')
    })
  }
  function glow(o:Item){
    for(const r of [50,33,16])scene.add.circle(o.x,o.y,r,0xffd560,.23).setDepth(1)
  }
  const lamp=items.find(o=>o.key==='lamp')
  if(lamp&&found.has(lamp.key))glow(lamp)
  refresh()
  return (o:Item)=>{
    if(o.key==='lamp'&&!found.has(o.key))glow(o)
    found.add(o.key)
    refresh()
    if(o.key==='hoop'){
      const ball=scene.add.circle(o.tx,o.ty-32,10,0xff8820).setStrokeStyle(2,0x542211).setDepth(980)
      scene.tweens.addCounter({from:0,to:1,duration:830,onUpdate:t=>{
        const v=t.getValue()??0
        ball.setPosition(o.tx+118*v,o.ty-32+107*v-410*v*(1-v))
      },onComplete:()=>ball.destroy()})
    }else{
      for(let i=0;i<10;i++){
        const dot=scene.add.circle(o.x+i*7-32,o.y+12,4,['water','flowers'].includes(o.key)?0x76eaff:0xffe486).setDepth(980)
        scene.tweens.add({targets:dot,y:o.y-35-i%3*10,alpha:0,duration:750,delay:i*30,onComplete:()=>dot.destroy()})
      }
    }
  }
}
export function hit(items:Item[],x:number,y:number){
  return items.find(o=>Math.abs(x-o.x)<=o.width/2&&Math.abs(y-o.y)<=o.height/2)
}
export function saveObjects(keys:Set<string>){
  try{localStorage.setItem(storage,JSON.stringify([...keys]));return true}catch{return false}
}
