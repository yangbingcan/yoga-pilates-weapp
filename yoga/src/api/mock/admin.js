/** @file B端管理后台 mock 数据 */
import { mockRequest } from './base'

/**
 * 获取管理后台仪表盘数据
 */
export const getDashboardData = () => {
  return mockRequest({
    overview: {
      today_bookings: 28,
      today_checkins: 22,
      today_revenue: 4860,
      active_members: 156,
    },
    weekly_revenue: [
      { day: '周一', value: 3200 },
      { day: '周二', value: 4100 },
      { day: '周三', value: 2800 },
      { day: '周四', value: 5200 },
      { day: '周五', value: 6800 },
      { day: '周六', value: 8200 },
      { day: '周日', value: 5600 },
    ],
    course_popularity: [
      { name: '晨间唤醒流瑜伽', count: 45, percentage: 28 },
      { name: '普拉提核心训练', count: 38, percentage: 24 },
      { name: '热瑜伽燃脂课', count: 32, percentage: 20 },
      { name: '空中瑜伽体验', count: 25, percentage: 16 },
      { name: '阴瑜伽放松课', count: 20, percentage: 12 },
    ],
    member_trend: {
      new_this_month: 23,
      active_this_month: 156,
      total_members: 320,
      renewal_rate: 68,
    },
  })
}

/**
 * 获取排课列表
 */
export const getScheduleList = (date = '') => {
  return mockRequest([
    {
      schedule_id: 1,
      class_name: '晨间唤醒流瑜伽',
      coach_name: '林小雅',
      classroom_name: '1号瑜伽厅',
      begin_time: '09:00',
      end_time: '10:00',
      course_type: 1,
      course_type_text: '团课',
      seats_num: 20,
      booked_num: 8,
      status: 1,
      status_text: '待开课',
    },
    {
      schedule_id: 2,
      class_name: '普拉提核心训练',
      coach_name: '陈雨晴',
      classroom_name: '普拉提器械区',
      begin_time: '10:30',
      end_time: '11:45',
      course_type: 1,
      course_type_text: '团课',
      seats_num: 8,
      booked_num: 6,
      status: 1,
      status_text: '待开课',
    },
    {
      schedule_id: 3,
      class_name: '空中瑜伽体验',
      coach_name: '王思琪',
      classroom_name: '空中瑜伽厅',
      begin_time: '12:00',
      end_time: '13:00',
      course_type: 1,
      course_type_text: '团课',
      seats_num: 12,
      booked_num: 12,
      status: 1,
      status_text: '待开课',
    },
    {
      schedule_id: 4,
      class_name: '1V1 私教定制课',
      coach_name: '林小雅',
      classroom_name: '私教区A',
      begin_time: '14:00',
      end_time: '15:00',
      course_type: 3,
      course_type_text: '私教课',
      seats_num: 1,
      booked_num: 1,
      status: 1,
      status_text: '待开课',
    },
    {
      schedule_id: 5,
      class_name: '热瑜伽燃脂课',
      coach_name: '张悦',
      classroom_name: '热瑜伽厅',
      begin_time: '18:30',
      end_time: '19:45',
      course_type: 1,
      course_type_text: '团课',
      seats_num: 15,
      booked_num: 9,
      status: 1,
      status_text: '待开课',
    },
  ])
}

/**
 * 获取预约管理列表
 */
export const getBookingManageList = (status = 0) => {
  const allBookings = [
    {
      book_id: 5001,
      member_name: '张三',
      member_phone: '138****8888',
      class_name: '晨间唤醒流瑜伽',
      coach_name: '林小雅',
      date: '2026-07-17',
      begin_time: '09:00',
      end_time: '10:00',
      status: 1,
      status_text: '待上课',
      book_time: '2026-07-15 20:30',
    },
    {
      book_id: 5002,
      member_name: '李四',
      member_phone: '139****9999',
      class_name: '普拉提核心训练',
      coach_name: '陈雨晴',
      date: '2026-07-17',
      begin_time: '10:30',
      end_time: '11:45',
      status: 1,
      status_text: '待上课',
      book_time: '2026-07-16 09:15',
    },
    {
      book_id: 5003,
      member_name: '王五',
      member_phone: '137****7777',
      class_name: '空中瑜伽体验',
      coach_name: '王思琪',
      date: '2026-07-16',
      begin_time: '12:00',
      end_time: '13:00',
      status: 2,
      status_text: '已签到',
      book_time: '2026-07-14 15:00',
    },
    {
      book_id: 5004,
      member_name: '赵六',
      member_phone: '136****6666',
      class_name: '热瑜伽燃脂课',
      coach_name: '张悦',
      date: '2026-07-16',
      begin_time: '18:30',
      end_time: '19:45',
      status: 3,
      status_text: '缺勤',
      book_time: '2026-07-15 10:00',
    },
    {
      book_id: 5005,
      member_name: '孙七',
      member_phone: '135****5555',
      class_name: '1V1 私教定制课',
      coach_name: '林小雅',
      date: '2026-07-15',
      begin_time: '14:00',
      end_time: '15:00',
      status: 4,
      status_text: '已取消',
      book_time: '2026-07-13 16:20',
    },
  ]
  if (status === 0) return mockRequest(allBookings)
  return mockRequest(allBookings.filter(b => b.status === status))
}

/**
 * 获取会员管理列表
 */
export const getMemberList = (keyword = '') => {
  return mockRequest([
    {
      member_id: 1,
      name: '张三',
      phone: '138****8888',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
      level: '高级会员',
      card_name: '团课10次卡',
      remaining: 7,
      total_classes: 48,
      last_visit: '2026-07-16',
      status: 1,
      status_text: '活跃',
    },
    {
      member_id: 2,
      name: '李四',
      phone: '139****9999',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop',
      level: '普通会员',
      card_name: '私教1V1定制套餐',
      remaining: 12,
      total_classes: 15,
      last_visit: '2026-07-14',
      status: 1,
      status_text: '活跃',
    },
    {
      member_id: 3,
      name: '王五',
      phone: '137****7777',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop',
      level: '体验会员',
      card_name: '普拉提器械体验卡',
      remaining: 0,
      total_classes: 1,
      last_visit: '2026-07-10',
      status: 2,
      status_text: '沉睡',
    },
    {
      member_id: 4,
      name: '赵六',
      phone: '136****6666',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658ab05488d?w=200&h=200&fit=crop',
      level: '高级会员',
      card_name: '团课10次卡',
      remaining: 0,
      total_classes: 10,
      last_visit: '2026-06-28',
      status: 3,
      status_text: '流失风险',
    },
  ])
}

/**
 * 获取收银管理列表
 */
export const getFinanceList = (type = 0) => {
  const allOrders = [
    {
      order_id: 'ORD20260717001',
      member_name: '张三',
      type: 1,
      type_text: '会员卡购买',
      item_name: '团课10次卡',
      amount: 599,
      pay_method: '微信支付',
      pay_time: '2026-07-17 10:30',
      status: 1,
      status_text: '已完成',
    },
    {
      order_id: 'ORD20260716002',
      member_name: '李四',
      type: 2,
      type_text: '私教课单次',
      item_name: '1V1 私教定制课',
      amount: 299,
      pay_method: '微信支付',
      pay_time: '2026-07-16 14:00',
      status: 1,
      status_text: '已完成',
    },
    {
      order_id: 'ORD20260716003',
      member_name: '王五',
      type: 3,
      type_text: '体验课单次',
      item_name: '空中瑜伽体验',
      amount: 39,
      pay_method: '微信支付',
      pay_time: '2026-07-16 12:00',
      status: 1,
      status_text: '已完成',
    },
    {
      order_id: 'ORD20260715004',
      member_name: '赵六',
      type: 1,
      type_text: '会员卡购买',
      item_name: '私教1V1定制套餐',
      amount: 3999,
      pay_method: '微信支付',
      pay_time: '2026-07-15 16:30',
      status: 1,
      status_text: '已完成',
    },
    {
      order_id: 'ORD20260715005',
      member_name: '孙七',
      type: 4,
      type_text: '储值充值',
      item_name: '账户充值500',
      amount: 500,
      pay_method: '微信支付',
      pay_time: '2026-07-15 11:00',
      status: 2,
      status_text: '已退款',
    },
  ]
  if (type === 0) return mockRequest(allOrders)
  return mockRequest(allOrders.filter(o => o.type === type))
}

/**
 * 获取收银统计
 */
export const getFinanceStatistics = () => {
  return mockRequest({
    today_revenue: 4860,
    week_revenue: 35900,
    month_revenue: 128500,
    today_orders: 12,
    avg_order_value: 405,
  })
}

/**
 * 获取卡券管理列表
 */
export const getCardManageList = () => {
  return mockRequest([
    {
      card_id: 1,
      name: '团课10次卡',
      type: 1,
      type_text: '团课卡',
      current_price: 599,
      original_price: 890,
      number: 10,
      end_time: 90,
      sold_count: 86,
      active_count: 32,
      status: 1,
      status_text: '上架中',
    },
    {
      card_id: 2,
      name: '普拉提器械体验卡',
      type: 4,
      type_text: '体验卡',
      current_price: 199,
      original_price: 299,
      number: 1,
      end_time: 15,
      sold_count: 45,
      active_count: 8,
      status: 1,
      status_text: '上架中',
    },
    {
      card_id: 3,
      name: '私教1V1定制套餐',
      type: 2,
      type_text: '私教卡',
      current_price: 3999,
      original_price: 5990,
      number: 15,
      end_time: 180,
      sold_count: 23,
      active_count: 12,
      status: 1,
      status_text: '上架中',
    },
    {
      card_id: 4,
      name: '月卡无限畅享',
      type: 1,
      type_text: '团课卡',
      current_price: 899,
      original_price: 1200,
      number: 999,
      end_time: 30,
      sold_count: 15,
      active_count: 10,
      status: 2,
      status_text: '已下架',
    },
  ])
}
