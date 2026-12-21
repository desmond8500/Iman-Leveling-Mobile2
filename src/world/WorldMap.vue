<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import Phaser from 'phaser'
import data from './zones.json'
const zones = data as [string,string,number,number][]
const emit = defineEmits<{ (e:'select', id:string):void; (e:'enter'):void }>()
import {animateWorld} from './scene.js'
const layer=ref<HTMLCanvasElement>()
let fx: ReturnType<typeof animateWorld> | undefined
const phase=ref('Midi')
const paused=ref(false)
const host = ref<HTMLDivElement>()
const current = ref('ville')
let game: Phaser.Game | undefined
let observer: ResizeObserver | undefined
let redraw = () => {}
function choose(id:string) {
  current.value = id
  redraw()
  emit('select',id)
}
class World extends Phaser.Scene {
  create() {
    const map={width:1774,height:887}
    const pins = zones.map(([id],i) => {
      const circle = this.add.circle(0,0,13,0x133c49).setStrokeStyle(2,0xffffff)
      const label = this.add.text(0,0,String(i+1),{fontFamily:'sans-serif',fontSize:'14px',fontStyle:'bold'}).setOrigin(.5)
      const hit = this.add.zone(0,0,44,44).setInteractive({useHandCursor:true})
      hit.on('pointerdown',()=>choose(id))
      return {circle,label,hit}
    })
    redraw = () => {
      const {width:w,height:h} = this.scale
      const s = Math.min(w/map.width,h/map.height)
      const left = (w-map.width*s)/2, top = (h-map.height*s)/2
      if(layer.value) Object.assign(layer.value.style,{width:s*1774+"px",height:s*887+"px",left:left+"px",top:top+"px"})
      pins.forEach(({circle,label,hit},i)=>{
        const [id,,x,y] = zones[i]
        for(const item of [circle,label,hit]) item.setPosition(left+x*s,top+y*s)
        circle.setFillStyle(id===current.value?0xb74913:0x133c49)
        hit.setSize(Math.min(44,205*s),Math.min(44,205*s))
        hit.input?.hitArea.setTo(0,0,hit.width,hit.height)
      })
    }
    this.scale.on('resize',redraw)
    redraw()
  }
}
onMounted(()=>{
  const el=host.value!
  fx=animateWorld(layer.value!,import.meta.env.BASE_URL+"assets/world/")
  game=new Phaser.Game({type:Phaser.AUTO,parent:el,transparent:true,
    scale:{mode:Phaser.Scale.RESIZE,width:el.clientWidth,height:el.clientHeight},scene:World})
  observer=new ResizeObserver(()=>game?.scale.refresh())
  observer.observe(el)
})
onBeforeUnmount(()=>{fx?.stop();observer?.disconnect();game?.destroy(true);redraw=()=>{}})
</script>
<template>
  <section class="world">
    <div class="stage"><canvas ref="layer"></canvas><div ref="host" class="pins"></div></div><footer><select aria-label="Heure" v-model="phase" @change="fx?.phase(($event.target as HTMLSelectElement).value)"><option v-for="p in ['Matin','Midi','Soir','Nuit']" :key="p">{{p}}</option></select><button @click="paused=!paused;fx?.pause()">{{paused?'Reprendre':'Pause'}}</button>
    <select aria-label="Destination" :value="current" @change="choose(($event.target as HTMLSelectElement).value)">
      <option v-for="([id,name],i) in zones" :key="id" :value="id">{{i+1}} · {{name}}</option>
    </select>
  <button v-if="current==='ville'" @click="emit('enter')">Explorer</button></footer></section>
</template>
<style scoped>
.world{display:grid;grid-template-rows:minmax(0,1fr) auto;height:100dvh;background:#102e35;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);box-sizing:border-box}
.pins,.stage>canvas{position:absolute;inset:0}footer{display:flex}footer select:last-of-type{flex:1;min-width:0}.stage{position:relative;min-width:0;overflow:hidden}
select{font:16px system-ui;background:#133c49;color:white;border:none;padding:12px;min-height:48px}
@media(max-width:480px){footer{display:grid;grid-template-columns:1fr 1fr}button{min-height:44px}}</style>

