<!-- @file B端排课管理 - 展示排课列表，支持新增/编辑/删除 -->
<template>
  <view class="page-schedule">
    <!-- 日期选择 -->
    <view class="date-bar">
      <view class="date-item" v-for="item in dateList" :key="item.value" :class="{ active: currentDate === item.value }" @click="currentDate = item.value">{{ item.label }}</view>
    </view>

    <!-- 排课列表 -->
    <view class="schedule-list" v-if="scheduleList.length">
      <view class="schedule-card" v-for="item in scheduleList" :key="item.schedule_id">
        <view class="card-top">
          <view class="card-time">
            <text class="time-begin">{{ item.begin_time }}</text>
            <text class="time-end">- {{ item.end_time }}</text>
          </view>
          <view class="card-type">{{ item.course_type_text }}</view>
        </view>
        <view class="card-body">
          <text class="card-name">{{ item.class_name }}</text>
          <view class="card-meta">
            <text class="meta-text">👩‍🏫 {{ item.coach_name }}</text>
            <text class="meta-text">📍 {{ item.classroom_name }}</text>
          </view>
        </view>
        <view class="card-footer">
          <view class="card-seats">
            <text class="seats-booked">{{ item.booked_num }}</text>
            <text class="seats-total">/{{ item.seats_num }}人</text>
          </view>
          <view class="card-actions">
            <view class="action-btn edit" @click="handleEdit(item)">编辑</view>
            <view class="action-btn del" @click="handleDelete(item)">删除</view>
          </view>
        </view>
      </view>
    </view>
    <view class="empty-state" v-else>
      <text class="empty-icon">📅</text>
      <text class="empty-text">今日暂无排课</text>
    </view>

    <!-- 新增排课按钮 -->
    <view class="fab-btn" @click="handleAdd">+</view>
    <view class="bottom-space"></view>
  </view>
</template>

<script>
import { getScheduleList } from '@/api/mock/admin'

export default {
  data() {
    return {
      currentDate: 'today',
      dateList: [
        { value: 'today', label: '今天' },
        { value: 'tomorrow', label: '明天' },
        { value: 'week', label: '本周' },
      ],
      scheduleList: [],
    }
  },
  onShow() { this.loadSchedule() },
  methods: {
    async loadSchedule() { this.scheduleList = await getScheduleList(this.currentDate) },
    handleAdd() { uni.showToast({ title: '新增排课（Mock）', icon: 'none' }) },
    handleEdit(item) { uni.showToast({ title: '编辑「' + item.class_name + '」', icon: 'none' }) },
    handleDelete(item) {
      uni.showModal({
        title: '确认删除',
        content: '删除「' + item.class_name + '」排课？',
        success: (res) => {
          if (res.confirm) {
            this.scheduleList = this.scheduleList.filter(s => s.schedule_id !== item.schedule_id)
            uni.showToast({ title: '已删除', icon: 'success' })
          }
        },
      })
    },
  },
}
</script>

<style lang="scss" scoped>
.page-schedule { background: #F8F6F3; min-height: 100vh; }

.date-bar { display: flex; background: #fff; padding: 16rpx 32rpx; gap: 16rpx; }
.date-item { padding: 10rpx 32rpx; border-radius: 24rpx; font-size: 26rpx; color: #666; background: #F8F6F3; transition: all 0.2s;
  &.active { background: #6B8E7F; color: #fff; font-weight: 500; }
}

.schedule-list { padding: 24rpx 32rpx; }
.schedule-card { background: #fff; border-radius: 20rpx; padding: 28rpx; margin-bottom: 20rpx; box-shadow: 0 2rpx 12rpx rgba(0,0,0,0.04); }
.card-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 20rpx; padding-bottom: 20rpx; border-bottom: 2rpx solid #F0F0EC; }
.card-time { .time-begin { font-size: 32rpx; font-weight: 600; color: #6B8E7F; } .time-end { font-size: 26rpx; color: #999; } }
.card-type { font-size: 22rpx; color: #C4956C; background: rgba(196,149,108,0.1); padding: 6rpx 16rpx; border-radius: 12rpx; }
.card-body { margin-bottom: 20rpx; }
.card-name { font-size: 30rpx; font-weight: 600; color: #2D2D2D; display: block; margin-bottom: 12rpx; }
.card-meta { display: flex; gap: 24rpx; }
.meta-text { font-size: 24rpx; color: #999; }
.card-footer { display: flex; align-items: center; justify-content: space-between; }
.card-seats { display: flex; align-items: baseline; gap: 4rpx; }
.seats-booked { font-size: 30rpx; font-weight: 600; color: #6B8E7F; }
.seats-total { font-size: 24rpx; color: #999; }
.card-actions { display: flex; gap: 16rpx; }
.action-btn { padding: 10rpx 28rpx; border-radius: 24rpx; font-size: 24rpx;
  &.edit { background: rgba(107,142,127,0.1); color: #6B8E7F; }
  &.del { background: rgba(217,107,107,0.1); color: #D96B6B; }
}

.empty-state { display: flex; flex-direction: column; align-items: center; padding: 120rpx 0; .empty-icon { font-size: 80rpx; margin-bottom: 20rpx; } .empty-text { font-size: 28rpx; color: #999; } }

.fab-btn { position: fixed; right: 40rpx; bottom: 120rpx; width: 100rpx; height: 100rpx; border-radius: 50%; background: #6B8E7F; color: #fff; font-size: 56rpx; display: flex; align-items: center; justify-content: center; box-shadow: 0 8rpx 24rpx rgba(107,142,127,0.4); z-index: 100; }
.bottom-space { height: 40rpx; }
</style>
