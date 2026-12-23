import { createRouter, createWebHistory } from 'vue-router'
import { useUtilizadoresStore } from '../stores/utilizadores'
import HomeView from '../views/HomeView.vue'
import LoginView from '../views/LoginView.vue'
import RegistoView from '../views/RegistoView.vue'
import JogoView from '../views/JogoView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/login/:destino?',
      name: 'login',
      component: LoginView
    },
    {
      path: '/registo/:destino?',
      name: 'registo',
      component: RegistoView
    },
    {
      path: '/jogo',
      name: 'jogo',
      component: JogoView,
      beforeEnter() {
        const utilizadoresStore = useUtilizadoresStore()
        if (!utilizadoresStore.sessaoIniciada) {
          return { name: 'login', params: { destino: 'jogo' } }
        }
      }
    }
  ]
})

export default router
