<!-- @file B端预约管理 - 展示预约列表，支持按状态筛选、签到/取消操作 -->
<template>
  <view class="page-booking-manage">
    <!-- 状态筛选 -->
    <view class="filter-bar">
      <view class="filter-item" v-for="item in filters" :key="item.type" :class="{ active: currentFilter === item.type }" @click="switchFilter(item.type)">{{ item.name }}</view>
    </view>

    <!-- 预约列表 -->
    <view class="booking-list" v-if="bookingList.length">
      <view class="booking-card" v-for="item in bookingList" :key="item.book_id">
        <view class="card-top">
          <view class="card-member">
            <text class="member-name">{{ item.member_name }}</text>
            <text class="member-phone">{{ item.member_phone }}</text>
          </view>
          <view class="card-status" :class="'status-' + item.status">{{ item.status_text }}</view>
        </view>
        <view class="card-body">
          <text class="card-class">{{ item.class_name }}</text>
          <view class="card-meta">
            <text class="meta-text">👩‍🏫 {{ item.coach_name }}</text>
            <text class="meta-text">📅 {{ item.date }} {{ item.begin_time }}-{{ item.end_time }}</text>
          </view>
          <text class="card-booktime">预约时间：{{ item.book_time }}</text>
        </view>
        <view class="card-actions" v-if="item.status === 1">
          <view class="action-btn checkin" @click="handleCheckin(item)">签到</view>
          <view class="action-btn cancel" @click="handleCancel(item)">取消</view>
        </view>
      </view>
    </view>
    <view class="empty-state" v-else>
      <text class="empty-icon">📋</text>
      <text class="empty-text">暂无预约记录</text>
    </view>
    <view class="bottom-space"></view>
  </view>
</template>

<script>
import { getBookingManageList } from '@/api/mock/admin'

export default {
  data() {
    return {
      currentFilter: 0,
      bookingList: [],
      filters: [
        { type: 0, name: '全部' },
        { type: 1, name: '待上课' },
        { type: 2, name: '已签到' },
        { type: 3, name: '缺勤' },
        { type: 4, name: '已取消' },
      ],
    }
  },
  onShow() { this.loadData() },
  methods: {
    async loadData() { this.bookingList = await getBookingManageList(this.currentFilter) },
    switchFilter(type) { this.currentFilter = type; this.loadData() },
    handleCheckin(item) {
      uni.showModal({
        title: '确认签到',
        content: '为「' + item.member_name + '」签到？',
        success: (res) => {
          if (res.confirm) {
            item.status = 2; item.status_text = '已签到'
            uni.showToast({ title: '签到成功', icon: 'success' })
          }
        },
      })
    },
    handleCancel(item) {
      uni.showModal({
        title: '取消预约',
        content: '取消「' + item.member_name + '」的预约？',
        success: (res) => {
          if (res.confirm) {
            item.status = 4; item.status_text = '已取消'
            uni.showToast({ title: '已取消', icon: 'success' })
          }
        },
      })
    },
  },
}
</script>

<style lang="scss" scoped>
.page-booking-manage { background: #F8F6F3; min-height: 100vh; }

.filter-bar { display: flex; background: #fff; padding: 16rpx 32rpx; gap: 16rpx; overflow-x: auto; white-space: nowrap; }
.filter-item { padding: 10rpx 28rpx; border-radius: 24rpx; font-size: 26rpx; color: #666; background: #F8F6F3; flex-shrink: 0; transition: all 0.2s;
  &.active { background: #6B8E7F; color: #fff; font-weight: 500; }
}

.booking-list { padding: 24rpx 32rpx; }
.booking-card { background: #fff; border-radius: 20rpx; padding: 28rpx; margin-bottom: 20rpx; box-shadow: 0 2rpx 12rpx rgba(0,0,0,0.04); }
.card-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 20rpx; padding-bottom: 20rpx; border-bottom: 2rpx solid #F0F0EC; }
.card-member { display: flex; flex-direction: column; .member-name { font-size: 30rpx; font-weight: 600; color: #2D2D2D; } .member-phone { font-size: 24rpx; color: #999; margin-top: 4rpx; } }
.card-status { font-size: 24rpx; padding: 6rpx 20rpx; border-radius: 20rpx;
  &.status-1 { background: rgba(107,142,127,0.1); color: #6B8E7F; }
  &.status-2 { background: rgba(91,168,130,0.1); color: #5BA882; }
  &.status-3 { background: rgba(217,107,107,0.1); color: #D96B6B; }
  &.status-4 { background: #F8F6F3; color: #999; }
}
.card-body { margin-bottom: 20rpx; }
.card-class { font-size: 28rpx; font-weight: 500; color: #333; display: block; margin-bottom: 12rpx; }
.card-meta { display: flex; flex-direction: column; gap: 8rpx; margin-bottom: 8rpx; }
.meta-text { font-size: 24rpx; color: #999; }
.card-booktime { font-size: 22rpx; color: #ccc; }
.card-actions { display: flex; gap: 16rpx; justify-content: flex-end; }
.action-btn { padding: 12rpx 36rpx; border-radius: 30rpx; font-size: 26rpx;
  &.checkin { background: #6B8E7F; color: #fff; }
  &.cancel { background: #fff; border: 2rpx solid #E0E0E0; color: #666; }
}

.empty-state { display: flex; flex-direction: column; align-items: center; padding: 120rpx 0; .empty-icon { font-size: 80rpx; margin-bottom: 20rpx; } .empty-text { font-size: 28rpx; color: #999; } }
.bottom-space { height: 40rpx; }
</style>
