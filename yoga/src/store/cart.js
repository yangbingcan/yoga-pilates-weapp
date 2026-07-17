/** @file 购物车/选课状态管理 */
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCartStore = defineStore('cart', () => {
  const selectedItems = ref([]) // 选中的课程/卡项

  const count = computed(() => selectedItems.value.length)

  const addItem = (item) => {
    if (!selectedItems.value.find(i => i.id === item.id)) {
      selectedItems.value.push(item)
    }
  }

  const removeItem = (id) => {
    selectedItems.value = selectedItems.value.filter(i => i.id !== id)
  }

  const clear = () => {
    selectedItems.value = []
  }

  return {
    selectedItems,
    count,
    addItem,
    removeItem,
    clear,
  }
})
