/** @file 格式化工具函数 */

/**
 * 格式化日期
 * @param {number|string|Date} date 日期
 * @param {string} fmt 格式化模板，如 'YYYY-MM-DD HH:mm'
 */
export const formatDate = (date, fmt = 'YYYY-MM-DD') => {
  if (!date) return ''
  const d = new Date(date)
  const opt = {
    'Y+': d.getFullYear(),
    'M+': d.getMonth() + 1,
    'D+': d.getDate(),
    'H+': d.getHours(),
    'm+': d.getMinutes(),
    's+': d.getSeconds(),
  }
  let result = fmt
  for (const k in opt) {
    result = result.replace(new RegExp(k), (match) => {
      const val = opt[k].toString()
      return match.length === 2 && val.length < 2 ? '0' + val : val
    })
  }
  return result
}

/**
 * 格式化价格（分转元，保留2位小数）
 */
export const formatPrice = (cents) => {
  return (cents / 100).toFixed(2)
}

/**
 * 格式化手机号（脱敏）
 */
export const formatPhone = (phone) => {
  if (!phone || phone.length < 11) return phone
  return phone.substring(0, 3) + '****' + phone.substring(7)
}

/**
 * 格式化时间段
 */
export const formatTimeRange = (begin, end) => {
  return `${begin}-${end}`
}

/**
 * 获取星期几文本
 */
export const getWeekText = (date) => {
  const d = new Date(date)
  const day = d.getDay()
  const weekMap = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
  return weekMap[day]
}

/**
 * 获取本周日期数组
 * @param {number} offset 周偏移量，0=本周，1=下周
 */
export const getWeekDates = (offset = 0) => {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const day = today.getDay() || 7
  const monday = new Date(today)
  monday.setDate(today.getDate() - day + 1 + offset * 7)

  const dates = []
  const weekNames = ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
  for (let i = 0; i < 7; i++) {
    const d = new Date(monday)
    d.setDate(monday.getDate() + i)
    dates.push({
      date: d,
      dateStr: formatDate(d, 'MM-DD'),
      day: d.getDate(),
      weekName: weekNames[i],
      isToday: formatDate(d) === formatDate(new Date()),
      timestamp: Math.floor(d.getTime() / 1000),
    })
  }
  return dates
}
