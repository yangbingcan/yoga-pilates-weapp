<!-- @file 积分打卡页 - 展示积分等级、打卡日历、积分明细 -->
<template>
  <view class="page-points">
    <!-- 积分概览卡片 -->
    <view class="overview-card">
      <view class="overview-top">
        <view class="level-badge">Lv.{{ overview.level || 1 }}</view>
        <text class="level-name">{{ overview.level_name }}</text>
      </view>
      <view class="overview-points">
        <text class="points-num">{{ overview.total_points || 0 }}</text>
        <text class="points-label">积分</text>
      </view>
      <view class="overview-progress">
        <view class="progress-bar">
          <view class="progress-fill" :style="{ width: progressPercent + '%' }"></view>
        </view>
        <text class="progress-text">距「{{ overview.next_level_name }}」还差 {{ overview.next_level_points - overview.total_points || 0 }} 积分</text>
      </view>
      <view class="overview-stats">
        <view class="ov-stat"><text class="ov-num">{{ overview.this_month_points || 0 }}</text><text class="ov-label">本月获取</text></view>
        <view class="ov-stat"><text class="ov-num">{{ overview.consecutive_checkin || 0 }}</text><text class="ov-label">连续打卡</text></view>
        <view class="ov-stat"><text class="ov-num">{{ overview.total_checkin || 0 }}</text><text class="ov-label">累计打卡</text></view>
      </view>
    </view>

    <!-- 积分明细 -->
    <view class="section-card">
      <view class="section-header">
        <text class="section-title">积分明细</text>
        <view class="filter-tabs">
          <text class="filter-tab" :class="{ active: currentFilter === 1 }" @click="switchFilter(1)">全部</text>
          <text class="filter-tab" :class="{ active: currentFilter === 2 }" @click="switchFilter(2)">获取</text>
          <text class="filter-tab" :class="{ active: currentFilter === 3 }" @click="switchFilter(3)">消耗</text>
        </view>
      </view>
      <view class="points-list" v-if="pointsList.length">
        <view class="points-item" v-for="item in pointsList" :key="item.id">
          <view class="points-info">
            <text class="points-title">{{ item.title }}</text>
            <text class="points-desc">{{ item.desc }}</text>
            <text class="points-date">{{ item.date }}</text>
          </view>
          <text class="points-value" :class="{ gain: item.type === 2, cost: item.type === 3 }">{{ item.points > 0 ? '+' : '' }}{{ item.points }}</text>
        </view>
      </view>
      <view class="empty-state" v-else>
        <text class="empty-text">暂无积分记录</text>
      </view>
    </view>
    <view class="bottom-space"></view>
  </view>
</template>

<script>
import { getPointsOverview, getPointsList } from '@/api/mock/points'

export default {
  data() {
    return {
      overview: {},
      pointsList: [],
      currentFilter: 1,
    }
  },
  computed: {
    progressPercent() {
      if (!this.overview.total_points || !this.overview.next_level_points) return 0
      return Math.min(100, Math.round((this.overview.total_points / this.overview.next_level_points) * 100))
    },
  },
  onShow() {
    this.loadData()
  },
  methods: {
    async loadData() {
      const [overview, list] = await Promise.all([
        getPointsOverview(),
        getPointsList(this.currentFilter),
      ])
      this.overview = overview
      this.pointsList = list
    },
    switchFilter(type) {
      this.currentFilter = type
      this.loadData()
    },
  },
}
</script>

<style lang="scss" scoped>
.page-points { background: #F8F6F3; min-height: 100vh; }

.overview-card { background: linear-gradient(135deg, #6B8E7F 0%, #5A7A6B 100%); padding: 40rpx 32rpx 48rpx; border-radius: 0 0 32rpx 32rpx; }
.overview-top { display: flex; align-items: center; gap: 16rpx; margin-bottom: 32rpx; }
.level-badge { background: rgba(255,255,255,0.2); color: #fff; font-size: 26rpx; font-weight: 600; padding: 8rpx 24rpx; border-radius: 20rpx; }
.level-name { font-size: 28rpx; color: rgba(255,255,255,0.9); }
.overview-points { display: flex; align-items: baseline; gap: 12rpx; margin-bottom: 24rpx; }
.points-num { font-size: 72rpx; font-weight: 600; color: #fff; }
.points-label { font-size: 28rpx; color: rgba(255,255,255,0.7); }
.overview-progress { margin-bottom: 32rpx; }
.progress-bar { height: 12rpx; background: rgba(255,255,255,0.15); border-radius: 6rpx; overflow: hidden; margin-bottom: 12rpx; }
.progress-fill { height: 100%; background: #C4956C; border-radius: 6rpx; transition: width 0.3s; }
.progress-text { font-size: 22rpx; color: rgba(255,255,255,0.6); }
.overview-stats { display: flex; justify-content: space-around; }
.ov-stat { display: flex; flex-direction: column; align-items: center; }
.ov-num { font-size: 36rpx; font-weight: 600; color: #fff; }
.ov-label { font-size: 22rpx; color: rgba(255,255,255,0.7); margin-top: 4rpx; }

.section-card { margin: 24rpx 32rpx 0; background: #fff; border-radius: 20rpx; padding: 28rpx; box-shadow: 0 2rpx 12rpx rgba(0,0,0,0.04); }
.section-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 24rpx; }
.section-title { font-size: 30rpx; font-weight: 600; color: #2D2D2D; }
.filter-tabs { display: flex; gap: 16rpx; }
.filter-tab { font-size: 24rpx; color: #999; padding: 6rpx 20rpx; border-radius: 16rpx; background: #F8F6F3; transition: all 0.2s;
  &.active { background: #6B8E7F; color: #fff; }
}

.points-list { display: flex; flex-direction: column; }
.points-item { display: flex; align-items: center; justify-content: space-between; padding: 24rpx 0; border-bottom: 2rpx solid #F0F0EC; }
.points-item:last-child { border-bottom: none; }
.points-info { flex: 1; display: flex; flex-direction: column; }
.points-title { font-size: 28rpx; font-weight: 500; color: #2D2D2D; }
.points-desc { font-size: 24rpx; color: #999; margin-top: 4rpx; }
.points-date { font-size: 22rpx; color: #ccc; margin-top: 8rpx; }
.points-value { font-size: 32rpx; font-weight: 600; &.gain { color: #5BA882; } &.cost { color: #D96B6B; } }

.empty-state { padding: 80rpx 0; text-align: center; .empty-text { font-size: 28rpx; color: #999; } }
.bottom-space { height: 40rpx; }
</style>
