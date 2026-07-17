/** @file 应用入口 - 初始化 Vue3 应用、Pinia 状态管理、拦截器 */
import App from './App'
import store from './store'
import { requestInterceptor, routeInterceptor } from './interceptors'

import { createSSRApp } from 'vue'

export function createApp() {
  const app = createSSRApp(App)
  app.use(store)
  app.use(requestInterceptor)
  app.use(routeInterceptor)
  return {
    app
  }
}
