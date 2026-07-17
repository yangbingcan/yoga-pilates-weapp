/** @file 首页全局 mock 数据 */
import { mockRequest } from './base'

/**
 * 获取 Banner 轮播列表
 */
export const getBanners = () => {
  return mockRequest([
    { id: 1, image: 'https://images.unsplash.com/photo-1545389336-cf09069a447c?w=800&h=400&fit=crop', title: '春季焕新 · 新课上线', link: '' },
    { id: 2, image: 'https://images.unsplash.com/photo-1518611012786-d405d0a93ed9?w=800&h=400&fit=crop', title: '普拉提器械课开放预约', link: '' },
    { id: 3, image: 'https://images.unsplash.com/photo-1599901860904-0d1ad1c0c9ac?w=800&h=400&fit=crop', title: '21天瑜伽蜕变挑战赛', link: '/pages/activity/detail?id=1' },
  ])
}

/**
 * 获取首页快捷入口
 */
export const getQuickActions = () => {
  return mockRequest([
    { id: 1, name: '团课预约', icon: '📋', link: '/pages/booking/index' },
    { id: 2, name: '私教课', icon: '🧘', link: '/pages/booking/index?tab=2' },
    { id: 3, name: '体验课', icon: '🎁', link: '/pages/booking/index?tab=3' },
    { id: 4, name: '会员卡', icon: '💳', link: '/pages/card/list' },
  ])
}

/**
 * 获取公告列表
 */
export const getNotices = () => {
  return mockRequest([
    { id: 1, title: '春季焕新 · 新课上线，首次体验仅需 39 元', date: '2026-03-01' },
    { id: 2, title: '普拉提器械课已开放预约，名额有限', date: '2026-02-28' },
  ])
}

/**
 * 获取今日课程（首页用）
 */
export const getTodayCourses = () => {
  return mockRequest([
    { course_schedule_id: 1001, begin_time: '09:00', end_time: '10:00', class_name: '晨间唤醒流瑜伽', coach_name: '林小雅', coach_avatar: 'https://images.unsplash.com/photo-1593810451137-5dc6c2ad23b1?w=200&h=200&fit=crop', classroom_name: '1号瑜伽厅', surplus: 8, duration: 60, course_type_text: '团课' },
    { course_schedule_id: 1002, begin_time: '10:30', end_time: '11:45', class_name: '普拉提核心训练', coach_name: '陈雨晴', coach_avatar: 'https://images.unsplash.com/photo-1611672580857-62d9b288f9c1?w=200&h=200&fit=crop', classroom_name: '普拉提器械区', surplus: 2, duration: 75, course_type_text: '团课' },
    { course_schedule_id: 1006, begin_time: '18:30', end_time: '19:45', class_name: '热瑜伽燃脂课', coach_name: '张悦', coach_avatar: 'https://images.unsplash.com/photo-1574683752596-f9e992d5b9db?w=200&h=200&fit=crop', classroom_name: '热瑜伽厅', surplus: 6, duration: 75, course_type_text: '团课' },
  ])
}
