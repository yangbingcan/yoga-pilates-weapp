/** @file 用户状态管理 - 管理用户信息、登录状态，支持本地持久化 */
import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

const STORAGE_KEY = 'yoga_user_info'

const loadUserInfo = () => {
  try {
    const data = uni.getStorageSync(STORAGE_KEY)
    return data ? JSON.parse(data) : { nickname: '', avatar: '', phone: '', token: '', openid: '' }
  } catch (e) {
    return { nickname: '', avatar: '', phone: '', token: '', openid: '' }
  }
}

export const useUserStore = defineStore('user', () => {
  const userInfo = ref(loadUserInfo())

  // 自动持久化
  watch(userInfo, (val) => {
    try {
      uni.setStorageSync(STORAGE_KEY, JSON.stringify(val))
    } catch (e) {
      console.error('持久化用户信息失败', e)
    }
  }, { deep: true })

  const setUserInfo = (val) => {
    userInfo.value = val
  }

  const clearUserInfo = () => {
    userInfo.value = { nickname: '', avatar: '', phone: '', token: '', openid: '' }
    try {
      uni.removeStorageSync(STORAGE_KEY)
    } catch (e) {
      console.error('清除用户信息失败', e)
    }
  }

  const isLogined = computed(() => !!userInfo.value.token)

  return {
    userInfo,
    setUserInfo,
    clearUserInfo,
    isLogined,
  }
})
