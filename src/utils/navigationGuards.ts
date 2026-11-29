import router from '@/router'
import { store } from '@/store'

router.beforeEach(async (to: any, from: any) => {
  if (
    !!store.state.user.userInfo &&
    Object.keys(store.state.user.userInfo).length > 0 &&
    to.path !== from.path
  ) {
    return
  } else {
    return
  }
})

router.afterEach((to: any, from: any) => {})

router.onError((error: any) => {
  console.log('router.onError', error)
})
