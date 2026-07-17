<!-- @file 预约状态组件 - 通用预约状态徽章 -->
<template>
  <view class="booking-status" :class="'status-' + status">{{ text }}</view>
</template>

<script>
import { BOOKING_STATUS_TEXT } from '@/constants/status'

export default {
  name: 'BookingStatus',
  props: {
    status: { type: Number, default: 1 },
    text: { type: String, default: '' },
  },
  computed: {
    statusText() {
      return this.text || BOOKING_STATUS_TEXT[this.status] || ''
    },
  },
}
</script>

<style lang="scss" scoped>
.booking-status { display: inline-flex; align-items: center; font-size: 24rpx; padding: 6rpx 20rpx; border-radius: 20rpx; }
.status-1 { background: rgba(107,142,127,0.1); color: #6B8E7F; }
.status-2 { background: rgba(91,168,130,0.1); color: #5BA882; }
.status-3 { background: rgba(217,107,107,0.1); color: #D96B6B; }
.status-4 { background: #F8F6F3; color: #999; }
.status-5 { background: rgba(232,168,56,0.1); color: #E8A838; }
</style>
