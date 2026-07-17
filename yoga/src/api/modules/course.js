/** @file 课程相关接口 - 统一 mock/真实接口切换 */
import { USE_MOCK } from '@/constants/config'
import { smartCall } from '@/utils/http'
import * as mockBooking from '@/api/mock/booking'

export const getCourseList = (params) => {
  if (USE_MOCK) return mockBooking.getBookingCourseList(params.tab, params.date)
  return smartCall('course', { action: 'list', ...params })
}

export const getCourseDetail = (id) => {
  if (USE_MOCK) return mockBooking.getBookingCourseDetail(id)
  return smartCall('course', { action: 'detail', id })
}
