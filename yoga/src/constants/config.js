/** @file 全局配置常量 */

// 门店信息（当前单店）
export const STORE_CONFIG = {
  name: '静瑜伽',
  phone: '028-88888888',
  address: '成都市武侯区天府大道北段1700号环球中心E区',
}

// 预约规则
export const BOOKING_RULES = {
  CANCEL_BEFORE_HOURS: 2,     // 开课前N小时不可取消
  CHECKIN_BEFORE_MINUTES: 10, // 建议提前N分钟到店
  LATE_MINUTES: 5,            // 开课后N分钟未签到视为缺勤
  EXPERIENCE_LIMIT: 1,        // 体验课限约次数
}

// 积分规则
export const POINTS_RULES = {
  CHECKIN_REWARD: 10,         // 完成课程打卡奖励
  CONSECUTIVE_5_DAYS: 50,     // 连续5天打卡奖励
  CONSECUTIVE_7_DAYS: 100,    // 连续7天打卡奖励
  REGISTER_REWARD: 100,       // 新会员注册奖励
}

// 积分等级
export const POINTS_LEVELS = [
  { level: 1, name: '瑜伽新手', min_points: 0 },
  { level: 2, name: '瑜伽爱好者', min_points: 100 },
  { level: 3, name: '瑜伽达人', min_points: 300 },
  { level: 4, name: '瑜伽大师', min_points: 500 },
  { level: 5, name: '瑜伽宗师', min_points: 1000 },
]

// 分页配置
export const PAGE_CONFIG = {
  DEFAULT_PAGE_SIZE: 20,
  MAX_PAGE_SIZE: 100,
}

// Mock 开关
export const USE_MOCK = true
