<script setup lang="ts">
import { ref } from 'vue'
import WorldMap from './world/WorldMap.vue'
import City from './City.vue'
import Room from './Room.vue'
const inside = ref(false)
const room = ref(-1)
</script>
<template>
  <Room v-if="room>=0" :index="room" @exit="room=-1" />
  <City v-else-if="inside" @back="inside=false" @enter="room=$event" />
  <WorldMap v-else @enter="inside=true" />
</template>
