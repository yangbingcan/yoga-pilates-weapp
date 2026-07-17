/** @file 错误码常量定义 - 按业务模块分段，与云函数返回的 code 字段对齐 */

/**
 * 系统级错误码
 * 范围：0（成功）| 1001-5999（按业务分段）
 */
export const ERROR_CODES = {
  /** 成功 */
  SUCCESS: 0,

  // ===== 用户/认证相关 1001-1999 =====
  /** 未授权（未登录或 token 无效） */
  UNAUTHORIZED: 1001,
  /** Token 已过期 */
  TOKEN_EXPIRED: 1002,
  /** 用户不存在 */
  USER_NOT_FOUND: 1003,
  /** 手机号未绑定 */
  PHONE_NOT_BOUND: 1004,
  /** 无权限执行此操作 */
  FORBIDDEN: 1005,

  // ===== 课程/预约相关 2001-2999 =====
  /** 课程不存在 */
  COURSE_NOT_FOUND: 2001,
  /** 课程已满 */
  COURSE_FULL: 2002,
  /** 预约冲突（已预约同一时段） */
  BOOKING_CONFLICT: 2003,
  /** 预约记录不存在 */
  BOOKING_NOT_FOUND: 2004,
  /** 课程已开始，无法取消 */
  COURSE_STARTED: 2005,
  /** 超过取消时间限制 */
  CANCEL_TIMEOUT: 2006,

  // ===== 会员卡/支付相关 3001-3999 =====
  /** 会员卡不存在 */
  CARD_NOT_FOUND: 3001,
  /** 会员卡已过期 */
  CARD_EXPIRED: 3002,
  /** 会员卡余额不足 */
  CARD_NO_BALANCE: 3003,
  /** 支付失败 */
  PAYMENT_FAILED: 3004,
  /** 退款失败 */
  REFUND_FAILED: 3005,

  // ===== 门店/教练相关 4001-4999 =====
  /** 门店不存在 */
  STORE_NOT_FOUND: 4001,
  /** 教练不存在 */
  COACH_NOT_FOUND: 4002,
  /** 教练时段冲突 */
  COACH_TIME_CONFLICT: 4003,

  // ===== 系统/未知错误 5001-5999 =====
  /** 系统内部错误 */
  SYSTEM_ERROR: 5001,
  /** 网络错误 */
  NETWORK_ERROR: 5002,
  /** 参数校验失败 */
  PARAM_INVALID: 5003,
  /** 未知错误 */
  UNKNOWN_ERROR: 5999,
}

/**
 * 根据错误码获取默认提示信息
 * @param {number} code - 错误码
 * @returns {string} 提示信息
 */
export function getErrorMessage(code) {
  const messages = {
    [ERROR_CODES.SUCCESS]: '成功',
    [ERROR_CODES.UNAUTHORIZED]: '请先登录',
    [ERROR_CODES.TOKEN_EXPIRED]: '登录已过期，请重新登录',
    [ERROR_CODES.USER_NOT_FOUND]: '用户不存在',
    [ERROR_CODES.PHONE_NOT_BOUND]: '请先绑定手机号',
    [ERROR_CODES.FORBIDDEN]: '无权限执行此操作',
    [ERROR_CODES.COURSE_NOT_FOUND]: '课程不存在',
    [ERROR_CODES.COURSE_FULL]: '课程已满，请选择其他课程',
    [ERROR_CODES.BOOKING_CONFLICT]: '该时段已有预约，请选择其他时间',
    [ERROR_CODES.BOOKING_NOT_FOUND]: '预约记录不存在',
    [ERROR_CODES.COURSE_STARTED]: '课程已开始，无法操作',
    [ERROR_CODES.CANCEL_TIMEOUT]: '已超过取消时间限制',
    [ERROR_CODES.CARD_NOT_FOUND]: '会员卡不存在',
    [ERROR_CODES.CARD_EXPIRED]: '会员卡已过期',
    [ERROR_CODES.CARD_NO_BALANCE]: '会员卡余额不足',
    [ERROR_CODES.PAYMENT_FAILED]: '支付失败，请重试',
    [ERROR_CODES.REFUND_FAILED]: '退款失败，请联系客服',
    [ERROR_CODES.STORE_NOT_FOUND]: '门店不存在',
    [ERROR_CODES.COACH_NOT_FOUND]: '教练不存在',
    [ERROR_CODES.COACH_TIME_CONFLICT]: '教练时段冲突',
    [ERROR_CODES.SYSTEM_ERROR]: '系统繁忙，请稍后重试',
    [ERROR_CODES.NETWORK_ERROR]: '网络错误，请检查网络',
    [ERROR_CODES.PARAM_INVALID]: '参数错误',
    [ERROR_CODES.UNKNOWN_ERROR]: '未知错误，请稍后重试',
  }
  return messages[code] || '操作失败'
}
