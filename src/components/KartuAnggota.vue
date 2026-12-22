<script setup lang="ts">
defineProps<{
nama : string
nilai : number
aktif : boolean
}>()

const emit = defineEmits(['ubah'])
</script>

<template>
    <p>{{ nama }} - {{ nilai }}</p>
    <span v-if="aktif">Aktif</span>
    <span v-else>Tidak Aktif</span>
    <button @click="emit('ubah')">ubah</button>
</template>