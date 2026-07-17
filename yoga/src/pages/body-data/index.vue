<!-- @file 身体数据页 - 展示身高体重BMI等身体数据记录 -->
<template>
  <view class="page-body-data">
    <!-- 当前数据概览 -->
    <view class="overview-card">
      <view class="overview-row">
        <view class="overview-item">
          <text class="item-value">{{ profile.height || '-' }}</text>
          <text class="item-label">身高(cm)</text>
        </view>
        <view class="overview-item">
          <text class="item-value">{{ profile.weight || '-' }}</text>
          <text class="item-label">体重(kg)</text>
        </view>
        <view class="overview-item">
          <text class="item-value" :class="bmiClass">{{ bmi || '-' }}</text>
          <text class="item-label">BMI</text>
        </view>
      </view>
      <view class="bmi-status" v-if="bmi">{{ bmiStatus }}</view>
    </view>

    <!-- 数据记录趋势 -->
    <view class="section-card">
      <view class="section-title">体重记录</view>
      <view class="record-list" v-if="records.length">
        <view class="record-item" v-for="item in records" :key="item.id">
          <text class="record-date">{{ item.date }}</text>
          <text class="record-weight">{{ item.weight }} kg</text>
          <text class="record-change" :class="{ up: item.change > 0, down: item.change < 0 }">
            {{ item.change > 0 ? '+' : '' }}{{ item.change }} kg
          </text>
        </view>
      </view>
      <view class="empty" v-else><text class="empty-text">暂无记录</text></view>
    </view>

    <!-- 录入按钮 -->
    <view class="btn-record" @click="handleRecord">录入新数据</view>
  </view>
</template>

<script>
import { getProfile } from '@/api/mock/user'

export default {
  data() {
    return {
      profile: {},
      records: [
        { id: 1, date: '2026-07-17', weight: 55.0, change: -0.5 },
        { id: 2, date: '2026-07-10', weight: 55.5, change: -0.3 },
        { id: 3, date: '2026-07-03', weight: 55.8, change: -0.8 },
        { id: 4, date: '2026-06-26', weight: 56.6, change: 0 },
      ],
    }
  },
  computed: {
    bmi() {
      if (!this.profile.height || !this.profile.weight) return ''
      const h = this.profile.height / 100
      return (this.profile.weight / (h * h)).toFixed(1)
    },
    bmiStatus() {
      const v = parseFloat(this.bmi)
      if (v < 18.5) return '偏瘦 · 建议增加营养摄入'
      if (v < 24) return '正常 · 保持良好习惯'
      if (v < 28) return '偏胖 · 建议增加运动量'
      return '肥胖 · 建议咨询专业人士'
    },
    bmiClass() {
      const v = parseFloat(this.bmi)
      if (v < 18.5) return 'low'
      if (v < 24) return 'normal'
      return 'high'
    },
  },
  onShow() { this.loadData() },
  methods: {
    async loadData() {
      this.profile = await getProfile()
    },
    handleRecord() {
      uni.showToast({ title: '录入功能开发中', icon: 'none' })
    },
  },
}
</script>

<style lang="scss" scoped>
.page-body-data { background: #F8F6F3; min-height: 100vh; padding: 24rpx 32rpx; }
.overview-card { background: #fff; border-radius: 20rpx; padding: 40rpx 32rpx; margin-bottom: 24rpx; box-shadow: 0 2rpx 12rpx rgba(0,0,0,0.04); }
.overview-row { display: flex; }
.overview-item { flex: 1; display: flex; flex-direction: column; align-items: center; .item-value { font-size: 48rpx; font-weight: 600; color: #2D2D2D; &.low { color: #E8A838; } &.normal { color: #6B8E7F; } &.high { color: #D96B6B; } } .item-label { font-size: 22rpx; color: #999; margin-top: 8rpx; } }
.bmi-status { text-align: center; margin-top: 24rpx; font-size: 24rpx; color: #6B8E7F; background: rgba(107,142,127,0.08); padding: 12rpx 24rpx; border-radius: 12rpx; }
.section-card { background: #fff; border-radius: 20rpx; padding: 32rpx; margin-bottom: 24rpx; box-shadow: 0 2rpx 12rpx rgba(0,0,0,0.04); }
.section-title { font-size: 30rpx; font-weight: 600; color: #2D2D2D; margin-bottom: 24rpx; }
.record-list { display: flex; flex-direction: column; }
.record-item { display: flex; align-items: center; padding: 20rpx 0; border-bottom: 2rpx solid #F0F0EC; &:last-child { border-bottom: none; } }
.record-date { flex: 1; font-size: 26rpx; color: #666; }
.record-weight { font-size: 28rpx; font-weight: 600; color: #2D2D2D; width: 160rpx; text-align: right; }
.record-change { font-size: 24rpx; width: 140rpx; text-align: right; &.up { color: #D96B6B; } &.down { color: #5BA882; } }
.empty { text-align: center; padding: 40rpx 0; .empty-text { font-size: 26rpx; color: #999; } }
.btn-record { height: 88rpx; line-height: 88rpx; background: #6B8E7F; color: #fff; border-radius: 44rpx; font-size: 32rpx; font-weight: 500; text-align: center; }
</style>
