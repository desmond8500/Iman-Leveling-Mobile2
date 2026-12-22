<script setup lang="ts">
import {ref,computed,onMounted,nextTick} from 'vue'
import {books,type Book} from './books'
const emit=defineEmits<{(e:'close'):void}>()
const modal=ref<HTMLDialogElement>()
const scroll=ref<HTMLElement>()
const book=ref<Book>()
const page=ref(0),large=ref(false),saved=ref(true)
const positions=ref<Record<string,number>>({})
const current=computed(()=>book.value?.pages[page.value])
const key='iman:reading:v1'
onMounted(()=>{
  try{
    const data=JSON.parse(localStorage.getItem(key)||'{}')
    for(const b of books){
      const n=data?.[b.id]
      if(Number.isInteger(n)&&n>=0&&n<b.pages.length)positions.value[b.id]=n
    }
  }catch{saved.value=false}
  modal.value?.showModal()
})
function turn(n:number){
  const b=book.value
  if(!b||n<0||n>=b.pages.length)return
  page.value=n
  positions.value[b.id]=n
  try{localStorage.setItem(key,JSON.stringify(positions.value))}catch{saved.value=false}
  nextTick(()=>{scroll.value?.focus();scroll.value?.scrollTo(0,0)})
}
function read(b:Book){book.value=b;turn(positions.value[b.id]??0)}
function back(){
  if(book.value){book.value=undefined;nextTick(()=>modal.value?.querySelector("button")?.focus())}
  else emit('close')
}
</script>
<template>
  <dialog ref="modal" aria-label="Bibliothèque" @cancel.prevent="back"
    @keydown.stop @keydown.left.prevent="turn(page-1)" @keydown.right.prevent="turn(page+1)">
    <div class="reader">
      <header>
        <button v-if="book" @click="back">‹ Rayons</button>
        <strong>{{book?.topic||'Bibliothèque'}}</strong>
        <button v-if="book" aria-label="Agrandir le texte" :aria-pressed="large" @click="large=!large">{{large?'A−':'A+'}}</button>
        <button @click="emit('close')">Fermer</button>
      </header>
      <div v-if="!book" class="shelf">
        <h2>Choisis ta lecture</h2>
        <button v-for="b in books" :key="b.id" :style="{'--spine':b.color}" @click="read(b)">
          <small>{{b.topic}}</small>
          <b>{{b.title}}</b>
          <span>{{positions[b.id]===undefined?b.pages.length+' pages':'Reprendre · p. '+(positions[b.id]+1)}}</span>
        </button>
      </div>
      <article v-else-if="current" ref="scroll" :class="{large}" tabindex="0" aria-live="polite">
        <small>{{book.title}}</small>
        <h2>{{current.title}}</h2>
        <div lang="ar" dir="rtl">{{current.ar}}</div>
        <p v-if="current.reading" class="reading">{{current.reading}}</p>
        <p v-if="current.meaning"><b>{{book.id==='arabe'?'Traduction':'Sens approché'}}</b> · {{current.meaning}}</p>
        <p dir="auto">{{current.body}}</p>
        <small v-if="current.source">{{current.source}}</small>
      </article>
      <footer v-if="book">
        <button :disabled="!page" @click="turn(page-1)">‹ Précédente</button>
        <b>{{page+1}} / {{book.pages.length}}</b>
        <button v-if="page+1<book.pages.length" @click="turn(page+1)">Suivante ›</button>
        <button v-else @click="back">Rayons</button>
      </footer>
      <small v-if="!saved">Sauvegarde indisponible</small>
    </div>
  </dialog>
</template>
<style scoped>
dialog{width:min(740px,96vw);max-width:96vw;max-height:94dvh;padding:0;border:none;border-radius:16px;background:#fff9e9;color:#173931;font:16px system-ui}
dialog::backdrop{background:#031c21cc}
.reader{height:min(690px,94dvh);display:flex;flex-direction:column}
header,footer{display:flex;align-items:center;gap:6px;padding:5px 10px;background:#123c39;color:#fff6dd}
header strong{flex:1;text-align:center}footer{justify-content:space-between}
button{min-height:44px;border-radius:10px;padding:6px 10px;font-size:14px}
button:disabled{opacity:.5}
article,.shelf{flex:1;overflow:auto;overscroll-behavior:contain;padding:clamp(14px,3vw,28px)}
.shelf button{width:100%;margin-bottom:10px;text-align:left;display:grid;gap:4px;background:#fffef7;border:1px solid #dfdac8;border-left:12px solid var(--spine);padding:13px;font:16px system-ui;color:#15372f}
.shelf span,small{font-size:14px;color:#52645b}
.shelf small{color:var(--spine);font-weight:bold}
.shelf button:hover{background:#ffedb9}
h2{font: bold 1.45em Georgia,serif;margin:6px 0 16px}
article{line-height:1.6;font-size:18px}
.large{font-size:22px}
[lang=ar]{font:1.75em/2 serif;white-space:pre-line;text-align:center;color:#075844;background:#ebf1df;padding:8px;border-radius:12px}
.reading{text-align:center;font-style:italic;color:#78451b}
@media(max-width:400px){button{padding:4px 6px;font-size:13px}header,footer{padding:4px}}
</style>
