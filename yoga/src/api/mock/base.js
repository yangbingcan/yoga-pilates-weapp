/** @file Mock 请求基础封装 */
export const mockRequest = (data, delay = 300) => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(data), delay)
  })
}

/**
 * 按id查找数据
 */
export const findById = (list, id) => {
  return list.find(item => item.id == id || item.course_schedule_id == id || item.card_id == id || item.schedule_id == id) || list[0]
}
