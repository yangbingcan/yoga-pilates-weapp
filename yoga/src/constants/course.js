/** @file 课程相关常量 - 课程类型、难度等级、状态枚举 */

// 课程类型
export const COURSE_TYPE = {
  GROUP: 1,      // 团课
  PRIVATE: 2,    // 私教课
  EXPERIENCE: 3, // 体验课
}

export const COURSE_TYPE_TEXT = {
  [COURSE_TYPE.GROUP]: '团课',
  [COURSE_TYPE.PRIVATE]: '私教课',
  [COURSE_TYPE.EXPERIENCE]: '体验课',
}

export const COURSE_TYPE_LIST = [
  { type: COURSE_TYPE.GROUP, name: '团课' },
  { type: COURSE_TYPE.PRIVATE, name: '私教课' },
  { type: COURSE_TYPE.EXPERIENCE, name: '体验课' },
]

// 难度等级
export const CLASS_LEVEL = {
  BEGINNER: 1, // 入门
  INTERMEDIATE: 2, // 进阶
  ADVANCED: 3, // 高级
  CUSTOM: 0,   // 定制（私教）
}

export const CLASS_LEVEL_TEXT = {
  [CLASS_LEVEL.BEGINNER]: '入门',
  [CLASS_LEVEL.INTERMEDIATE]: '进阶',
  [CLASS_LEVEL.ADVANCED]: '高级',
  [CLASS_LEVEL.CUSTOM]: '定制',
}

// 会员卡类型
export const CARD_TYPE = {
  GROUP: 1,     // 团课卡
  PRIVATE: 2,   // 私教卡
  STORED: 3,    // 储值卡
  EXPERIENCE: 4, // 体验卡
}

export const CARD_TYPE_TEXT = {
  [CARD_TYPE.GROUP]: '团课卡',
  [CARD_TYPE.PRIVATE]: '私教卡',
  [CARD_TYPE.STORED]: '储值卡',
  [CARD_TYPE.EXPERIENCE]: '体验卡',
}
