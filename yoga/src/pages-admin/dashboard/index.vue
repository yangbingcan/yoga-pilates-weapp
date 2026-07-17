<!-- @file B端管理后台首页 - 数据看板，展示核心运营指标 -->
<template>
  <view class="page-dashboard">
    <!-- 概览卡片 -->
    <view class="overview-grid">
      <view class="overview-item">
        <text class="ov-num">{{ data.overview.today_bookings }}</text>
        <text class="ov-label">今日预约</text>
      </view>
      <view class="overview-item">
        <text class="ov-num">{{ data.overview.today_checkins }}</text>
        <text class="ov-label">今日签到</text>
      </view>
      <view class="overview-item">
        <text class="ov-num">¥{{ data.overview.today_revenue }}</text>
        <text class="ov-label">今日营收</text>
      </view>
      <view class="overview-item">
        <text class="ov-num">{{ data.overview.active_members }}</text>
        <text class="ov-label">活跃会员</text>
      </view>
    </view>

    <!-- 功能入口 -->
    <view class="menu-grid">
      <view class="menu-item" v-for="item in menus" :key="item.name" @click="handleMenu(item)">
        <view class="menu-icon">{{ item.icon }}</view>
        <text class="menu-text">{{ item.name }}</text>
      </view>
    </view>

    <!-- 本周营收趋势 -->
    <view class="section-card">
      <view class="section-title">本周营收趋势</view>
      <view class="chart-bars">
        <view class="bar-item" v-for="item in data.weekly_revenue" :key="item.day">
          <view class="bar-fill" :style="{ height: getBarHeight(item.value) + '%' }">
            <text class="bar-value">{{ (item.value / 1000).toFixed(1) }}k</text>
          </view>
          <text class="bar-label">{{ item.day }}</text>
        </view>
      </view>
    </view>

    <!-- 课程热度 -->
    <view class="section-card">
      <view class="section-title">课程热度排行</view>
      <view class="rank-list">
        <view class="rank-item" v-for="(item, i) in data.course_popularity" :key="item.name">
          <text class="rank-num">{{ i + 1 }}</text>
          <view class="rank-info">
            <text class="rank-name">{{ item.name }}</text>
            <view class="rank-bar">
              <view class="rank-fill" :style="{ width: item.percentage + '%' }"></view>
            </view>
          </view>
          <text class="rank-count">{{ item.count }}次</text>
        </view>
      </view>
    </view>

    <!-- 会员概览 -->
    <view class="section-card">
      <view class="section-title">会员概览</view>
      <view class="member-stats">
        <view class="ms-item"><text class="ms-num">{{ data.member_trend.total_members }}</text><text class="ms-label">总会员</text></view>
        <view class="ms-item"><text class="ms-num">{{ data.member_trend.new_this_month }}</text><text class="ms-label">本月新增</text></view>
        <view class="ms-item"><text class="ms-num">{{ data.member_trend.active_this_month }}</text><text class="ms-label">本月活跃</text></view>
        <view class="ms-item"><text class="ms-num">{{ data.member_trend.renewal_rate }}%</text><text class="ms-label">续卡率</text></view>
      </view>
    </view>
    <view class="bottom-space"></view>
  </view>
</template>

<script>
import { getDashboardData } from '@/api/mock/admin'

export default {
  data() {
    return {
      data: {
        overview: {},
        weekly_revenue: [],
        course_popularity: [],
        member_trend: {},
      },
      menus: [
        { name: '排课管理', icon: '📅', link: '/pages-admin/schedule/index' },
        { name: '预约管理', icon: '📋', link: '/pages-admin/booking-manage/index' },
        { name: '会员管理', icon: '👥', link: '/pages-admin/member/index' },
        { name: '收银管理', icon: '💰', link: '/pages-admin/finance/index' },
        { name: '卡券管理', icon: '💳', link: '/pages-admin/card-manage/index' },
      ],
    }
  },
  onShow() { this.loadData() },
  methods: {
    async loadData() { this.data = await getDashboardData() },
    handleMenu(item) { uni.navigateTo({ url: item.link }) },
    getBarHeight(value) {
      const max = Math.max(...this.data.weekly_revenue.map(d => d.value), 1)
      return Math.round((value / max) * 100)
    },
  },
}
</script>

<style lang="scss" scoped>
.page-dashboard { background: #F8F6F3; min-height: 100vh; }

.overview-grid { display: flex; flex-wrap: wrap; background: linear-gradient(135deg, #6B8E7F 0%, #5A7A6B 100%); padding: 40rpx 32rpx; border-radius: 0 0 32rpx 32rpx; }
.overview-item { width: 50%; display: flex; flex-direction: column; align-items: center; padding: 20rpx 0; }
.ov-num { font-size: 48rpx; font-weight: 600; color: #fff; }
.ov-label { font-size: 24rpx; color: rgba(255,255,255,0.7); margin-top: 4rpx; }

.menu-grid { display: flex; flex-wrap: wrap; background: #fff; margin: 24rpx 32rpx; border-radius: 20rpx; padding: 32rpx 16rpx; box-shadow: 0 2rpx 12rpx rgba(0,0,0,0.04); }
.menu-item { width: 33.33%; display: flex; flex-direction: column; align-items: center; padding: 20rpx 0; }
.menu-icon { width: 88rpx; height: 88rpx; border-radius: 24rpx; background: #F8F6F3; display: flex; align-items: center; justify-content: center; font-size: 40rpx; margin-bottom: 12rpx; }
.menu-text { font-size: 24rpx; color: #666; }

.section-card { margin: 0 32rpx 24rpx; background: #fff; border-radius: 20rpx; padding: 32rpx; box-shadow: 0 2rpx 12rpx rgba(0,0,0,0.04); }
.section-title { font-size: 30rpx; font-weight: 600; color: #2D2D2D; margin-bottom: 24rpx; }

.chart-bars { display: flex; align-items: flex-end; justify-content: space-between; height: 240rpx; padding-top: 40rpx; }
.bar-item { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 12rpx; }
.bar-fill { width: 48rpx; background: #6B8E7F; border-radius: 8rpx 8rpx 0 0; min-height: 20rpx; display: flex; align-items: flex-start; justify-content: center; transition: height 0.3s; }
.bar-value { font-size: 18rpx; color: #6B8E7F; position: absolute; margin-top: -32rpx; }
.bar-label { font-size: 22rpx; color: #999; }

.rank-list { display: flex; flex-direction: column; gap: 20rpx; }
.rank-item { display: flex; align-items: center; gap: 16rpx; }
.rank-num { width: 40rpx; height: 40rpx; border-radius: 50%; background: #6B8E7F; color: #fff; font-size: 24rpx; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
.rank-info { flex: 1; display: flex; flex-direction: column; gap: 8rpx; }
.rank-name { font-size: 26rpx; color: #333; }
.rank-bar { height: 10rpx; background: #F8F6F3; border-radius: 5rpx; overflow: hidden; }
.rank-fill { height: 100%; background: #C4956C; border-radius: 5rpx; }
.rank-count { font-size: 24rpx; color: #999; flex-shrink: 0; }

.member-stats { display: flex; justify-content: space-between; }
.ms-item { display: flex; flex-direction: column; align-items: center; }
.ms-num { font-size: 40rpx; font-weight: 600; color: #6B8E7F; }
.ms-label { font-size: 22rpx; color: #999; margin-top: 4rpx; }

.bottom-space { height: 40rpx; }
</style>
