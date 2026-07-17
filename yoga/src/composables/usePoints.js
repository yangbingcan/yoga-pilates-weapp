/** @file 积分逻辑组合式函数 */
import { ref } from 'vue'
import { getPointsOverview, getPointsList, getCheckinCalendar } from '@/api/mock/points'

export function usePoints() {
  const overview = ref({})
  const pointsList = ref([])
  const calendarData = ref({})

  const loadOverview = async () => {
    overview.value = await getPointsOverview()
  }

  const loadList = async (type) => {
    pointsList.value = await getPointsList(type)
  }

  const loadCalendar = async (year, month) => {
    calendarData.value = await getCheckinCalendar(year, month)
  }

  return { overview, pointsList, calendarData, loadOverview, loadList, loadCalendar }
}
