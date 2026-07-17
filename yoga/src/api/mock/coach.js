/** @file 教练 mock 数据 */
import { mockRequest, findById } from './base'

const coachList = [
  {
    id: 201,
    name: '林小雅',
    avatar: 'https://images.unsplash.com/photo-1593810451137-5dc6c2ad23b1?w=200&h=200&fit=crop',
    position: '高级瑜伽导师',
    specialty: ['流瑜伽', '阴瑜伽', '产后修复'],
    intro: '10年瑜伽教学经验，印度YAI认证导师，擅长流瑜伽与阴瑜伽教学。',
    aptitude: '印度YAI 200小时认证\n阴瑜伽认证导师\n产后修复专业认证',
    rating: 4.9,
    rating_count: 128,
    class_list: [
      { card_id: 1, name: '1V1 私教定制课', single_price: 299, duration: 60 },
      { card_id: 2, name: '流瑜伽小班课', single_price: 129, duration: 75 },
    ],
    reviews: [
      { id: 1, user_name: '张**', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop', rating: 5, content: '林老师非常专业，课程节奏把控得很好，每次上完课都觉得身心放松。', date: '2026-07-10' },
      { id: 2, user_name: '李**', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop', rating: 5, content: '温柔而有力量的教学风格，特别喜欢阴瑜伽课程，强烈推荐！', date: '2026-07-05' },
      { id: 3, user_name: '王**', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop', rating: 4, content: '课程内容很丰富，期待更多进阶课程。', date: '2026-06-28' },
    ],
  },
  {
    id: 202,
    name: '陈雨晴',
    avatar: 'https://images.unsplash.com/photo-1611672580857-62d9b288f9c1?w=200&h=200&fit=crop',
    position: '普拉提认证教练',
    specialty: ['器械普拉提', '垫上普拉提', '体态矫正'],
    intro: 'Polestar普拉提认证教练，专注于普拉提塑形与体态矫正教学。',
    aptitude: 'Polestar普拉提全认证\n体态矫正专业认证\n运动康复学硕士',
    rating: 4.8,
    rating_count: 96,
    class_list: [
      { card_id: 3, name: '普拉提器械私教', single_price: 329, duration: 60 },
      { card_id: 4, name: '普拉提核心训练', single_price: 129, duration: 75 },
    ],
    reviews: [
      { id: 4, user_name: '赵**', avatar: 'https://images.unsplash.com/photo-1472099645785-5658ab05488d?w=100&h=100&fit=crop', rating: 5, content: '陈教练的普拉提课太赞了，核心力量明显提升！', date: '2026-07-12' },
      { id: 5, user_name: '孙**', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop', rating: 5, content: '体态矫正效果很好，圆肩驼背改善了很多。', date: '2026-07-01' },
    ],
  },
  {
    id: 203,
    name: '王思琪',
    avatar: 'https://images.unsplash.com/photo-1518310383802-640c2de83737?w=200&h=200&fit=crop',
    position: '空中瑜伽导师',
    specialty: ['空中瑜伽', '理疗瑜伽', '冥想'],
    intro: '空中瑜伽一级认证，将正念冥想融入瑜伽练习，帮助学员身心合一。',
    aptitude: '空中瑜伽一级认证\n理疗瑜伽认证\n正念冥想指导师',
    rating: 4.9,
    rating_count: 82,
    class_list: [
      { card_id: 5, name: '空中瑜伽体验', single_price: 149, duration: 60 },
      { card_id: 6, name: '冥想放松课', single_price: 99, duration: 45 },
    ],
    reviews: [
      { id: 6, user_name: '周**', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop', rating: 5, content: '空中瑜伽太好玩了！王老师很有耐心，第一次也不害怕。', date: '2026-07-08' },
    ],
  },
  {
    id: 204,
    name: '张悦',
    avatar: 'https://images.unsplash.com/photo-1574683752596-f9e992d5b9db?w=200&h=200&fit=crop',
    position: '热瑜伽认证教练',
    specialty: ['热瑜伽', '力量瑜伽', '燃脂塑形'],
    intro: 'Bikram热瑜伽认证，CrossFit Level 1教练，擅长高强度燃脂训练。',
    aptitude: 'Bikram热瑜伽认证\nCrossFit Level 1\n运动营养学认证',
    rating: 4.7,
    rating_count: 74,
    class_list: [
      { card_id: 7, name: '热瑜伽燃脂课', single_price: 139, duration: 75 },
      { card_id: 8, name: '力量瑜伽进阶', single_price: 159, duration: 75 },
    ],
    reviews: [
      { id: 7, user_name: '吴**', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop', rating: 5, content: '热瑜伽太爽了，出了一身汗感觉排毒了！张教练很专业。', date: '2026-07-11' },
      { id: 8, user_name: '郑**', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop', rating: 4, content: '强度有点大但效果很好，坚持下来感觉体能提升明显。', date: '2026-06-30' },
    ],
  },
]

/**
 * 获取首页明星教练
 */
export const getHomeCoachList = () => {
  return mockRequest(coachList)
}

/**
 * 获取教练列表
 */
export const getCoachList = () => {
  return mockRequest(coachList)
}

/**
 * 获取教练详情（按id查找）
 */
export const getCoachDetail = (id) => {
  const coach = findById(coachList, id)
  return mockRequest({ ...coach })
}
