<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const detik = ref(0)
let pengatur: number

onMounted(() => {
  console.log('komponen sudah tampil')
  pengatur = window.setInterval(() => {
    detik.value++
  }, 1000)
})

onUnmounted(() => {
  console.log('komponen dilepas')
  clearInterval(pengatur)
})
</script>

<template>
  <p>Sudah {{ detik }} detik</p>
</template>