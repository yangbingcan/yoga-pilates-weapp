/** @file 活动 mock 数据 */
import { mockRequest, findById } from './base'

const activityList = [
  {
    id: 1,
    name: '21天瑜伽蜕变挑战赛',
    thumb: 'https://images.unsplash.com/photo-1599901860904-0d1ad1c0c9ac?w=600&h=300&fit=crop',
    sign_count: 36,
    beg_date: '2026-03-01',
    end_date: '2026-03-21',
    cutoff_date: '2026-02-28',
    description: '<p>21天连续打卡，完成蜕变之旅！</p><p>坚持每天练习瑜伽21天，养成运动好习惯。</p><p>完成挑战即可获得：3次团课 + 专属瑜伽垫</p>',
  },
  {
    id: 2,
    name: '春季普拉提工作坊',
    thumb: 'https://images.unsplash.com/photo-1518611012786-d405d0a93ed9?w=600&h=300&fit=crop',
    sign_count: 12,
    beg_date: '2026-03-15',
    end_date: '2026-03-16',
    cutoff_date: '2026-03-14',
    description: '<p>两日沉浸式普拉提工作坊，由资深导师带你深入探索身体核心力量。</p><p>包含：器械普拉提 + 垫上普拉提 + 体态评估</p><p>名额有限，仅限15人。</p>',
  },
  {
    id: 3,
    name: '好友拼课享半价',
    thumb: 'https://images.unsplash.com/photo-1545389336-cf09069a447c?w=600&h=300&fit=crop',
    sign_count: 58,
    beg_date: '2026-07-01',
    end_date: '2026-07-31',
    cutoff_date: '2026-07-31',
    description: '<p>邀好友一起拼课，两人同行享半价优惠！</p><p>活动期间，邀请好友首次预约体验课，两人均享5折优惠。</p><p>每位会员最多可邀请3位好友。</p>',
  },
]

/**
 * 获取活动列表
 */
export const getActivityList = () => {
  return mockRequest(activityList)
}

/**
 * 获取活动详情（按id查找）
 */
export const getActivityDetail = (id) => {
  const activity = findById(activityList, id)
  return mockRequest({ ...activity })
}
