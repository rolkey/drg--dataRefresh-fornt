import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import DocDetail from '../views/DocDetail.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home
    },
    {
      path: '/doc/:id',
      name: 'doc-detail',
      component: DocDetail
    }
  ]
})

export default router
