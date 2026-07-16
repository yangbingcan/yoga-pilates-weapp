import { mockRequest } from './base'

/**
 * 获取首页明星教练
 */
export const getHomeCoachList = () => {
  return mockRequest([
    {
      id: 201,
      name: '林小雅',
      avatar: 'https://images.unsplash.com/photo-1593810451137-5dc6c2ad23b1?w=200&h=200&fit=crop',
      position: '高级瑜伽导师',
      specialty: ['流瑜伽', '阴瑜伽', '产后修复'],
      intro: '10年瑜伽教学经验，印度YAI认证导师，擅长流瑜伽与阴瑜伽教学。',
    },
    {
      id: 202,
      name: '陈雨晴',
      avatar: 'https://images.unsplash.com/photo-1611672580857-62d9b288f9c1?w=200&h=200&fit=crop',
      position: '普拉提认证教练',
      specialty: ['器械普拉提', '垫上普拉提', '体态矫正'],
      intro: 'Polestar普拉提认证教练，专注于普拉提塑形与体态矫正教学。',
    },
    {
      id: 203,
      name: '王思琪',
      avatar: 'https://images.unsplash.com/photo-1518310383802-640c2de83737?w=200&h=200&fit=crop',
      position: '空中瑜伽导师',
      specialty: ['空中瑜伽', '理疗瑜伽', '冥想'],
      intro: '空中瑜伽一级认证，将正念冥想融入瑜伽练习，帮助学员身心合一。',
    },
    {
      id: 204,
      name: '张悦',
      avatar: 'https://images.unsplash.com/photo-1574683752596-f9e992d5b9db?w=200&h=200&fit=crop',
      position: '热瑜伽认证教练',
      specialty: ['热瑜伽', '力量瑜伽', '燃脂塑形'],
      intro: 'Bikram热瑜伽认证，CrossFit Level 1教练，擅长高强度燃脂训练。',
    },
  ])
}

/**
 * 获取教练列表
 */
export const getCoachList = () => {
  return getHomeCoachList()
}

/**
 * 获取教练详情
 */
export const getCoachDetail = (id) => {
  return mockRequest({
    id: 201,
    name: '林小雅',
    avatar: 'https://images.unsplash.com/photo-1593810451137-5dc6c2ad23b1?w=400&h=400&fit=crop',
    position: '高级瑜伽导师',
    specialty: ['流瑜伽', '阴瑜伽', '产后修复', '冥想'],
    aptitude: '印度YAI 200小时认证\n阴瑜伽认证导师\n产后修复专业认证',
    intro: '林小雅老师拥有10年瑜伽教学经验，曾在印度瑞诗凯诗深造流瑜伽与冥想。擅长根据学员身体状况定制练习方案，注重呼吸与体式的协调配合。教学风格温柔而有力，深受学员喜爱。',
    class_list: [
      { card_id: 1, name: '1V1 私教定制课', single_price: 299, duration: 60 },
      { card_id: 2, name: '流瑜伽小班课', single_price: 129, duration: 75 },
    ],
  })
}
