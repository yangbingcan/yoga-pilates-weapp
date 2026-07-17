/** @file 门店 mock 数据 */
import { mockRequest, findById } from './base'

const storeList = [
  {
    id: '1',
    name: '静瑜伽 · 城南旗舰店',
    thumb: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=400&h=300&fit=crop',
    phone: '028-88888888',
    address: '成都市武侯区天府大道北段1700号环球中心E区',
    description: '静瑜伽成立于2018年，专注于瑜伽与普拉提教学，拥有国际认证教练团队，致力于为每一位会员提供专业、安全、舒适的运动体验。',
    lng: '104.066801',
    lat: '30.572961',
    distance: '1.2km',
  },
  {
    id: '2',
    name: '静瑜伽 · 春熙路店',
    thumb: 'https://images.unsplash.com/photo-1532996uup837-8259eb?w=400&h=300&fit=crop',
    phone: '028-66666666',
    address: '成都市锦江区春熙路太古里二层',
    description: '位于繁华春熙路商圈，闹中取静的瑜伽空间。配备全套普拉提器械，交通便利。',
    lng: '104.083801',
    lat: '30.657702',
    distance: '3.5km',
  },
  {
    id: '3',
    name: '静瑜伽 · 高新店',
    thumb: 'https://images.unsplash.com/photo-1571019613454-1a5b91eab843?w=400&h=300&fit=crop',
    phone: '028-77777777',
    address: '成都市高新区天府软件园D区',
    description: '专为高新区白领打造的瑜伽工作室，午间和下班后时段丰富，工作健身两不误。',
    lng: '104.070301',
    lat: '30.543201',
    distance: '5.8km',
  },
]

/**
 * 获取当前门店信息
 */
export const getStoreInfo = (id) => {
  if (id) {
    return mockRequest(findById(storeList, id))
  }
  return mockRequest(storeList[0])
}

/**
 * 获取门店列表
 */
export const getStoreList = () => {
  return mockRequest(storeList)
}
