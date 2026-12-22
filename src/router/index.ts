import { createRouter, createWebHistory } from 'vue-router'
import Login from '../views/LoginView.vue'
import Anggota from '../views/AnggotaView.vue'
import Detail from '../views/DetailView.vue'


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/login',
      name: 'login',
      component: Login,
    },
    {
      path: '/anggota',
      name: 'anggota',
      component: Anggota,
    },
    {
      path: '/anggota/:id',
      name: 'detail-anggota',
      component: Detail,
    },
  ]
})

export default router
