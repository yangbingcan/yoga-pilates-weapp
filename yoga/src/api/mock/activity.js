import { mockRequest } from './base'

/**
 * 获取活动列表
 */
export const getActivityList = () => {
  return mockRequest([
    {
      id: 1,
      name: '21天瑜伽蜕变挑战赛',
      thumb: 'https://images.unsplash.com/photo-1599901860904-0d1ad1c0c9ac?w=600&h=300&fit=crop',
      sign_count: 36,
      beg_date: '2025-03-01',
      end_date: '2025-03-21',
      cutoff_date: '2025-02-28',
      description: '21天连续打卡，完成蜕变之旅！坚持就是胜利，赢取专属奖励。',
    },
    {
      id: 2,
      name: '春季普拉提工作坊',
      thumb: 'https://images.unsplash.com/photo-1518611012786-d405d0a93ed9?w=600&h=300&fit=crop',
      sign_count: 12,
      beg_date: '2025-03-15',
      end_date: '2025-03-16',
      cutoff_date: '2025-03-14',
      description: '两日沉浸式普拉提工作坊，由资深导师带你深入探索身体核心力量。',
    },
  ])
}

/**
 * 获取活动详情
 */
export const getActivityDetail = (id) => {
  return mockRequest({
    id: 1,
    name: '21天瑜伽蜕变挑战赛',
    thumb: 'https://images.unsplash.com/photo-1599901860904-0d1ad1c0c9ac?w=800&h=400&fit=crop',
    description: '<p>21天连续打卡，完成蜕变之旅！</p><p>坚持每天练习瑜伽21天，养成运动好习惯。</p><p>完成挑战即可获得：3次团课 + 专属瑜伽垫</p>',
    sign_count: 36,
    beg_date: '2025-03-01',
    end_date: '2025-03-21',
    cutoff_date: '2025-02-28',
  })
}
