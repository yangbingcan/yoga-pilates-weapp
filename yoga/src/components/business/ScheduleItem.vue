<!-- @file 排课项组件 - B端排课列表通用项 -->
<template>
  <view class="schedule-item" @click="handleClick">
    <view class="item-time">
      <text class="time-begin">{{ schedule.begin_time }}</text>
      <text class="time-end">- {{ schedule.end_time }}</text>
    </view>
    <view class="item-divider"></view>
    <view class="item-main">
      <view class="item-header">
        <text class="item-name">{{ schedule.class_name }}</text>
        <view class="item-type" v-if="schedule.course_type_text">{{ schedule.course_type_text }}</view>
      </view>
      <view class="item-meta">
        <text class="meta-text">👩‍🏫 {{ schedule.coach_name }}</text>
        <text class="meta-text">📍 {{ schedule.classroom_name }}</text>
      </view>
      <view class="item-footer">
        <view class="item-seats">
          <text class="seats-booked">{{ schedule.booked_num }}</text>
          <text class="seats-total">/{{ schedule.seats_num }}人</text>
        </view>
        <view class="item-status" :class="'st-' + schedule.status" v-if="schedule.status">{{ schedule.status_text }}</view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  name: 'ScheduleItem',
  props: {
    schedule: { type: Object, default: () => ({}) },
  },
  methods: {
    handleClick() { this.$emit('click', this.schedule) },
  },
}
</script>

<style lang="scss" scoped>
.schedule-item { display: flex; background: #fff; border-radius: 20rpx; padding: 24rpx; margin-bottom: 16rpx; box-shadow: 0 2rpx 12rpx rgba(0,0,0,0.04); }
.item-time { width: 100rpx; display: flex; flex-direction: column; justify-content: center; flex-shrink: 0; .time-begin { font-size: 30rpx; font-weight: 600; color: #6B8E7F; } .time-end { font-size: 22rpx; color: #999; } }
.item-divider { width: 2rpx; background: #F0F0EC; margin: 0 20rpx; flex-shrink: 0; }
.item-main { flex: 1; display: flex; flex-direction: column; justify-content: space-between; overflow: hidden; }
.item-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 8rpx; }
.item-name { font-size: 30rpx; font-weight: 600; color: #2D2D2D; }
.item-type { font-size: 20rpx; color: #C4956C; background: rgba(196,149,108,0.1); padding: 4rpx 12rpx; border-radius: 8rpx; }
.item-meta { display: flex; gap: 20rpx; margin-bottom: 8rpx; }
.meta-text { font-size: 24rpx; color: #999; }
.item-footer { display: flex; align-items: center; justify-content: space-between; }
.item-seats { display: flex; align-items: baseline; gap: 4rpx; .seats-booked { font-size: 28rpx; font-weight: 600; color: #6B8E7F; } .seats-total { font-size: 22rpx; color: #999; } }
.item-status { font-size: 22rpx; padding: 4rpx 12rpx; border-radius: 8rpx;
  &.st-1 { background: rgba(107,142,127,0.1); color: #6B8E7F; }
  &.st-2 { background: rgba(91,168,130,0.1); color: #5BA882; }
  &.st-3 { background: #F8F6F3; color: #999; }
  &.st-4 { background: rgba(217,107,107,0.1); color: #D96B6B; }
}
</style>
