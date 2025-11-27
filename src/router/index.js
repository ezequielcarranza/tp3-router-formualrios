import { createRouter, createWebHistory } from 'vue-router'
import FormularioView from '../views/FormularioView.vue'
import UsuariosView from '../views/UsuariosView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/formulario'
    },
    {
      path: '/formulario',
      name: 'formulario',
      component: FormularioView
    },
    {
      path: '/usuarios',
      name: 'usuarios',
      component: UsuariosView
    }
  ]
})

export default router

