import { createRouter, createWebHistory, createWebHashHistory, RouteRecordRaw } from 'vue-router'

import baseRouteDictionary from '@/router/baseRouteDictionary'
import systemRouteDictionary from '@/router/systemRouteDictionary'

const routes: Array<RouteRecordRaw> = [...baseRouteDictionary, ...systemRouteDictionary]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
})
export default router
