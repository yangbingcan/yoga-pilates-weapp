import { mockRequest } from './base'

/**
 * 获取首页推荐卡课
 */
export const getHomeCardList = () => {
  return mockRequest([
    {
      card_id: 1,
      name: '团课10次卡',
      current_price: 599,
      original_price: 890,
      single_price: 0,
      number: 10,
      end_time: 90,
      duration: 60,
      thumb: 'https://images.unsplash.com/photo-1545389336-cf09069a447c?w=400&h=200&fit=crop',
      description: '适用所有团课，90天有效',
    },
    {
      card_id: 2,
      name: '普拉提器械体验卡',
      current_price: 199,
      original_price: 299,
      single_price: 0,
      number: 1,
      end_time: 15,
      duration: 60,
      thumb: 'https://images.unsplash.com/photo-1518611012786-d405d0a93ed9?w=400&h=200&fit=crop',
      description: '首次体验仅限一次，15天有效',
    },
    {
      card_id: 3,
      name: '私教1V1定制套餐',
      current_price: 3999,
      original_price: 5990,
      single_price: 0,
      number: 15,
      end_time: 180,
      duration: 60,
      thumb: 'https://images.unsplash.com/photo-1599901860904-0d1ad1c0c9ac?w=400&h=200&fit=crop',
      description: '15节私教定制课，6个月有效',
    },
  ])
}

/**
 * 获取卡种分类
 */
export const getCardTypes = () => {
  return mockRequest([
    { title: '团课卡', type: '1' },
    { title: '私教卡', type: '2' },
    { title: '储值卡', type: '3' },
    { title: '体验卡', type: '4' },
  ])
}
