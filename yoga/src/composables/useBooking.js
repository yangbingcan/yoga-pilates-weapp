/** @file 预约逻辑组合式函数 */
import { ref } from 'vue'
import { getBookingCourseList, getBookingCourseDetail, bookCourse, cancelBooking, getBookedList } from '@/api/mock/booking'

export function useBooking() {
  const loading = ref(false)
  const courseList = ref([])
  const courseDetail = ref(null)
  const bookedList = ref([])

  const loadCourses = async (tab, date) => {
    loading.value = true
    try {
      courseList.value = await getBookingCourseList(tab, date)
    } finally {
      loading.value = false
    }
  }

  const loadDetail = async (id) => {
    courseDetail.value = await getBookingCourseDetail(id)
  }

  const loadBooked = async (type) => {
    bookedList.value = await getBookedList(type)
  }

  const book = async (courseId, cardId) => {
    return await bookCourse(courseId, cardId)
  }

  const cancel = async (bookId) => {
    return await cancelBooking(bookId)
  }

  return {
    loading,
    courseList,
    courseDetail,
    bookedList,
    loadCourses,
    loadDetail,
    loadBooked,
    book,
    cancel,
  }
}
