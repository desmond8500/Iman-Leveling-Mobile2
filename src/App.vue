<script setup lang="ts">
import { ref } from 'vue'
import WorldMap from './world/WorldMap.vue'
import City from './City.vue'
const inside = ref(false)
</script>
<template>
  <City v-if="inside" @back="inside=false" />
  <WorldMap v-else @enter="inside=true" />
</template>
