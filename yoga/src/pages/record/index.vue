<!-- @file 上课记录页 - 展示练习统计、课程类型筛选、上课记录列表 -->
<template>
  <view class="page-record">
    <!-- 统计卡片 -->
    <view class="stats-card">
      <view class="stats-row">
        <view class="stats-item"><text class="stats-num">{{ statistics.total_classes || 0 }}</text><text class="stats-label">总课程</text></view>
        <view class="stats-divider"></view>
        <view class="stats-item"><text class="stats-num">{{ statistics.total_hours || 0 }}</text><text class="stats-label">总时长(h)</text></view>
        <view class="stats-divider"></view>
        <view class="stats-item"><text class="stats-num">{{ statistics.consecutive_days || 0 }}</text><text class="stats-label">连续打卡</text></view>
        <view class="stats-divider"></view>
        <view class="stats-item"><text class="stats-num">{{ statistics.this_month_classes || 0 }}</text><text class="stats-label">本月课程</text></view>
      </view>
    </view>

    <!-- 课程分布 -->
    <view class="section-card" v-if="statistics.course_distribution">
      <view class="section-title">课程分布</view>
      <view class="distribution-list">
        <view class="distribution-item" v-for="item in statistics.course_distribution" :key="item.name">
          <view class="dist-header">
            <text class="dist-name">{{ item.name }}</text>
            <text class="dist-count">{{ item.count }}次（{{ item.percentage }}%）</text>
          </view>
          <view class="dist-bar">
            <view class="dist-bar-fill" :style="{ width: item.percentage + '%' }"></view>
          </view>
        </view>
      </view>
    </view>

    <!-- 筛选标签 -->
    <view class="filter-bar">
      <view class="filter-item" v-for="item in filters" :key="item.type" :class="{ active: currentFilter === item.type }" @click="switchFilter(item.type)">{{ item.name }}</view>
    </view>

    <!-- 记录列表 -->
    <view class="record-list" v-if="recordList.length">
      <view class="record-card" v-for="item in recordList" :key="item.id">
        <view class="record-header">
          <view class="record-date">
            <text class="date-text">{{ item.date }}</text>
            <text class="date-time">{{ item.begin_time }} - {{ item.end_time }}</text>
          </view>
          <view class="record-status" :class="'status-' + item.status">{{ item.status_text }}</view>
        </view>
        <view class="record-body">
          <view class="coach-avatar coach-avatar-bg">
            <text class="avatar-initial">{{ item.coach_name ? item.coach_name.charAt(0) : '' }}</text>
          </view>
          <view class="record-info">
            <text class="record-name">{{ item.class_name }}</text>
            <text class="record-coach">{{ item.coach_name }}老师 · {{ item.classroom_name }}</text>
          </view>
          <view class="record-type">{{ item.course_type_text }}</view>
        </view>
        <view class="record-footer">
          <text class="duration-text">⏱ {{ item.duration }}分钟</text>
        </view>
      </view>
    </view>
    <view class="empty-state" v-else>
      <text class="empty-icon">📊</text>
      <text class="empty-text">暂无上课记录</text>
    </view>
    <view class="bottom-space"></view>
  </view>
</template>

<script>
import { getRecordList, getRecordStatistics } from '@/api/mock/record'

export default {
  data() {
    return {
      statistics: {},
      recordList: [],
      currentFilter: 1,
      filters: [
        { type: 1, name: '全部' },
        { type: 2, name: '团课' },
        { type: 3, name: '私教' },
        { type: 4, name: '体验课' },
      ],
    }
  },
  onShow() {
    this.loadData()
  },
  methods: {
    async loadData() {
      const [stats, records] = await Promise.all([
        getRecordStatistics(),
        getRecordList({ type: this.currentFilter }),
      ])
      this.statistics = stats
      this.recordList = records
    },
    switchFilter(type) {
      this.currentFilter = type
      this.loadData()
    },
  },
}
</script>

<style lang="scss" scoped>
.page-record { background: #F8F6F3; min-height: 100vh; }

.stats-card { background: linear-gradient(135deg, #6B8E7F 0%, #5A7A6B 100%); padding: 40rpx 32rpx; margin-bottom: 24rpx; }
.stats-row { display: flex; align-items: center; justify-content: space-between; }
.stats-item { flex: 1; display: flex; flex-direction: column; align-items: center; }
.stats-num { font-size: 44rpx; font-weight: 600; color: #fff; }
.stats-label { font-size: 22rpx; color: rgba(255,255,255,0.7); margin-top: 4rpx; }
.stats-divider { width: 2rpx; height: 50rpx; background: rgba(255,255,255,0.15); }

.section-card { margin: 0 32rpx 24rpx; background: #fff; border-radius: 20rpx; padding: 28rpx; box-shadow: 0 2rpx 12rpx rgba(0,0,0,0.04); }
.section-title { font-size: 30rpx; font-weight: 600; color: #2D2D2D; margin-bottom: 24rpx; }
.distribution-list { display: flex; flex-direction: column; gap: 20rpx; }
.distribution-item { display: flex; flex-direction: column; gap: 8rpx; }
.dist-header { display: flex; justify-content: space-between; }
.dist-name { font-size: 26rpx; color: #666; }
.dist-count { font-size: 24rpx; color: #999; }
.dist-bar { height: 12rpx; background: #F8F6F3; border-radius: 6rpx; overflow: hidden; }
.dist-bar-fill { height: 100%; background: #6B8E7F; border-radius: 6rpx; transition: width 0.3s; }

.filter-bar { display: flex; background: #fff; padding: 16rpx 32rpx; gap: 16rpx; margin-bottom: 16rpx; }
.filter-item { padding: 10rpx 32rpx; border-radius: 24rpx; font-size: 26rpx; color: #666; background: #F8F6F3; transition: all 0.2s;
  &.active { background: #6B8E7F; color: #fff; font-weight: 500; }
}

.record-list { padding: 0 32rpx; }
.record-card { background: #fff; border-radius: 20rpx; padding: 28rpx; margin-bottom: 20rpx; box-shadow: 0 2rpx 12rpx rgba(0,0,0,0.04); }
.record-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 20rpx; padding-bottom: 20rpx; border-bottom: 2rpx solid #F0F0EC; }
.record-date { display: flex; flex-direction: column; .date-text { font-size: 28rpx; font-weight: 600; color: #2D2D2D; } .date-time { font-size: 24rpx; color: #999; margin-top: 4rpx; } }
.record-status { font-size: 24rpx; padding: 6rpx 20rpx; border-radius: 20rpx;
  &.status-2 { background: rgba(91,168,130,0.1); color: #5BA882; }
  &.status-3 { background: rgba(217,107,107,0.1); color: #D96B6B; }
}
.record-body { display: flex; align-items: center; margin-bottom: 16rpx; }
.coach-avatar { width: 72rpx; height: 72rpx; border-radius: 50%; flex-shrink: 0; display: flex; align-items: center; justify-content: center; }
.coach-avatar-bg { background: linear-gradient(135deg, #6B8E7F, #5A7A6B); }
.avatar-initial { font-size: 28rpx; font-weight: 600; color: #fff; }
.record-info { flex: 1; margin-left: 16rpx; display: flex; flex-direction: column; }
.record-name { font-size: 30rpx; font-weight: 600; color: #2D2D2D; }
.record-coach { font-size: 24rpx; color: #999; margin-top: 4rpx; }
.record-type { font-size: 22rpx; color: #C4956C; background: rgba(196,149,108,0.1); padding: 6rpx 16rpx; border-radius: 12rpx; flex-shrink: 0; }
.record-footer { display: flex; }
.duration-text { font-size: 24rpx; color: #999; }

.empty-state { display: flex; flex-direction: column; align-items: center; padding: 120rpx 0; .empty-icon { font-size: 80rpx; margin-bottom: 20rpx; } .empty-text { font-size: 28rpx; color: #999; } }
.bottom-space { height: 40rpx; }
</style>
