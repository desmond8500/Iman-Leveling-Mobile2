<script setup lang="ts">
import {ref,shallowRef,type Component} from 'vue'
import WorldMap from './world/WorldMap.vue'
import {background,CITY,economical} from './assets'

const page=shallowRef<Component>(WorldMap)
const options=shallowRef<Record<string,unknown>>({})
const busy=ref(false),failed=ref(false)
const loadCity=()=>import('./City.vue')
const loadRoom=()=>import('./Room.vue')
function warm(){
  if(!economical)void Promise.all([loadCity(),background(CITY)]).catch(()=>{})
}
function back(){
  if(busy.value)return
  failed.value=false
  options.value={}
  page.value=WorldMap
}
async function enter(index=CITY){
  if(busy.value)return
  busy.value=true
  failed.value=false
  try{
    const [component,image]=await Promise.all([index===CITY?loadCity():loadRoom(),background(index)])
    options.value=index===CITY?{image}:{image,index}
    page.value=component.default
  }catch{failed.value=true}
  finally{busy.value=false}
}
</script>
<template>
  <component :is="page" v-bind="options" @loaded="warm" @enter="enter" @back="back" @exit="enter()" />
  <div v-if="busy||failed" role="status" class="loading" @click="failed=false">
    {{busy?'Chargement…':'Chargement impossible. Réessaie.'}}
  </div>
</template>
<style scoped>
.loading{position:fixed;inset:0;display:grid;place-items:center;background:#082621aa;color:white;font:bold 18px system-ui;z-index:10}
</style>
