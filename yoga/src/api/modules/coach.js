/** @file 教练相关接口 */
import { USE_MOCK } from '@/constants/config'
import { smartCall } from '@/utils/http'
import * as mockCoach from '@/api/mock/coach'

export const getCoachList = () => {
  if (USE_MOCK) return mockCoach.getCoachList()
  return smartCall('coach', { action: 'list' })
}

export const getCoachDetail = (id) => {
  if (USE_MOCK) return mockCoach.getCoachDetail(id)
  return smartCall('coach', { action: 'detail', id })
}
