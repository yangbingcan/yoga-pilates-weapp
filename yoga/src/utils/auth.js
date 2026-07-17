/** @file 认证工具 - token管理、登录状态检查 */
import { STORAGE_KEYS } from './storage'

export const getToken = () => {
  return uni.getStorageSync(STORAGE_KEYS.TOKEN) || ''
}

export const setToken = (token) => {
  uni.setStorageSync(STORAGE_KEYS.TOKEN, token)
}

export const removeToken = () => {
  uni.removeStorageSync(STORAGE_KEYS.TOKEN)
}

export const isLoggedIn = () => {
  return !!getToken()
}

/**
 * 检查登录状态，未登录则跳转登录页
 * @returns {boolean} 是否已登录
 */
export const checkLogin = () => {
  if (isLoggedIn()) return true
  uni.navigateTo({ url: '/pages/user/login' })
  return false
}
