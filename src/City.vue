<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import Phaser from 'phaser'

const emit = defineEmits<{(e:'back'):void}>()
const host = ref<HTMLDivElement>()
const stops = [
  { name:'Marché', node:4, message:'Awa te confie un livre à rapporter à la bibliothèque.' },
  { name:'Bibliothèque', node:10, message:'Livre rendu ! Retrouve son propriétaire devant la mosquée.' },
  { name:'Mosquée', node:7, message:'Merci pour ton aide ! Mission accomplie.' }
]
const step = ref(0)
const message = ref('Un livre oublié · Retrouve Awa au marché.')
const ready = ref(false)
let game: Phaser.Game | undefined
let travel = (_:number)=>{}

// Les segments suivent les escaliers et contournent les jardinières.
const points = [[870,552],[844,618],[784,781],[618,782],[490,754],
  [636,497],[457,417],[355,273],[1124,480],[1320,406],[1494,304]]
const edges = [[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[0,8],[8,9],[9,10]]
function route(from:number,to:number){
  const queue=[[from]], seen=new Set([from])
  while(queue.length){
    const path=queue.shift()!, last=path[path.length-1]
    if(last===to)return path.slice(1)
    for(const pair of edges){
      if(!pair.includes(last))continue
      const next=pair.find(v=>v!==last)!
      if(!seen.has(next)){seen.add(next);queue.push([...path,next])}
    }
  }
  return []
}
class Plaza extends Phaser.Scene {
  preload(){
    const base=import.meta.env.BASE_URL+'assets/world/'
    this.load.image('city',base+'city.png')
    this.load.spritesheet('people',base+'atlas.png',{frameWidth:627,frameHeight:627})
    this.load.on('loaderror',()=>message.value='Chargement impossible. Reviens à la carte et réessaie.')
  }
  create(){
    this.add.image(0,0,'city').setOrigin(0)
    this.add.image(431,754,'people',1).setOrigin(.5,1).setDisplaySize(86,86)
    const shadow=this.add.ellipse(870,552,42,12,0x352142,.35)
    const hero=this.add.image(870,552,'people',0).setOrigin(.5,1).setDisplaySize(90,90)
    const marks=stops.map(({node},i)=>{
      const [x,y]=points[node]
      return this.add.circle(x,y-119,28,0x143c39).setStrokeStyle(4,0xffda77)
    })
    marks.forEach((mark,i)=>this.add.text(mark.x,mark.y,String(i+1),
      {fontSize:'32px',fontStyle:'bold'}).setOrigin(.5))
    const highlight=()=>marks.forEach((m,i)=>m.setFillStyle(i===step.value?0xb84917:0x143c39))
    highlight()
    let at=0, target=0, walking=false
    const advance=()=>{
      if(walking)return
      if(at===target){
        const i=stops.findIndex(s=>s.node===at)
        if(i===step.value){
          message.value=stops[i].message
          step.value++
          highlight()
        }else if(i>=0 && step.value<3)message.value='Prochaine étape · '+stops[step.value].name
        return
      }
      const next=route(at,target)[0]
      const [x,y]=points[next]
      walking=true
      hero.setFlipX(x<hero.x)
      this.tweens.add({targets:[hero,shadow],x,y,duration:Math.hypot(hero.x-x,hero.y-y)*3.5,
        onComplete:()=>{at=next;walking=false;advance()}})
    }
    travel=node=>{target=node;advance()}
    const camera=this.cameras.main
    const resize=()=>{
      const z=Math.max(this.scale.width/1774,this.scale.height/887,Math.min(.72,this.scale.width/760))
      camera.setZoom(z).setBounds(0,0,1774,887).startFollow(shadow,true,0.15,0.15)
    }
    resize()
    this.scale.on('resize',resize)
    this.input.on('pointerdown',(p:Phaser.Input.Pointer)=>{
      const pos=camera.getWorldPoint(p.x,p.y)
      const mark=marks.findIndex(m=>Math.hypot(m.x-pos.x,m.y-pos.y)<55)
      if(mark>=0)return travel(stops[mark].node)
      const distances=points.map(([x,y])=>Math.hypot(x-pos.x,y-pos.y))
      travel(distances.indexOf(Math.min(...distances)))
    })
    this.input.keyboard?.on('keydown',(e:KeyboardEvent)=>{
      if(e.key==='Escape')emit('back')
      if(/^[123]$/.test(e.key))travel(stops[Number(e.key)-1].node)
      const dirs:Record<string,number[]>={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}
      const dir=dirs[e.key]
      if(!dir||walking)return
      const [x,y]=points[at]
      let best=.25, candidate=at
      for(const edge of edges.filter(e=>e.includes(at))){
        const n=edge.find(v=>v!==at)!, dx=points[n][0]-x, dy=points[n][1]-y
        const score=(dir[0]*dx+dir[1]*dy)/Math.hypot(dx,dy)
        if(score>best){best=score;candidate=n}
      }
      travel(candidate)
    })
    ready.value=true
  }
}
onMounted(()=>{
  game=new Phaser.Game({type:Phaser.AUTO,parent:host.value!,scene:Plaza,
    scale:{mode:Phaser.Scale.RESIZE},backgroundColor:'#103530'})
})
onBeforeUnmount(()=>game?.destroy(true))
</script>
<template>
  <main>
    <header><button @click="emit('back')">‹ Carte</button><span aria-live="polite">{{message}}</span><strong>{{step}}/3</strong></header>
    <div ref="host" class="play"></div>
    <nav><button v-for="(stop,i) in stops" :key="stop.node" :disabled="!ready"
      :class="{next:i===step}" @click="travel(stop.node)">{{i&lt;step?'✓':i+1}} {{stop.name}}</button></nav>
  </main>
</template>
<style scoped>
main{height:100dvh;box-sizing:border-box;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);display:grid;grid-template-rows:auto minmax(0,1fr) auto;background:#102e35;color:white;font:15px system-ui}
.play{overflow:hidden;min-width:0;touch-action:none}
header,nav{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:5px}
strong{color:#ffdb83;padding-right:8px}
button{background:#20494d;color:white;min-height:44px;padding:4px 9px;border-radius:9px;cursor:pointer;white-space:nowrap}
nav button{flex:1}
button.next{background:#ffdb83;color:#103530}
@media(max-width:450px){button{font-size:13px;padding:3px}header{font-size:13px}}
</style>
