import {defineStore} from "pinia";
import {ref, computed} from "vue";

export const useAnggotaStore = defineStore('anggota', () => {
    const daftar = ref([
        {
            id: 1,
            nama: 'dafa ',
            aktif: true
        },
        {
            id: 2,
            nama: 'dafa ',
            aktif: true
        },
        ])

        const jumlahAktif = computed(() => daftar.value.filter((a) => a.aktif).length)

        function ubahStatus(id: number) {
            const orang = daftar.value.find((a) => a.id === id)
            if (orang) {
                orang.aktif = !orang.aktif
            }
        }
        return { daftar, jumlahAktif, ubahStatus }
})