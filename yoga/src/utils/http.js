/** @file HTTP 请求封装 - uniCloud 云函数调用层，支持 mock 模式切换 */

import { ERROR_CODES, getErrorMessage } from '@/constants/errorCodes'

// ============ Mock 模式控制 ============

/**
 * 是否使用 Mock 数据
 * - true: 使用 api/mock/ 下的模拟数据（开发阶段）
 * - false: 调用 uniCloud 云函数（联调/生产）
 * 通过 setMockMode() 动态切换
 */
let useMock = false

/**
 * 设置 Mock 模式
 * @param {boolean} mode - true=启用 mock，false=调用云函数
 */
export function setMockMode(mode) {
  useMock = mode
}

/**
 * 获取当前 Mock 模式状态
 * @returns {boolean}
 */
export function isMockMode() {
  return useMock
}

// ============ 核心：云函数调用 ============

/**
 * 调用 uniCloud 云函数（统一封装）
 * @param {string} name - 云函数名称，如 'booking'、'user-center'
 * @param {Object} [payload] - 调用参数
 * @param {string} payload.action - 操作类型，如 'getCourseList'、'create'
 * @param {Object} [payload.params] - 业务参数
 * @param {Object} [options] - 额外选项
 * @param {boolean} [options.hideErrorToast=false] - 是否隐藏错误 toast
 * @returns {Promise<any>} 成功时返回 data 字段，失败时抛出带 code 的 Error
 */
export async function call(name, payload = {}, options = {}) {
  const { hideErrorToast = false } = options

  try {
    const res = await uniCloud.callFunction({
      name,
      data: {
        action: payload.action,
        params: payload.params || {},
      },
    })

    // 兼容云函数返回格式：{ code, message, data }
    const result = res.result || {}
    const { code, message, data } = result

    // 业务成功
    if (code === ERROR_CODES.SUCCESS) {
      return data
    }

    // 业务失败 — toast 提示 + 抛出错误
    if (!hideErrorToast) {
      uni.showToast({
        icon: 'none',
        title: message || getErrorMessage(code),
      })
    }

    const error = new Error(message || getErrorMessage(code))
    error.code = code
    error.functionName = name
    throw error
  } catch (err) {
    // 已处理的业务错误，直接抛出
    if (err.code !== undefined && err.code !== ERROR_CODES.NETWORK_ERROR) {
      throw err
    }

    // 网络错误或云函数异常
    if (!hideErrorToast) {
      uni.showToast({
        icon: 'none',
        title: getErrorMessage(ERROR_CODES.NETWORK_ERROR),
      })
    }

    const error = new Error(getErrorMessage(ERROR_CODES.NETWORK_ERROR))
    error.code = ERROR_CODES.NETWORK_ERROR
    error.functionName = name
    error.originalError = err
    throw error
  }
}

// ============ 智能调用（自动切换 mock / 云函数） ============

/**
 * 智能调用：根据 useMock 标志自动选择 mock 或云函数
 * @param {string} name - 云函数名称
 * @param {Object} payload - 调用参数 { action, params }
 * @param {Object} [options] - 额外选项
 * @param {Function} [options.mockFn] - mock 函数（useMock=true 时调用）
 * @param {Array} [options.mockArgs] - mock 函数参数数组
 * @param {boolean} [options.hideErrorToast] - 是否隐藏错误提示
 * @returns {Promise<any>}
 */
export async function smartCall(name, payload = {}, options = {}) {
  const { mockFn, mockArgs = [], ...callOptions } = options

  // Mock 模式：直接调用 mock 函数
  if (useMock && typeof mockFn === 'function') {
    return mockFn(...mockArgs)
  }

  // 云函数模式
  return call(name, payload, callOptions)
}

// ============ 兼容旧版 HTTP 请求（逐步废弃） ============

/**
 * 传统 HTTP 请求（兼容旧代码，新代码请使用 call / smartCall）
 * @deprecated 请使用 call() 或 smartCall() 替代
 * @param {Object} options - uni.request 参数
 * @returns {Promise<any>}
 */
export const http = (options) => {
  return new Promise((resolve, reject) => {
    uni.request({
      ...options,
      dataType: 'json',
      success(res) {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve(res.data)
        } else if (res.statusCode === 401) {
          reject(res)
        } else {
          !options.hideErrorToast &&
            uni.showToast({
              icon: 'none',
              title: (res.data && res.data.msg) || '请求错误',
            })
          reject(res)
        }
      },
      fail(err) {
        uni.showToast({
          icon: 'none',
          title: '网络错误，换个网络试试',
        })
        reject(err)
      },
    })
  })
}

/**
 * @deprecated 使用 call() 替代
 */
export const httpGet = (url, query) => {
  return http({ url, query, method: 'GET' })
}

/**
 * @deprecated 使用 call() 替代
 */
export const httpPost = (url, data, query) => {
  return http({ url, query, data, method: 'POST' })
}

// 兼容旧版调用方式：http.get / http.post
http.get = httpGet
http.post = httpPost
// 新版调用方式：http.call / http.smartCall
http.call = call
http.smartCall = smartCall
http.setMockMode = setMockMode
http.isMockMode = isMockMode
http.ERROR_CODES = ERROR_CODES
