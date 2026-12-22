<script lang="ts" setup>
import type {Member} from '../types/member'

const anggota: Member = {
    id: 1,
    name: 'dafa',
    email: 'muhammad@example.com',
    age: 18
}
</script>

<template>
    <div>
        <h1> Halaman Anggota</h1>
        <p>{{ anggota.name }}</p>
        <p>{{ anggota.email }}</p>
        <p>{{ anggota.age }}</p>
        <RouterLink :to="`/anggota/${anggota.id}`">Detail anggota {{ anggota.id }} </RouterLink>
    </div>
</template>