import {ref} from 'vue'

export function useHitung() {
    const hitung = ref(0)

    function tambah() {
        hitung.value++
    }

    function kurang() {
        hitung.value--
    }

    return {
        hitung,
        tambah,
        kurang
    } 
}