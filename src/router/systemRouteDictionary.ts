const systemRouteDictionary = [
  {
    title: '首页',
    path: '/Dashboard',
    name: 'Dashboard',
    icon: '/src/assets/menu_dashboard.png',
    componentPath: '@/views/Dashboard/Dashboard.vue',
    component: () => import(/* webpackChunkName: "Dashboard" */ '@/views/Dashboard/Dashboard.vue'),
    meta: {
      title: '首页',
    },
  },
] as any[]

export default systemRouteDictionary
