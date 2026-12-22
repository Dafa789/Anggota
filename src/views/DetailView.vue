<script lang="ts" setup>
import {useRoute} from 'vue-router'

const route = useRoute()
</script>


<template>
    <div>
        <h1>Detail Anggota {{ route.params.id }}</h1>
    </div> 
</template>