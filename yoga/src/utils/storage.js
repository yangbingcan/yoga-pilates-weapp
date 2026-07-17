/** @file 本地存储工具 - 统一管理 Storage Key 和存取方法 */

export const STORAGE_KEYS = {
  TOKEN: 'yoga_token',
  USER_INFO: 'yoga_user_info',
  CURRENT_STORE: 'yoga_current_store',
  SEARCH_HISTORY: 'yoga_search_history',
}

export const getStorage = (key, defaultValue = null) => {
  try {
    const data = uni.getStorageSync(key)
    return data || defaultValue
  } catch (e) {
    console.error('读取存储失败:', key, e)
    return defaultValue
  }
}

export const setStorage = (key, value) => {
  try {
    uni.setStorageSync(key, value)
  } catch (e) {
    console.error('写入存储失败:', key, e)
  }
}

export const removeStorage = (key) => {
  try {
    uni.removeStorageSync(key)
  } catch (e) {
    console.error('删除存储失败:', key, e)
  }
}

export const clearStorage = () => {
  Object.values(STORAGE_KEYS).forEach((key) => {
    removeStorage(key)
  })
}
