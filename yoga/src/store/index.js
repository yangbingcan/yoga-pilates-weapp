/** @file Pinia 状态管理入口 - 统一创建和导出所有 store */
import { createPinia } from 'pinia'
import { useUserStore } from './user'
import { useBookingStore } from './booking'
import { useCartStore } from './cart'

const store = createPinia()

export default store

export { useUserStore, useBookingStore, useCartStore }
