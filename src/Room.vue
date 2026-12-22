<script setup lang="ts">
import {onBeforeUnmount,onMounted,ref} from 'vue'
import Reader from './Reader.vue'
import ObjectCard from './ObjectCard.vue'
import {hit,decorate,indoors,type Item} from './objects'
import Phaser from 'phaser'
import {actor} from './actors'
import {places} from './grid'

const props=defineProps<{index:number,image:HTMLImageElement}>()
const emit=defineEmits<{(e:'exit'):void}>()
const room=[
  {file:'market',question:'Le marchand te rend 500 F de trop. Que fais-tu ?',choices:['Je le préviens','Je garde la monnaie'],answer:0,info:'Tu as fait preuve d’honnêteté en lui rendant les 500 F.'},
  {file:'library',question:'Tu trouves un livre emprunté par un autre lecteur. À qui le confier ?',choices:['À un passant','À la bibliothécaire'],answer:1,info:'Elle pourra enregistrer le retour et prévenir le lecteur.'},
  {file:'mosque',question:'Quelqu’un prie près de toi. Comment éviter de le déranger ?',choices:['Je parle fort','Je reste discret'],answer:1,info:'Le silence aide chacun à se concentrer.'}
][props.index]
const reading=ref(false)
function browse(){
  if(props.index!==1||quiz.value||selected.value)return
  reading.value=true
}
const host=ref<HTMLDivElement>()
const status=ref('Chargement…')
const quiz=ref(false), feedback=ref(''), done=ref(false)
const key='iman:emeraude:activity:'+room.file
try { done.value=localStorage.getItem(key)==='1' } catch {}
function open(){
  feedback.value=done.value?room.info:''
  quiz.value=true
}
function answer(i:number){
  if(i!==room.answer){feedback.value='Essaie encore.';return}
  done.value=true
  feedback.value=room.info
  try{localStorage.setItem(key,'1')}catch{feedback.value+=' Progression locale indisponible.'}
}
const objects=indoors[props.index]
const selected=ref<Item>()
let useItem=(_:Item)=>{}
let pending:Item|undefined
let game:Phaser.Game|undefined
let visit=()=>{}
class Interior extends Phaser.Scene{
  create(){
    useItem=decorate(this,objects)
    this.textures.addImage('room',props.image)
    this.add.image(0,0,'room').setOrigin(0).setDisplaySize(960,540)
    let x=480,y=430,tx=x,ty=y,action=''
    const hero=actor(this,x,y,0xffc622)
    const mark=this.add.circle(480,240,20,0x123c36).setStrokeStyle(3,0xffdb83)
    this.add.text(480,240,'?',{fontSize:'26px',fontStyle:'bold',color:'#ffdb83'}).setOrigin(.5)
    this.add.text(480,498,'▼',{fontSize:'24px',color:'#ffe29c',stroke:'#163936',strokeThickness:4}).setOrigin(.5)
    const arrows=this.input.keyboard?.createCursorKeys()
    function target(a:string,bx:number,by:number){
      selected.value=undefined;pending=undefined
      action=a;tx=Phaser.Math.Clamp(bx,234,726);ty=Phaser.Math.Clamp(by,208,446)
    }
    function inspect(o:Item){
      target('object',o.tx,o.ty)
      pending=o
    }
    visit=()=>target('quiz',480,326)
    this.input.on('pointerdown',(p:Phaser.Input.Pointer)=>{
      if(reading.value||quiz.value||selected.value)return
      if(props.index===1&&(
        (p.x>355&&p.x<606&&p.y<70)||
        ((p.x<162||p.x>798)&&(p.y<145||(p.y>210&&p.y<296)||(p.y>356&&p.y<444)))
      )){browse();return}
      const obj=hit(objects,p.x,p.y)
      if(obj)return inspect(obj)
      if(Math.hypot(p.x-480,p.y-240)<54)visit()
      else if(p.y>=453&&Math.abs(p.x-480)<86)target('exit',480,446)
      else target('',p.x,p.y)
    })
    this.input.keyboard?.on('keydown',(e:KeyboardEvent)=>{
      if(e.repeat||reading.value)return
      if(e.key.toLowerCase()==='l')browse()
      if(selected.value){if(e.key==='Escape')selected.value=undefined;return}
      if(e.key==='Escape'){if(quiz.value)quiz.value=false;else emit('exit')}
      if(!quiz.value&&e.key.toLowerCase()==='o')inspect(objects[0])
      if(!quiz.value&&e.key.toLowerCase()==='e')visit()
    })
    this.events.on('update',(t:number,delta:number)=>{
      if(reading.value||quiz.value||selected.value)return
      const speed=Math.min(15,delta*.22)
      const dx=arrows?.left.isDown?-1:arrows?.right.isDown?1:0
      const dy=arrows?.up.isDown?-1:arrows?.down.isDown?1:0
      if(dx||dy){
        if(dy===1&&y>=445&&Math.abs(x-480)<55){emit('exit');return}
        target('',x+dx*speed,y+dy*speed)
      }
      const a=tx-x,b=ty-y,d=Math.hypot(a,b)
      if(d<=speed){x=tx;y=ty}else{x+=speed*a/d;y+=speed*b/d}
      hero.pose(x,y,a,b,t)
      mark.setScale(1+Math.sin(t/300)*.08)
      if(x===tx&&y===ty){
        if(action==='object')selected.value=pending
        if(action==='quiz')open()
        if(action==='exit')emit('exit')
        action=''
      }
    })
    status.value=''
  }
}
onMounted(()=>{
  game=new Phaser.Game({type:Phaser.CANVAS,parent:host.value!,scene:Interior,pixelArt:true,
    width:960,height:540,scale:{mode:Phaser.Scale.FIT,autoCenter:Phaser.Scale.CENTER_BOTH}})
})
onBeforeUnmount(()=>game?.destroy(true))
</script>
<template>
  <main>
    <header><button @click="emit('exit')">‹ Place</button>
      <button v-if="index===1" class="books" @click="browse">Livres · L</button>
      <strong v-else>{{places[index].name}}</strong>
      <button :disabled="!!status" @click="visit">{{status||(done?'✓ Relire':'Activité · E')}}</button>
    </header>
    <div ref="host" class="stage"></div>
    <section v-if="quiz" role="dialog" aria-label="Activité">
      <article>
        <strong>{{done?'Activité réussie':room.question}}</strong>
        <p aria-live="polite">{{feedback}}</p>
        <template v-if="!done">
          <button v-for="(choice,i) in room.choices" :key="choice" @click="answer(i)">{{choice}}</button>
        </template>
        <button class="close" @click="quiz=false">Fermer</button>
      </article>
    </section>
    <Reader v-if="reading" @close="reading=false"/>
    <ObjectCard v-if="selected" :item="selected" @close="selected=undefined" @use="useItem" />
  </main>
</template>
<style scoped>
main{display:grid;grid-template-rows:auto minmax(0,1fr);height:100dvh;color:white;background:#102e35;font:16px system-ui;box-sizing:border-box;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)}
.stage{min-width:0;overflow:hidden;touch-action:none}
header{display:flex;align-items:center;justify-content:space-between;padding:6px}
button{min-height:44px;border-radius:10px;cursor:pointer;font-size:14px;padding:6px 10px}
section{position:fixed;inset:0;display:grid;place-items:center;background:#001a2299;overflow:auto}
article{width:min(400px,80vw);background:#103832;border:2px solid #ffdb83;border-radius:16px;padding:18px}
article button{display:block;width:100%;margin-top:6px}
.close{background:#22554e;color:white}
.books{background:#d4f1d4;color:#134133}
@media(max-width:380px){header button{padding:4px;font-size:13px}}
</style>
