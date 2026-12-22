<script setup lang="ts">
import {ref,onMounted,onBeforeUnmount} from 'vue'
import ObjectCard from './ObjectCard.vue'
import {hit,decorate,outside,type Item} from './objects'
import Phaser from 'phaser'
import {actor} from './actors'
import {cells,id,xy,nearest,route,places} from './grid'

import {warmRoom} from './assets'
const props=defineProps<{image:HTMLImageElement}>()
const emit=defineEmits<{(e:'back'):void; (e:'enter',index:number):void}>()
const host=ref<HTMLDivElement>()
const ready=ref(false), step=ref(0), near=ref(-1), speaker=ref(-1)
const line=ref(''), error=ref(''), saved=ref(true)
const key='iman:emeraude:livre:v1'
let at=id(876,540)
try{
  const state=JSON.parse(localStorage.getItem(key)||'null')
  if(state&&cells.has(state.at)&&[0,1,2,3].includes(state.step)){
    at=state.at;step.value=state.step
  }
}catch{saved.value=false}
function save(){
  try{localStorage.setItem(key,JSON.stringify({step:step.value,at}))}
  catch{saved.value=false}
}
const objects=outside
const selected=ref<Item>()
let useItem=(_:Item)=>{}
let pending:Item|undefined
let game:Phaser.Game|undefined
let travel=(_:number)=>{}
let speak=()=>{}
function enter(){
  if(near.value>=0 && near.value<3){
    save()
    emit('enter',near.value)
  }
}
const objective=['Retrouve Awa au marché','Apporte le livre à Fatou','Préviens Moussa à la mosquée','Un livre oublié · Quête terminée']
class Plaza extends Phaser.Scene{
  create(){
    useItem=decorate(this,objects)
    this.textures.addImage('city',props.image)
    this.add.image(0,0,'city').setOrigin(0)
    const [sx,sy]=xy(at)
    const hero=actor(this,sx,sy,0xffc622)
    const npcs=places.map(p=>actor(this,p.x,p.y,p.color,p.style))
    const marker=this.add.text(0,0,'!',{fontFamily:'sans-serif',fontSize:'24px',fontStyle:'bold',color:'#ffdb65',stroke:'#102e35',strokeThickness:6}).setOrigin(.5).setDepth(900)
    const goal=this.add.ellipse(0,0,22,10,0xfff2ae,.6).setStrokeStyle(2,0x165451).setVisible(false)
    const cam=this.cameras.main
    const fit=()=>cam.setZoom(Math.max(this.scale.width/1774,this.scale.height/887,.75))
      .setBounds(0,0,1774,887).startFollow(hero.body,true,.18,.18)
    fit()
    this.scale.on('resize',fit)
    let path:number[]=[],dest=-1,x=sx,y=sy,dx=0,dy=0
    function proximity(){
      near.value=places.findIndex(p=>Math.hypot(p.x-x,p.y-y)<60)
      if(dest<0)warmRoom(near.value)
      marker.setVisible(step.value<3)
      if(step.value<3){
        const p=places[step.value]
        marker.setPosition(p.x,p.y-72)
      }
    }
    proximity()
    function talk(i:number){
      if(i<0)return
      const p=places[i]
      speaker.value=i
      line.value=p.line
      if(i<3&&i===step.value){
        step.value++
        save()
        proximity()
      }else if(i<3){
        line.value=i<step.value?['Merci pour ton aide !','Le livre est bien ici.','À bientôt, mon ami !'][i]:
          'Tu cherches quelqu’un ? Va voir '+places[step.value].who+'.'
      }
    }
    function walk(to:number,i=-1){
      pending=undefined;selected.value=undefined
      speaker.value=-1
      dest=i
      path=route(at,to)
      const [gx,gy]=xy(to)
      goal.setPosition(gx,gy).setVisible(path.length>0)
    }
    function inspect(o:Item){
      walk(nearest(o.tx,o.ty))
      pending=o
    }
    travel=i=>{
      warmRoom(i)
      const p=places[i]
      walk(nearest(p.x+(i===3?-36:36),p.y),i)
    }
    speak=()=>{
      if(speaker.value>=0){speaker.value=-1;return}
      if(near.value>=0){path=[];dest=-1;goal.setVisible(false);talk(near.value)}
    }
    this.input.on('pointerdown',(pointer:Phaser.Input.Pointer)=>{
      if(selected.value)return
      const pos=cam.getWorldPoint(pointer.x,pointer.y)
      const obj=hit(objects,pos.x,pos.y)
      if(obj)return inspect(obj)
      const i=places.findIndex(p=>Math.abs(pos.x-p.x)<32&&pos.y>=p.y-88&&pos.y<=p.y+12)
      if(i>=0)travel(i)
      else walk(nearest(pos.x,pos.y))
    })
    const keyboard=this.input.keyboard
    const arrows=keyboard?.createCursorKeys()
    keyboard?.on('keydown',(e:KeyboardEvent)=>{
      if(e.repeat)return
      if(selected.value){if(e.key==='Escape')selected.value=undefined;return}
      if(e.key==='Escape'){if(speaker.value>=0)speaker.value=-1;else emit('back')}
      if(e.key.toLowerCase()==='o'){
        inspect([...objects].sort((a,b)=>Math.hypot(a.tx-x,a.ty-y)-Math.hypot(b.tx-x,b.ty-y))[0])
        return
      }
      if(e.key.toLowerCase()==='f')enter()
      if(e.key.toLowerCase()==='e')speak()
      if(/^[1-5]$/.test(e.key))travel(Number(e.key)-1)
    })
    this.events.on('update',(time:number,delta:number)=>{
      npcs.forEach((n,i)=>n.body.y=places[i].y+Math.sin(time/430+i)*1.25)
      if(selected.value)return
      const dir=arrows?.left.isDown?-1:arrows?.right.isDown?1:arrows?.up.isDown?-160:arrows?.down.isDown?160:0
      if(dir){
        pending=undefined
        path=[];dest=-1;goal.setVisible(false);speaker.value=-1
      }
      const [tx,ty]=xy(at)
      if(tx===x&&ty===y){
        const next=dir?at+dir:path.shift()
        if(next!==undefined&&cells.has(next)){
          at=next
        }else{
          goal.setVisible(false)
          if(pending){
            selected.value=pending
            pending=undefined
          }
          if(dest>=0&&dest===near.value)talk(dest)
          dest=-1
          hero.pose(x,y,dx,dy,0)
          return
        }
      }
      const [gx,gy]=xy(at),speed=Math.min(12,delta*.27)
      dx=gx-x;dy=gy-y
      x+=Phaser.Math.Clamp(dx,-speed,speed)
      y+=Phaser.Math.Clamp(dy,-speed,speed)
      hero.pose(x,y,dx,dy,time)
      if(x===gx&&y===gy)proximity()
    })
    ready.value=true
  }
}
onMounted(()=>{
  game=new Phaser.Game({type:Phaser.CANVAS,parent:host.value!,scene:Plaza,pixelArt:true,
    scale:{mode:Phaser.Scale.RESIZE},backgroundColor:'#103530'})
  window.addEventListener('pagehide',save)
})
onBeforeUnmount(()=>{save();window.removeEventListener('pagehide',save);game?.destroy(true)})
</script>
<template>
  <main>
    <header><button @click="emit('back')">‹ Carte</button><span>{{error||objective[step]}}<small v-if="!saved"> · Sauvegarde indisponible</small></span><strong>{{step}}/3</strong></header>
    <div ref="host" class="play"></div>
    <aside v-if="speaker>=0" aria-live="polite"><div><b>{{places[speaker].who}}</b><br>{{line}}</div><button class="next" v-if="speaker<3" @click="enter">Entrer</button><button @click="speak">Fermer</button></aside>
    <div v-else-if="near>=0&&!selected" class="talk"><button @click="speak">Parler à {{places[near].who}} · E</button><button class="next" v-if="near<3" @click="enter">Entrer · F</button></div>
    <nav :style="{visibility:selected?'hidden':'visible'}"><button v-for="(p,i) in places" :key="p.name" :disabled="!ready" :class="{next:i===step && step<3}" @click="travel(i)">{{step>i?'✓':i+1}} {{p.name}}</button></nav>
    <ObjectCard v-if="selected" :item="selected" @close="selected=undefined" @use="useItem" />
  </main>
</template>
<style scoped>
main{height:100dvh;box-sizing:border-box;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);display:grid;grid-template-rows:auto minmax(0,1fr) auto;background:#102e35;color:white;font:15px system-ui}
.play{overflow:hidden;min-width:0;touch-action:none}
header,nav,aside{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:5px}
strong,b{color:#ffdb83;padding-right:8px}
button{background:#20494d;color:white;min-height:44px;padding:4px 9px;border-radius:9px;cursor:pointer;white-space:nowrap}
nav{flex-wrap:wrap}
nav button{flex:1}
button.next{background:#ffdb83;color:#103530}
.talk{display:flex;gap:6px}aside,.talk{position:absolute;bottom:calc(62px + env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);z-index:2}
aside{flex-wrap:wrap}aside div{flex:1 1 155px}aside{background:#102e35;border:2px solid #ffdb83;border-radius:14px;width:min(500px,85vw);padding:12px;box-shadow:0 4px 16px #0005}
@media(max-width:620px){button{font-size:13px;padding:3px}header{font-size:13px}aside,.talk{bottom:calc(112px + env(safe-area-inset-bottom))}}
</style>
