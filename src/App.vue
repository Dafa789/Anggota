<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <nav style ="display: flex; gap: 12px; margin-bottom: 20px;">
    <RouterLink to="/login">login</RouterLink>
    <RouterLink to="/anggota">anggota</RouterLink>
    <RouterLink to="/anggota/1">detail anggota</RouterLink>
    </nav>

    <main>
        <RouterView />
    </main>
      
</template>