/** @file 消息通知 mock 数据 */
import { mockRequest } from './base'

/**
 * 获取消息列表
 * @param {number} type - 1=全部 2=课程提醒 3=活动通知 4=系统公告
 */
export const getMessageList = (type = 1) => {
  const allMessages = [
    {
      id: 1,
      title: '课程签到提醒',
      content: '您预约的「晨间唤醒流瑜伽」将于30分钟后开始，请准时到店签到。',
      type: 2,
      type_text: '课程提醒',
      icon: '⏰',
      date: '2026-07-17 08:30',
      is_read: false,
    },
    {
      id: 2,
      title: '预约成功',
      content: '您已成功预约「普拉提核心训练」，时间：7月18日 10:30-11:45。',
      type: 2,
      type_text: '课程提醒',
      icon: '✅',
      date: '2026-07-16 20:15',
      is_read: false,
    },
    {
      id: 3,
      title: '21天瑜伽蜕变挑战赛即将开始',
      content: '您报名的「21天瑜伽蜕变挑战赛」将于3月1日正式开启，准备好迎接挑战了吗？',
      type: 3,
      type_text: '活动通知',
      icon: '🎁',
      date: '2026-02-28 10:00',
      is_read: true,
    },
    {
      id: 4,
      title: '系统维护通知',
      content: '系统将于今晚23:00-次日01:00进行维护升级，期间预约功能暂停使用。',
      type: 4,
      type_text: '系统公告',
      icon: '📢',
      date: '2026-02-25 18:00',
      is_read: true,
    },
    {
      id: 5,
      title: '会员卡即将到期',
      content: '您的「团课10次卡」将于7天后到期，剩余3次未使用，请尽快使用。',
      type: 2,
      type_text: '课程提醒',
      icon: '💳',
      date: '2026-02-20 09:00',
      is_read: true,
    },
  ]
  if (type === 1) return mockRequest(allMessages)
  return mockRequest(allMessages.filter(m => m.type === type))
}

/**
 * 获取未读消息数
 */
export const getUnreadCount = () => {
  return mockRequest({ count: 2 })
}
