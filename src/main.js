import '@/assets/sass/reset.css'
import '@/assets/sass/neutralization.scss'
import '@/assets/sass/common.scss'
import '@/assets/sass/index.scss'
import '@/assets/sass/registration.scss'
import '@/assets/sass/menu.scss'
import '@/assets/sass/media_query.scss'
import '@/assets/font/iconfont.css'
import './style.css'

// import "normalize.css";

// import "@/style/antd.scss";
import app from '@/utils/appInstance.ts'
import '@/utils/permission.ts'
import '@/utils/navigationGuards.ts'

app.mount('#app')

export default app
