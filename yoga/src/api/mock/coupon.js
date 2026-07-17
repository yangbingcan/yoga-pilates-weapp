/** @file 优惠券 mock 数据 */
import { mockRequest } from './base'

export const getCouponList = () => {
  return mockRequest([
    { id: 1, name: '新人体验券', type: 1, type_text: '体验券', value: 39, min_spend: 0, end_date: '2026-08-31', status: 1, status_text: '可使用', desc: '适用于所有体验课' },
    { id: 2, name: '团课满200减30', type: 2, type_text: '满减券', value: 30, min_spend: 200, end_date: '2026-07-31', status: 1, status_text: '可使用', desc: '适用于团课卡购买' },
    { id: 3, name: '私教课9折券', type: 3, type_text: '折扣券', value: 0.9, min_spend: 0, end_date: '2026-09-30', status: 1, status_text: '可使用', desc: '适用于私教课单次购买' },
    { id: 4, name: '普拉提体验券', type: 1, type_text: '体验券', value: 0, min_spend: 0, end_date: '2026-06-30', status: 2, status_text: '已过期', desc: '免费体验1次普拉提课' },
    { id: 5, name: '老带新50元券', type: 2, type_text: '满减券', value: 50, min_spend: 300, end_date: '2026-07-15', status: 3, status_text: '已使用', desc: '满300减50' },
  ])
}
