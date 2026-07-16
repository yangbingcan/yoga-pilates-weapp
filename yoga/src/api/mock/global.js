import { mockRequest } from './base'

/**
 * 获取 Banner 轮播列表
 */
export const getBanners = () => {
  return mockRequest([
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1545389336-cf09069a447c?w=800&h=400&fit=crop',
      link: '',
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1518611012786-d405d0a93ed9?w=800&h=400&fit=crop',
      link: '',
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1599901860904-0d1ad1c0c9ac?w=800&h=400&fit=crop',
      link: '',
    },
  ])
}

/**
 * 获取首页快捷入口
 */
export const getQuickActions = () => {
  return mockRequest([
    { id: 1, name: '团课预约', icon: '📋', link: '/pages/booking/index' },
    { id: 2, name: '私教课', icon: '🧘', link: '/pages/booking/index?tab=2' },
    { id: 3, name: '会员卡课', icon: '💳', link: '/pages/card/list' },
    { id: 4, name: '活动专区', icon: '🎁', link: '/pages/activity/list' },
  ])
}

/**
 * 获取公告列表
 */
export const getNotices = () => {
  return mockRequest([
    { id: 1, title: '春季焕新 · 新课上线，首次体验仅需 39 元', date: '2025-03-01' },
    { id: 2, title: '普拉提器械课已开放预约，名额有限', date: '2025-02-28' },
  ])
}
