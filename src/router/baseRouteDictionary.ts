const baseRouteDictionary = [
  {
    title: '登录',
    path: '/Login',
    name: 'Login',
    component: () => import(/* webpackChunkName: "Login" */ '@/views/Login.vue'),
  },
  {
    path: '/',
    redirect: '/Home',
    name: 'Layout',
    icon: '/src/assets/menu_dashboard.png',
    componentPath: '@/views/Layout.vue',
    component: () => import(/* webpackChunkName: "Layout" */ '@/views/Layout.vue'),
    meta: {},
    children: [
      {
        title: 'Home',
        path: '/Home',
        name: 'Home',
        icon: '/src/assets/menu_dashboard.png',
        componentPath: '@/views/Portal/Home.vue',
        component: () => import(/* webpackChunkName: "Home" */ '@/views/Portal/Home.vue'),
        meta: {},
      },
      {
        title: 'Our Service',
        path: '/OurService',
        name: 'OurService',
        icon: '/src/assets/menu_dashboard.png',
        componentPath: '@/views/Portal/OurService.vue',
        component: () =>
          import(/* webpackChunkName: "OurService" */ '@/views/Portal/OurService.vue'),
        meta: {},
      },
      {
        title: 'Process',
        path: '/Process',
        name: 'Process',
        icon: '/src/assets/menu_dashboard.png',
        componentPath: '@/views/Portal/Process.vue',
        component: () => import(/* webpackChunkName: "Process" */ '@/views/Portal/Process.vue'),
        meta: {},
      },
      {
        title: 'Registration',
        path: '/Registration',
        redirect: '/ContactUs',
        name: 'Registration',
        icon: '/src/assets/menu_dashboard.png',
        componentPath: '@/views/RouterView.vue',
        component: () => import(/* webpackChunkName: "RouterView" */ '@/views/RouterView.vue'),
        meta: {},
        children: [
          {
            title: 'Contact Us',
            path: '/ContactUs',
            name: 'ContactUs',
            icon: '/src/assets/menu_dashboard.png',
            componentPath: '@/views/Registration/ContactUs.vue',
            component: () =>
              import(/* webpackChunkName: "ContactUs" */ '@/views/Registration/ContactUs.vue'),
            meta: {},
          },
          {
            title: 'Choose Package',
            path: '/ChoosePackage',
            name: 'ChoosePackage',
            icon: '/src/assets/menu_dashboard.png',
            componentPath: '@/views/Registration/ChoosePackage.vue',
            component: () =>
              import(/* webpackChunkName: "ContactUs" */ '@/views/Registration/ChoosePackage.vue'),
            meta: {},
          },
        ],
      },
    ],
  },
] as any[]

export default baseRouteDictionary
