/**
 * Mock 请求基础封装
 * 模拟网络请求延迟，后续替换为真实 API 调用
 */
export const mockRequest = (data, delay = 300) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(data)
    }, delay)
  })
}
