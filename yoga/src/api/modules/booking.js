/** @file 预约相关接口 - 对接 booking 云函数，支持 mock 模式切换 */

import { smartCall, call } from '@/utils/http'
// mock 数据（开发阶段使用，云函数就绪后可移除）
import * as mockBooking from '@/api/mock/booking'

/**
 * 获取可预约课程列表
 * @param {Object} params - 查询参数
 * @param {number} params.classType - 课程类型：1=团课 2=小班课 3=私教课
 * @param {number} params.timestamp - 日期时间戳
 * @returns {Promise<Array>} 课程列表
 */
export function getCourseList(params) {
  return smartCall(
    'booking',
    { action: 'getCourseList', params },
    {
      mockFn: mockBooking.getBookingCourseList,
      mockArgs: [params.classType, params.timestamp],
    }
  )
}

/**
 * 获取课程详情
 * @param {string} courseId - 课程排期 ID
 * @returns {Promise<Object>} 课程详情
 */
export function getCourseDetail(courseId) {
  return smartCall(
    'booking',
    { action: 'getCourseDetail', params: { courseId } },
    {
      mockFn: mockBooking.getBookingCourseDetail,
      mockArgs: [courseId],
    }
  )
}

/**
 * 创建预约
 * @param {string} courseId - 课程排期 ID
 * @param {string} cardId - 使用的会员卡 ID
 * @returns {Promise<Object>} 预约结果 { bookId }
 */
export function createBooking(courseId, cardId) {
  return smartCall(
    'booking',
    { action: 'create', params: { courseId, cardId } },
    {
      mockFn: mockBooking.bookCourse,
      mockArgs: [courseId, cardId],
    }
  )
}

/**
 * 取消预约
 * @param {string} bookId - 预约记录 ID
 * @returns {Promise<Object>} 取消结果
 */
export function cancelBooking(bookId) {
  return smartCall(
    'booking',
    { action: 'cancel', params: { bookId } },
    {
      mockFn: mockBooking.cancelBooking,
      mockArgs: [bookId],
    }
  )
}

/**
 * 获取已预约课程列表
 * @param {Object} params - 查询参数
 * @param {number} params.type - 时间范围：1=今日 2=明日 3=本周 4=历史
 * @returns {Promise<Array>} 已预约课程列表
 */
export function getBookedList(params) {
  return smartCall(
    'booking',
    { action: 'getBookedList', params },
    {
      mockFn: mockBooking.getBookedList,
      mockArgs: [params.type],
    }
  )
}
