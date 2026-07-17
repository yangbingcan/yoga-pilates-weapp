/** @file 状态枚举常量 - 预约状态、签到状态、卡券状态等 */

// 预约状态
export const BOOKING_STATUS = {
  PENDING: 1,    // 待上课
  CHECKED_IN: 2, // 已签到
  ABSENT: 3,     // 缺勤
  CANCELLED: 4,  // 已取消
  WAITLIST: 5,   // 候补中
}

export const BOOKING_STATUS_TEXT = {
  [BOOKING_STATUS.PENDING]: '待上课',
  [BOOKING_STATUS.CHECKED_IN]: '已签到',
  [BOOKING_STATUS.ABSENT]: '缺勤',
  [BOOKING_STATUS.CANCELLED]: '已取消',
  [BOOKING_STATUS.WAITLIST]: '候补中',
}

// 会员卡状态
export const CARD_STATUS = {
  ACTIVE: 1,     // 使用中
  EXPIRED: 2,    // 已过期
  USED_UP: 3,    // 已用完
  FROZEN: 4,     // 已冻结
}

export const CARD_STATUS_TEXT = {
  [CARD_STATUS.ACTIVE]: '使用中',
  [CARD_STATUS.EXPIRED]: '已过期',
  [CARD_STATUS.USED_UP]: '已用完',
  [CARD_STATUS.FROZEN]: '已冻结',
}

// 排课状态
export const SCHEDULE_STATUS = {
  PENDING: 1,    // 待开课
  ONGOING: 2,    // 进行中
  COMPLETED: 3,  // 已结束
  CANCELLED: 4,  // 已取消
}

export const SCHEDULE_STATUS_TEXT = {
  [SCHEDULE_STATUS.PENDING]: '待开课',
  [SCHEDULE_STATUS.ONGOING]: '进行中',
  [SCHEDULE_STATUS.COMPLETED]: '已结束',
  [SCHEDULE_STATUS.CANCELLED]: '已取消',
}

// 订单状态
export const ORDER_STATUS = {
  COMPLETED: 1,  // 已完成
  REFUNDED: 2,   // 已退款
  PENDING: 3,    // 待支付
}

export const ORDER_STATUS_TEXT = {
  [ORDER_STATUS.COMPLETED]: '已完成',
  [ORDER_STATUS.REFUNDED]: '已退款',
  [ORDER_STATUS.PENDING]: '待支付',
}

// 会员状态
export const MEMBER_STATUS = {
  ACTIVE: 1,    // 活跃
  DORMANT: 2,   // 沉睡
  CHURNED: 3,   // 流失风险
}

export const MEMBER_STATUS_TEXT = {
  [MEMBER_STATUS.ACTIVE]: '活跃',
  [MEMBER_STATUS.DORMANT]: '沉睡',
  [MEMBER_STATUS.CHURNED]: '流失风险',
}

// 消息类型
export const MESSAGE_TYPE = {
  ALL: 1,        // 全部
  COURSE: 2,     // 课程提醒
  ACTIVITY: 3,   // 活动通知
  SYSTEM: 4,     // 系统公告
}

export const MESSAGE_TYPE_TEXT = {
  [MESSAGE_TYPE.ALL]: '全部',
  [MESSAGE_TYPE.COURSE]: '课程提醒',
  [MESSAGE_TYPE.ACTIVITY]: '活动通知',
  [MESSAGE_TYPE.SYSTEM]: '系统公告',
}
