/** @file Pinia 状态管理入口 - 统一创建和导出所有 store */
import { createPinia } from 'pinia'

const store = createPinia()

export default store

export * from './user'
export * from './booking'
export * from './cart'
