import Vue from 'vue'
import VueRouter from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import AboutView from '../views/AboutView.vue'
import pagina1Vue from '@/views/pagina1Vue.vue'

Vue.use(VueRouter)

const routes = [
  {
    path: '/', // 👉 Ruta principal (URL base)
    name: 'home', // 👉 Nombre identificador de la ruta
    component: HomeView // 👉 Componente que se mostrará al visitar '/'
  },
  {
    path: '/about',
    name: 'about',
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    //component: () => import(/* webpackChunkName: "about" */ '../views/AboutView.vue')
    component: AboutView
  },

  {
    path: '/pagina1',
    name: 'pagina1',
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    //component: () => import(/* webpackChunkName: "about" */ '../views/pagina1Vue.vue')
    component: pagina1Vue
  }
]

const router = new VueRouter({
  mode: 'history',
  base: process.env.BASE_URL,
  routes
})

export default router
