/** @file 请求拦截器 - 统一添加 baseUrl、超时、token 等请求头 */
import { useUserStore } from '@/store'

// 请求基准地址（后续对接 uniCloud 后可移除）
const baseUrl = ''

// 请求拦截器配置
const httpInterceptor = {
  invoke(options) {
    // 非 http 开头需拼接地址
    if (!options.url.startsWith('http')) {
      options.url = baseUrl + options.url
    }
    // 请求超时
    options.timeout = 10000
    // 添加请求头
    options.header = {
      platform: 'mp-weixin',
      ...options.header,
    }
    // 添加 token
    const userStore = useUserStore()
    const { token } = userStore.userInfo
    if (token) {
      options.header.Authorization = `Bearer ${token}`
    }
  },
}

export const requestInterceptor = {
  install() {
    uni.addInterceptor('request', httpInterceptor)
    uni.addInterceptor('uploadFile', httpInterceptor)
  },
}
