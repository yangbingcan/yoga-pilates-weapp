/** @file 会员相关接口 */
import { USE_MOCK } from '@/constants/config'
import { smartCall } from '@/utils/http'
import * as mockCard from '@/api/mock/card'

export const getCardList = () => {
  if (USE_MOCK) return mockCard.getHomeCardList()
  return smartCall('member', { action: 'cardList' })
}

export const getCardTypes = () => {
  if (USE_MOCK) return mockCard.getCardTypes()
  return smartCall('member', { action: 'cardTypes' })
}
