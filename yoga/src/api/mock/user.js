/** @file 用户相关 mock 数据 */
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
    unread_messages: 2,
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

/**
 * 获取用户资料（编辑页用）
 */
export const getProfile = () => {
  return mockRequest({
    user_id: '1',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
    nickname: '瑜伽爱好者',
    phone: '13888888888',
    sex: 2,
    birthday: '1995-06-15',
    height: 165,
    weight: 55,
  })
}

/**
 * 保存用户资料
 */
export const saveProfile = (data) => {
  return mockRequest({ success: true })
}

/**
 * 微信登录 mock
 */
export const login = (code) => {
  return mockRequest({
    token: 'mock_token_' + Date.now(),
    openid: 'mock_openid_' + Date.now(),
    nickname: '瑜伽爱好者',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
    phone: '138****8888',
    is_new_user: false,
  })
}

/**
 * 获取未读消息数
 */
export const getUnreadCount = () => {
  return mockRequest({ count: 2 })
}

/**
 * 获取我的已购会员卡
 */
export const getMyCards = () => {
  return mockRequest([
    {
      card_id: 101,
      name: '团课10次卡',
      type: 1,
      type_text: '团课卡',
      number: 10,
      remaining: 7,
      total_used: 3,
      end_time: 90,
      buy_date: '2026-05-20',
      expire_date: '2026-08-18',
      status: 1,
      status_text: '使用中',
    },
    {
      card_id: 102,
      name: '普拉提器械体验卡',
      type: 4,
      type_text: '体验卡',
      number: 1,
      remaining: 0,
      total_used: 1,
      end_time: 15,
      buy_date: '2026-06-25',
      expire_date: '2026-07-10',
      status: 3,
      status_text: '已用完',
    },
    {
      card_id: 103,
      name: '私教1V1定制套餐',
      type: 2,
      type_text: '私教卡',
      number: 15,
      remaining: 12,
      total_used: 3,
      end_time: 180,
      buy_date: '2026-06-01',
      expire_date: '2026-11-28',
      status: 1,
      status_text: '使用中',
    },
  ])
}

/**
 * 获取会员卡消费记录
 */
export const getCardConsumeRecords = (cardId) => {
  return mockRequest([
    { id: 1, type: 2, type_text: '扣次', value: -1, desc: '预约晨间唤醒流瑜伽', date: '2026-07-16 09:00', remaining: 7 },
    { id: 2, type: 2, type_text: '扣次', value: -1, desc: '预约普拉提核心训练', date: '2026-07-14 10:30', remaining: 8 },
    { id: 3, type: 2, type_text: '扣次', value: -1, desc: '预约1V1私教定制课', date: '2026-07-12 14:00', remaining: 9 },
    { id: 4, type: 1, type_text: '购卡', value: 10, desc: '购买团课10次卡', date: '2026-05-20 15:00', remaining: 10 },
  ])
}
