<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import mapUrl from '../art/world.webp'
import atlasUrl from '../art/atlas.webp'
import data from './zones.json'
const zones = data as [string,string,number,number][]
const emit = defineEmits<{ (e:'select', id:string):void; (e:'enter'):void; (e:'loaded'):void }>()
import {animateWorld} from './scene.js'
const layer=ref<HTMLCanvasElement>()
let fx: ReturnType<typeof animateWorld> | undefined
const phase=ref('Midi')
const paused=ref(false)
const current=ref('ville')
const loading=ref('Chargement de la carte…')
function choose(id:string){
  current.value=id
  emit('select',id)
}
onMounted(()=>{
  fx=animateWorld(layer.value!,mapUrl,atlasUrl,()=>{
    loading.value=''
    emit('loaded')
  },()=>loading.value='Carte indisponible. Recharge la page.')
})
onBeforeUnmount(()=>fx?.stop())
</script>
<template>
  <section class="world">
    <div class="stage">
      <div class="board">
        <canvas ref="layer"></canvas>
        <span v-if="loading">{{loading}}</span>
        <template v-else>
          <button v-for="([id,name,x,y],i) in zones" :key="id" :aria-label="name"
            :aria-pressed="id===current" :style="{left:x/17.74+'%',top:y/8.87+'%'}"
            @click="choose(id)">{{i+1}}</button>
        </template>
      </div>
    </div><footer><select aria-label="Heure" v-model="phase" @change="fx?.phase(($event.target as HTMLSelectElement).value)"><option v-for="p in ['Matin','Midi','Soir','Nuit']" :key="p">{{p}}</option></select><button @click="paused=!paused;fx?.pause()">{{paused?'Reprendre':'Pause'}}</button>
    <select aria-label="Destination" :value="current" @change="choose(($event.target as HTMLSelectElement).value)">
      <option v-for="([id,name],i) in zones" :key="id" :value="id">{{i+1}} · {{name}}</option>
    </select>
  <button v-if="current==='ville'" @click="emit('enter')">Explorer</button></footer></section>
</template>
<style scoped>
.world{display:grid;grid-template-rows:minmax(0,1fr) auto;height:100dvh;background:#102e35;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);box-sizing:border-box}

.stage{display:grid;place-items:center;container-type:size}
.board{position:relative;width:min(100cqw,200cqh);aspect-ratio:2}
canvas{display:block;width:100%}
.board span{position:absolute;inset:0;display:grid;place-items:center;color:white;font:16px system-ui}
.board button{position:absolute;transform:translate(-50%,-50%);width:clamp(23px,4cqw,32px);height:auto;min-height:0;padding:0;aspect-ratio:1;border-radius:50%;background:#133c49;border:2px solid white;color:white;font-size:14px}
.board button[aria-pressed=true]{background:#b74913}
footer{display:flex}footer select:last-of-type{flex:1;min-width:0}.stage{position:relative;min-width:0;overflow:hidden}
select{font:16px system-ui;background:#133c49;color:white;border:none;padding:12px;min-height:48px}
@media(max-width:480px){footer{display:grid;grid-template-columns:1fr 1fr}footer button{min-height:44px}}</style>

