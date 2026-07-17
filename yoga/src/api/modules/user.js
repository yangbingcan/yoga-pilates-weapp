/** @file 用户相关接口 */
import { USE_MOCK } from '@/constants/config'
import { smartCall } from '@/utils/http'
import * as mockUser from '@/api/mock/user'

export const getUserInfo = () => {
  if (USE_MOCK) return mockUser.getUserInfo()
  return smartCall('user-center', { action: 'info' })
}

export const getUserStatistics = () => {
  if (USE_MOCK) return mockUser.getUserStatistics()
  return smartCall('user-center', { action: 'statistics' })
}

export const login = (code) => {
  if (USE_MOCK) return mockUser.login(code)
  return smartCall('user-center', { action: 'login', code })
}

export const getProfile = () => {
  if (USE_MOCK) return mockUser.getProfile()
  return smartCall('user-center', { action: 'profile' })
}

export const saveProfile = (data) => {
  if (USE_MOCK) return mockUser.saveProfile(data)
  return smartCall('user-center', { action: 'saveProfile', ...data })
}
