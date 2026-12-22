<script setup lang="ts">
import {computed,ref} from 'vue'
import {all,collected,saveObjects,type Item} from './objects'
const props=defineProps<{item:Item}>()
const emit=defineEmits<{(e:'close'):void;(e:'use',o:Item):void}>()
const keys=ref(collected())
const saved=ref(true)
const done=computed(()=>keys.value.has(props.item.key))
const hint=computed(()=>{
  if(props.item.key==='flowers'&&!keys.value.has('water'))return 'Remplis d’abord ta gourde à la fontaine.'
  if(props.item.key==='book'&&!keys.value.has('bench'))return 'Cherche sous le banc à gauche de l’escalier du jardin.'
  return ''
})
function use(){
  keys.value.add(props.item.key)
  saved.value=saveObjects(keys.value)
  emit('use',props.item)
}
</script>
<template>
  <article role="dialog" :aria-label="item.name">
    <div><strong>{{item.name}}</strong><span>✦ {{keys.size}} / {{all.length}}</span></div>
    <p aria-live="polite">{{done?item.result:item.text}}</p>
    <p v-if="hint">{{hint}}</p>
    <p v-if="!saved">Sauvegarde indisponible.</p>
    <div><button v-if="!hint&&(!done||item.key==='hoop')" @click="use">{{done?'Rejouer':item.verb}}</button>
    <button class="close" @click="emit('close')">Fermer</button></div>
  </article>
</template>
<style scoped>
article{position:fixed;bottom:calc(8px + env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);width:min(420px,88vw);max-height:75dvh;overflow:auto;background:#103832;color:white;padding:14px;border:2px solid #ffdb83;border-radius:16px;z-index:8;box-shadow:0 5px 22px #0006}
div{display:flex;align-items:center;justify-content:space-between;gap:6px;color:#ffdb83}
button{border-radius:9px;padding:6px 12px;min-height:44px;font-size:14px}
.close{background:#22554e;color:white;margin-left:auto}
p{margin:8px 0}
</style>
