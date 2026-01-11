import Vue from 'vue'
import VueRouter from 'vue-router'
import IndexView from '../views/IndexView.vue'
import ListView from '../views/ListView.vue'
import VipView from '../views/VipView.vue'
import MyView from '../views/MyView.vue'

Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    name: 'index',
    component: IndexView
  },
 {
    path: '/list',
    name: 'list',
    component: ListView
  },
   {
    path: '/vip',
    name: 'vip',
    component: VipView
  },
   {
    path: '/my',
    name: 'my',
    component: MyView
  },
]

const router = new VueRouter({
  mode: 'hash',
  base: process.env.BASE_URL,
  routes
})

export default router
