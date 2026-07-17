/** @file 门店相关接口 */
import { USE_MOCK } from '@/constants/config'
import { smartCall } from '@/utils/http'
import * as mockStore from '@/api/mock/store'

export const getStoreList = () => {
  if (USE_MOCK) return mockStore.getStoreList()
  return smartCall('store', { action: 'list' })
}

export const getStoreInfo = (id) => {
  if (USE_MOCK) return mockStore.getStoreInfo(id)
  return smartCall('store', { action: 'info', id })
}
