/** @file 认证逻辑组合式函数 */
import { ref } from 'vue'
import { useUserStore } from '@/store/user'

export function useAuth() {
  const userStore = useUserStore()
  const loading = ref(false)

  const login = async (loginCode) => {
    loading.value = true
    try {
      // Mock 登录
      const mockUserInfo = {
        nickname: '瑜伽爱好者',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
        phone: '138****8888',
        token: 'mock_token_' + Date.now(),
        openid: 'mock_openid_' + Date.now(),
      }
      userStore.setUserInfo(mockUserInfo)
      return mockUserInfo
    } finally {
      loading.value = false
    }
  }

  const logout = () => {
    userStore.clearUserInfo()
  }

  const isLoggedIn = () => userStore.isLogined

  return { loading, login, logout, isLoggedIn }
}
