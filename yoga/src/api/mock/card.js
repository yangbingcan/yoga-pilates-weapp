/** @file 会员卡 mock 数据 */
import { mockRequest, findById } from './base'

/**
 * 可购买的卡种列表
 */
const cardList = [
  { card_id: 1, name: '团课10次卡', type: 1, current_price: 599, original_price: 890, number: 10, end_time: 90, duration: 60, thumb: 'https://images.unsplash.com/photo-1545389336-cf09069a447c?w=400&h=200&fit=crop', description: '适用所有团课，90天有效' },
  { card_id: 2, name: '普拉提器械体验卡', type: 4, current_price: 199, original_price: 299, number: 1, end_time: 15, duration: 60, thumb: 'https://images.unsplash.com/photo-1518611012786-d405d0a93ed9?w=400&h=200&fit=crop', description: '首次体验仅限一次，15天有效' },
  { card_id: 3, name: '私教1V1定制套餐', type: 2, current_price: 3999, original_price: 5990, number: 15, end_time: 180, duration: 60, thumb: 'https://images.unsplash.com/photo-1599901860904-0d1ad1c0c9ac?w=400&h=200&fit=crop', description: '15节私教定制课，6个月有效' },
  { card_id: 4, name: '月卡无限畅享', type: 1, current_price: 899, original_price: 1200, number: 999, end_time: 30, duration: 60, thumb: 'https://images.unsplash.com/photo-1518611012786-d405d0a93ed9?w=400&h=200&fit=crop', description: '30天内团课不限次，畅享练习' },
  { card_id: 5, name: '储值卡500', type: 3, current_price: 500, original_price: 500, number: 1, end_time: 365, duration: 0, thumb: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=400&h=200&fit=crop', description: '储值500元，全场景通用，365天有效' },
  { card_id: 6, name: '私教5次卡', type: 2, current_price: 1399, original_price: 1995, number: 5, end_time: 90, duration: 60, thumb: 'https://images.unsplash.com/photo-1599901860904-0d1ad1c0c9ac?w=400&h=200&fit=crop', description: '5节私教课，90天有效' },
]

/**
 * 获取首页推荐卡课
 */
export const getHomeCardList = () => {
  return mockRequest(cardList.slice(0, 3))
}

/**
 * 获取全部卡种列表
 */
export const getCardList = () => {
  return mockRequest(cardList)
}

/**
 * 获取卡种详情（按id查找）
 */
export const getCardDetail = (id) => {
  const card = findById(cardList, id)
  return mockRequest({ ...card })
}

/**
 * 获取卡种分类
 */
export const getCardTypes = () => {
  return mockRequest([
    { title: '团课卡', type: 1 },
    { title: '私教卡', type: 2 },
    { title: '储值卡', type: 3 },
    { title: '体验卡', type: 4 },
  ])
}
