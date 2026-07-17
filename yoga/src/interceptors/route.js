/** @file 路由拦截器 - 登录态校验，未登录跳转登录页 */
import { useUserStore } from '@/store'

const loginRoute = '/pages/user/login'

// 需要登录的页面黑名单
const needLoginPages = [
  '/pages/user/profile',
  '/pages/booking/confirm',
]

const isLogined = () => {
  const userStore = useUserStore()
  return userStore.isLogined
}

const navigateToInterceptor = {
  invoke({ url }) {
    const path = url.split('?')[0]
    const isNeedLogin = needLoginPages.includes(path)
    if (!isNeedLogin) {
      return true
    }
    const hasLogin = isLogined()
    if (hasLogin) {
      return true
    }
    const redirectRoute = `${loginRoute}?redirect=${encodeURIComponent(url)}`
    uni.navigateTo({ url: redirectRoute })
    return false
  },
}

export const routeInterceptor = {
  install() {
    uni.addInterceptor('navigateTo', navigateToInterceptor)
    uni.addInterceptor('reLaunch', navigateToInterceptor)
    uni.addInterceptor('redirectTo', navigateToInterceptor)
  },
}
