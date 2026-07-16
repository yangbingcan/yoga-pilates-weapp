import { mockRequest } from './base'

/**
 * 获取用户信息
 */
export const getUserInfo = () => {
  return mockRequest({
    user_id: '1',
    nickname: '瑜伽爱好者',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
    phone: '138****8888',
    point: 320,
    balance: '580.00',
    reservation_count: 48,
    ticket: 3,
  })
}

/**
 * 获取用户统计数据
 */
export const getUserStatistics = () => {
  return mockRequest({
    total_classes: 48,
    total_hours: 52,
    consecutive_days: 5,
    this_month_classes: 12,
  })
}
