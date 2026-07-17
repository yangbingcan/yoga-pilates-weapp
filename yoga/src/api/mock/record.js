/** @file 上课记录 mock 数据 */
import { mockRequest } from './base'

/**
 * 获取上课记录列表
 * @param {Object} params - { type: 1=全部 2=团课 3=私教 4=体验 }
 */
export const getRecordList = (params = {}) => {
  const allRecords = [
    {
      id: 1,
      class_name: '晨间唤醒流瑜伽',
      coach_name: '林小雅',
      coach_avatar: 'https://images.unsplash.com/photo-1593810451137-5dc6c2ad23b1?w=200&h=200&fit=crop',
      date: '2026-07-16',
      begin_time: '09:00',
      end_time: '10:00',
      duration: 60,
      classroom_name: '1号瑜伽厅',
      course_type: 1,
      course_type_text: '团课',
      status: 2,
      status_text: '已签到',
    },
    {
      id: 2,
      class_name: '普拉提核心训练',
      coach_name: '陈雨晴',
      coach_avatar: 'https://images.unsplash.com/photo-1611672580857-62d9b288f9c1?w=200&h=200&fit=crop',
      date: '2026-07-14',
      begin_time: '10:30',
      end_time: '11:45',
      duration: 75,
      classroom_name: '普拉提器械区',
      course_type: 1,
      course_type_text: '团课',
      status: 2,
      status_text: '已签到',
    },
    {
      id: 3,
      class_name: '1V1 私教定制课',
      coach_name: '林小雅',
      coach_avatar: 'https://images.unsplash.com/photo-1593810451137-5dc6c2ad23b1?w=200&h=200&fit=crop',
      date: '2026-07-12',
      begin_time: '14:00',
      end_time: '15:00',
      duration: 60,
      classroom_name: '私教区A',
      course_type: 3,
      course_type_text: '私教课',
      status: 2,
      status_text: '已签到',
    },
    {
      id: 4,
      class_name: '空中瑜伽体验',
      coach_name: '王思琪',
      coach_avatar: 'https://images.unsplash.com/photo-1518310383802-640c2de83737?w=200&h=200&fit=crop',
      date: '2026-07-10',
      begin_time: '12:00',
      end_time: '13:00',
      duration: 60,
      classroom_name: '空中瑜伽厅',
      course_type: 4,
      course_type_text: '体验课',
      status: 2,
      status_text: '已签到',
    },
    {
      id: 5,
      class_name: '热瑜伽燃脂课',
      coach_name: '张悦',
      coach_avatar: 'https://images.unsplash.com/photo-1574683752596-f9e992d5b9db?w=200&h=200&fit=crop',
      date: '2026-07-08',
      begin_time: '18:30',
      end_time: '19:45',
      duration: 75,
      classroom_name: '热瑜伽厅',
      course_type: 1,
      course_type_text: '团课',
      status: 3,
      status_text: '缺勤',
    },
  ]

  const type = params.type || 1
  if (type === 1) return mockRequest(allRecords)
  return mockRequest(allRecords.filter(r => r.course_type === type))
}

/**
 * 获取练习统计数据
 */
export const getRecordStatistics = () => {
  return mockRequest({
    total_classes: 48,
    total_hours: 52,
    this_month_classes: 12,
    this_month_hours: 14,
    consecutive_days: 5,
    course_distribution: [
      { name: '团课', count: 32, percentage: 67 },
      { name: '私教课', count: 10, percentage: 21 },
      { name: '体验课', count: 6, percentage: 12 },
    ],
    monthly_trend: [
      { month: '1月', count: 8 },
      { month: '2月', count: 10 },
      { month: '3月', count: 12 },
      { month: '4月', count: 6 },
      { month: '5月', count: 5 },
      { month: '6月', count: 7 },
      { month: '7月', count: 12 },
    ],
  })
}
