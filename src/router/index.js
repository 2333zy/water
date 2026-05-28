import { createRouter, createWebHistory } from 'vue-router'
const Overview = () => import('../views/Overview.vue')
const Detail = () => import('../views/Detail.vue')
const Stats = () => import('../views/Stats.vue')
const About = () => import('../views/About.vue')

const routes = [
  { path: '/', component: Overview },
  { path: '/detail/:id', component: Detail, props: true },
  { path: '/stats', component: Stats },
  { path: '/about', component: About }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
