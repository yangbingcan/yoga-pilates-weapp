/** @file 课程预约 mock 数据 */
import { mockRequest, findById } from './base'

/**
 * 团课列表数据
 */
const groupCourses = [
  { course_schedule_id: 1001, begin_time: '09:00', end_time: '10:00', class_name: '晨间唤醒流瑜伽', coach_name: '林小雅', coach_id: 201, coach_avatar: 'https://images.unsplash.com/photo-1593810451137-5dc6c2ad23b1?w=200&h=200&fit=crop', classroom_name: '1号瑜伽厅', class_level: 1, class_level_text: '入门', seats_num: 20, empty_seats_num: 8, surplus: 8, booked: false, disabled: false, duration: 60, course_type: 1, course_type_text: '团课' },
  { course_schedule_id: 1002, begin_time: '10:30', end_time: '11:45', class_name: '普拉提核心训练', coach_name: '陈雨晴', coach_id: 202, coach_avatar: 'https://images.unsplash.com/photo-1611672580857-62d9b288f9c1?w=200&h=200&fit=crop', classroom_name: '普拉提器械区', class_level: 2, class_level_text: '进阶', seats_num: 8, empty_seats_num: 2, surplus: 2, booked: false, disabled: false, duration: 75, course_type: 1, course_type_text: '团课' },
  { course_schedule_id: 1003, begin_time: '12:00', end_time: '13:00', class_name: '空中瑜伽体验', coach_name: '王思琪', coach_id: 203, coach_avatar: 'https://images.unsplash.com/photo-1518310383802-640c2de83737?w=200&h=200&fit=crop', classroom_name: '空中瑜伽厅', class_level: 2, class_level_text: '进阶', seats_num: 12, empty_seats_num: 5, surplus: 5, booked: true, disabled: false, duration: 60, course_type: 1, course_type_text: '团课' },
  { course_schedule_id: 1004, begin_time: '14:00', end_time: '15:00', class_name: '阴瑜伽放松课', coach_name: '林小雅', coach_id: 201, coach_avatar: 'https://images.unsplash.com/photo-1593810451137-5dc6c2ad23b1?w=200&h=200&fit=crop', classroom_name: '2号瑜伽厅', class_level: 1, class_level_text: '入门', seats_num: 20, empty_seats_num: 15, surplus: 15, booked: false, disabled: false, duration: 60, course_type: 1, course_type_text: '团课' },
  { course_schedule_id: 1005, begin_time: '16:00', end_time: '17:00', class_name: '器械普拉提塑形', coach_name: '陈雨晴', coach_id: 202, coach_avatar: 'https://images.unsplash.com/photo-1611672580857-62d9b288f9c1?w=200&h=200&fit=crop', classroom_name: '普拉提器械区', class_level: 3, class_level_text: '高级', seats_num: 6, empty_seats_num: 0, surplus: 0, booked: false, disabled: true, duration: 60, course_type: 1, course_type_text: '团课' },
  { course_schedule_id: 1006, begin_time: '18:30', end_time: '19:45', class_name: '热瑜伽燃脂课', coach_name: '张悦', coach_id: 204, coach_avatar: 'https://images.unsplash.com/photo-1574683752596-f9e992d5b9db?w=200&h=200&fit=crop', classroom_name: '热瑜伽厅', class_level: 2, class_level_text: '进阶', seats_num: 15, empty_seats_num: 6, surplus: 6, booked: false, disabled: false, duration: 75, course_type: 1, course_type_text: '团课' },
  { course_schedule_id: 1007, begin_time: '20:00', end_time: '21:00', class_name: '睡前修复瑜伽', coach_name: '王思琪', coach_id: 203, coach_avatar: 'https://images.unsplash.com/photo-1518310383802-640c2de83737?w=200&h=200&fit=crop', classroom_name: '1号瑜伽厅', class_level: 1, class_level_text: '入门', seats_num: 20, empty_seats_num: 12, surplus: 12, booked: false, disabled: false, duration: 60, course_type: 1, course_type_text: '团课' },
]

/**
 * 私教课列表数据
 */
const privateCourses = [
  { course_schedule_id: 2001, begin_time: '09:00', end_time: '10:00', class_name: '1V1 私教定制课', coach_name: '林小雅', coach_id: 201, coach_avatar: 'https://images.unsplash.com/photo-1593810451137-5dc6c2ad23b1?w=200&h=200&fit=crop', classroom_name: '私教区A', class_level: 0, class_level_text: '定制', seats_num: 1, empty_seats_num: 1, surplus: 1, booked: false, disabled: false, duration: 60, course_type: 2, course_type_text: '私教课' },
  { course_schedule_id: 2002, begin_time: '11:00', end_time: '12:00', class_name: '普拉提器械私教', coach_name: '陈雨晴', coach_id: 202, coach_avatar: 'https://images.unsplash.com/photo-1611672580857-62d9b288f9c1?w=200&h=200&fit=crop', classroom_name: '普拉提器械区', class_level: 0, class_level_text: '定制', seats_num: 1, empty_seats_num: 1, surplus: 1, booked: false, disabled: false, duration: 60, course_type: 2, course_type_text: '私教课' },
  { course_schedule_id: 2003, begin_time: '14:00', end_time: '15:00', class_name: '体态评估与矫正', coach_name: '张悦', coach_id: 204, coach_avatar: 'https://images.unsplash.com/photo-1574683752596-f9e992d5b9db?w=200&h=200&fit=crop', classroom_name: '私教区B', class_level: 0, class_level_text: '定制', seats_num: 1, empty_seats_num: 0, surplus: 0, booked: false, disabled: true, duration: 60, course_type: 2, course_type_text: '私教课' },
  { course_schedule_id: 2004, begin_time: '16:00', end_time: '17:00', class_name: '产后修复私教', coach_name: '王思琪', coach_id: 203, coach_avatar: 'https://images.unsplash.com/photo-1518310383802-640c2de83737?w=200&h=200&fit=crop', classroom_name: '私教区A', class_level: 0, class_level_text: '定制', seats_num: 1, empty_seats_num: 1, surplus: 1, booked: false, disabled: false, duration: 60, course_type: 2, course_type_text: '私教课' },
]

/**
 * 体验课列表数据
 */
const experienceCourses = [
  { course_schedule_id: 3001, begin_time: '10:00', end_time: '11:00', class_name: '新人体验·哈他瑜伽', coach_name: '林小雅', coach_id: 201, coach_avatar: 'https://images.unsplash.com/photo-1593810451137-5dc6c2ad23b1?w=200&h=200&fit=crop', classroom_name: '1号瑜伽厅', class_level: 1, class_level_text: '入门', seats_num: 10, empty_seats_num: 6, surplus: 6, booked: false, disabled: false, duration: 60, course_type: 3, course_type_text: '体验课', is_new_user_only: true },
  { course_schedule_id: 3002, begin_time: '15:00', end_time: '16:00', class_name: '新人体验·普拉提入门', coach_name: '陈雨晴', coach_id: 202, coach_avatar: 'https://images.unsplash.com/photo-1611672580857-62d9b288f9c1?w=200&h=200&fit=crop', classroom_name: '普拉提器械区', class_level: 1, class_level_text: '入门', seats_num: 8, empty_seats_num: 3, surplus: 3, booked: false, disabled: false, duration: 60, course_type: 3, course_type_text: '体验课', is_new_user_only: true },
  { course_schedule_id: 3003, begin_time: '19:00', end_time: '20:00', class_name: '新人体验·空中瑜伽', coach_name: '王思琪', coach_id: 203, coach_avatar: 'https://images.unsplash.com/photo-1518310383802-640c2de83737?w=200&h=200&fit=crop', classroom_name: '空中瑜伽厅', class_level: 1, class_level_text: '入门', seats_num: 8, empty_seats_num: 8, surplus: 8, booked: false, disabled: false, duration: 60, course_type: 3, course_type_text: '体验课', is_new_user_only: true },
]

/**
 * 所有课程合并（用于详情查找）
 */
const allCourses = [...groupCourses, ...privateCourses, ...experienceCourses]

/**
 * 获取预约页课程列表
 * @param {number} classType 1=团课 2=私教课 3=体验课
 * @param {number} timestamp 日期时间戳
 */
export const getBookingCourseList = (classType = 1, timestamp = 0) => {
  if (classType === 2) return mockRequest(privateCourses)
  if (classType === 3) return mockRequest(experienceCourses)
  return mockRequest(groupCourses)
}

/**
 * 获取课程详情（按id查找）
 */
export const getBookingCourseDetail = (id) => {
  const course = findById(allCourses, id)
  const descriptions = {
    1001: '通过流瑜伽的动态序列，唤醒身体每一个细胞。课程结合呼吸法与体式流动，帮助你在清晨找到身心的平衡与活力。适合所有水平的练习者。',
    1002: '普拉提核心训练专注于深层肌肉激活，通过器械辅助精准发力。改善体态、强化核心，适合有一定基础的练习者。',
    1003: '空中瑜伽利用吊床支撑身体重量，在失重感中深入伸展。既有挑战性又充满乐趣，适合想要突破自我的练习者。',
    2001: '一对一私教定制课程，教练根据你的身体状况和目标量身设计练习方案。适合需要个性化指导的练习者。',
    3001: '专为瑜伽新手设计的体验课程，从基础呼吸法和体式入手，让你在轻松的氛围中感受瑜伽的魅力。',
  }
  return mockRequest({
    ...course,
    description: descriptions[course.course_schedule_id] || '专业教练带领你深入探索瑜伽与普拉提的奥秘，在安全舒适的环境中提升身心。',
    tips: '开课前2小时不能取消预约！体验课仅限新用户预约1次。',
    class_price: course.course_type === 3 ? '39.00' : '89.00',
    cards: course.course_type === 3 ? [] : [
      { card_id: 1, card_name: '团课10次卡', todeduct: 1 },
      { card_id: 2, card_name: '万能通卡', todeduct: 1 },
    ],
  })
}

/**
 * 预约课程
 */
export const bookCourse = (courseId, cardId) => {
  return mockRequest({ success: true, book_id: Date.now() })
}

/**
 * 取消预约
 */
export const cancelBooking = (bookId) => {
  return mockRequest({ success: true })
}

/**
 * 获取已约课程列表
 * @param {number} type 1=今日 2=明日 3=本周 4=历史
 */
export const getBookedList = (type = 1) => {
  const allBooked = [
    { book_id: 5001, course_schedule_id: 1003, class_name: '空中瑜伽体验', coach_name: '王思琪', coach_avatar: 'https://images.unsplash.com/photo-1518310383802-640c2de83737?w=200&h=200&fit=crop', date: '今天', begin_time: '12:00', end_time: '13:00', classroom_name: '空中瑜伽厅', status: 'upcoming', status_text: '待上课', duration: 60 },
    { book_id: 5002, course_schedule_id: 1006, class_name: '热瑜伽燃脂课', coach_name: '张悦', coach_avatar: 'https://images.unsplash.com/photo-1574683752596-f9e992d5b9db?w=200&h=200&fit=crop', date: '明天', begin_time: '18:30', end_time: '19:45', classroom_name: '热瑜伽厅', status: 'upcoming', status_text: '待上课', duration: 75 },
    { book_id: 5003, course_schedule_id: 1001, class_name: '晨间唤醒流瑜伽', coach_name: '林小雅', coach_avatar: 'https://images.unsplash.com/photo-1593810451137-5dc6c2ad23b1?w=200&h=200&fit=crop', date: '昨天', begin_time: '09:00', end_time: '10:00', classroom_name: '1号瑜伽厅', status: 'completed', status_text: '已上课', duration: 60 },
    { book_id: 5004, course_schedule_id: 2001, class_name: '1V1 私教定制课', coach_name: '林小雅', coach_avatar: 'https://images.unsplash.com/photo-1593810451137-5dc6c2ad23b1?w=200&h=200&fit=crop', date: '7月12日', begin_time: '14:00', end_time: '15:00', classroom_name: '私教区A', status: 'completed', status_text: '已上课', duration: 60 },
  ]
  if (type === 1) return mockRequest(allBooked.filter(c => c.date === '今天'))
  if (type === 2) return mockRequest(allBooked.filter(c => c.date === '明天'))
  if (type === 3) return mockRequest(allBooked.filter(c => c.status === 'upcoming'))
  return mockRequest(allBooked)
}
