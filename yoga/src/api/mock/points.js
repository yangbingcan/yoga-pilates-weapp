/** @file 积分打卡 mock 数据 */
import { mockRequest } from './base'

/**
 * 获取积分概览
 */
export const getPointsOverview = () => {
  return mockRequest({
    total_points: 320,
    level: 3,
    level_name: '瑜伽达人',
    next_level_points: 500,
    next_level_name: '瑜伽大师',
    this_month_points: 85,
    consecutive_checkin: 5,
    total_checkin: 42,
  })
}

/**
 * 获取积分记录列表
 * @param {number} type - 1=全部 2=获取 3=消耗
 */
export const getPointsList = (type = 1) => {
  const allRecords = [
    { id: 1, title: '完成课程打卡', points: +10, type: 2, type_text: '获取', date: '2026-07-16 10:05', desc: '晨间唤醒流瑜伽' },
    { id: 2, title: '完成课程打卡', points: +10, type: 2, type_text: '获取', date: '2026-07-14 11:50', desc: '普拉提核心训练' },
    { id: 3, title: '连续打卡5天奖励', points: +50, type: 2, type_text: '获取', date: '2026-07-12 09:00', desc: '连续打卡5天额外奖励' },
    { id: 4, title: '兑换体验课券', points: -100, type: 3, type_text: '消耗', date: '2026-07-10 15:30', desc: '空中瑜伽体验课' },
    { id: 5, title: '完成课程打卡', points: +10, type: 2, type_text: '获取', date: '2026-07-10 13:05', desc: '空中瑜伽体验' },
    { id: 6, title: '新会员注册奖励', points: +100, type: 2, type_text: '获取', date: '2026-05-01 10:00', desc: '欢迎加入静瑜伽' },
  ]
  if (type === 1) return mockRequest(allRecords)
  return mockRequest(allRecords.filter(r => r.type === type))
}

/**
 * 获取打卡日历数据
 * @param {number} year - 年份
 * @param {number} month - 月份
 */
export const getCheckinCalendar = (year, month) => {
  // 模拟当月打卡数据
  const days = [1, 2, 3, 5, 6, 7, 8, 10, 12, 13, 14, 15, 16]
  return mockRequest({
    year,
    month,
    checkin_days: days,
    total_days: days.length,
  })
}
