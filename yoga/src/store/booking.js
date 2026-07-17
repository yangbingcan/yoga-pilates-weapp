/** @file 预约状态管理 - 管理当前选课、预约流程状态 */
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useBookingStore = defineStore('booking', () => {
  const currentCourse = ref(null)    // 当前选中的课程
  const selectedCardId = ref(null)   // 预约时选择的会员卡ID
  const selectedDate = ref(0)        // 约课页选中的日期
  const currentTab = ref(1)          // 约课页当前Tab

  const setCourse = (course) => {
    currentCourse.value = course
  }

  const setSelectedCard = (cardId) => {
    selectedCardId.value = cardId
  }

  const setDate = (timestamp) => {
    selectedDate.value = timestamp
  }

  const setTab = (tab) => {
    currentTab.value = tab
  }

  const reset = () => {
    currentCourse.value = null
    selectedCardId.value = null
  }

  return {
    currentCourse,
    selectedCardId,
    selectedDate,
    currentTab,
    setCourse,
    setSelectedCard,
    setDate,
    setTab,
    reset,
  }
})
