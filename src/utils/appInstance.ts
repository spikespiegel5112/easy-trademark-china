import { createApp } from 'vue/dist/vue.esm-bundler'
import App from '@/App.vue'
import router from '@/router'
import utils from '@/utils/utils'
import service from '@/utils/service'

const app = createApp(App)

import { store, key } from '@/store'

import dayjs from 'dayjs'
import relativeTime from 'dayjs/plugin/relativeTime'
// import weekday from 'dayjs/plugin/weekday'
import 'dayjs/locale/zh-cn'
dayjs.locale('zh-cn')
dayjs.extend(relativeTime)
// dayjs.extend(weekday)

app.config.globalProperties.$dayjs = dayjs
app.config.globalProperties.$router = router
app.config.globalProperties.$http = service

app.use(store, key).use(utils)

export default app
