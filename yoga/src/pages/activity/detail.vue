<!-- @file 活动详情页 - 展示活动信息、规则、报名入口 -->
<template>
  <view class="page-activity-detail">
    <!-- 活动封面 -->
    <view class="activity-cover cover-bg">
      <text class="cover-emoji">🎯</text>
      <view class="cover-badge">HOT</view>
    </view>

    <!-- 活动信息 -->
    <view class="info-card">
      <text class="activity-title">{{ activity.name }}</text>
      <view class="activity-meta">
        <view class="meta-row">
          <text class="meta-icon">📅</text>
          <text class="meta-value">{{ activity.beg_date }} ~ {{ activity.end_date }}</text>
        </view>
        <view class="meta-row">
          <text class="meta-icon">👥</text>
          <text class="meta-value">已报名 {{ activity.sign_count }} 人</text>
        </view>
        <view class="meta-row" v-if="activity.cutoff_date">
          <text class="meta-icon">⏰</text>
          <text class="meta-value">报名截止：{{ activity.cutoff_date }}</text>
        </view>
      </view>
    </view>

    <!-- 活动详情 -->
    <view class="section-card">
      <view class="section-title">活动详情</view>
      <view class="section-content">
        <rich-text :nodes="activity.description"></rich-text>
      </view>
    </view>

    <!-- 活动规则 -->
    <view class="section-card">
      <view class="section-title">活动规则</view>
      <view class="rules-list">
        <text class="rule-item">1. 活动期间内完成打卡即视为参与成功</text>
        <text class="rule-item">2. 中途退出不影响已完成的打卡记录</text>
        <text class="rule-item">3. 奖励将在活动结束后3个工作日内发放</text>
        <text class="rule-item">4. 最终解释权归门店所有</text>
      </view>
    </view>

    <!-- 底部报名栏 -->
    <view class="bottom-bar safe-bottom">
      <view class="bar-info">
        <text class="bar-label">已报名</text>
        <text class="bar-count">{{ activity.sign_count }} 人</text>
      </view>
      <view class="bar-btn" @click="handleSignUp">立即报名</view>
    </view>
  </view>
</template>

<script>
import { getActivityDetail } from '@/api/mock/activity'

export default {
  data() {
    return {
      activityId: '',
      activity: {},
    }
  },
  onLoad(options) {
    this.activityId = options.id
    this.loadDetail()
  },
  methods: {
    async loadDetail() {
      this.activity = await getActivityDetail(this.activityId)
    },
    handleSignUp() {
      uni.showModal({
        title: '确认报名',
        content: `报名「${this.activity.name}」？`,
        success: (res) => {
          if (res.confirm) {
            this.activity.sign_count++
            uni.showToast({ title: '报名成功', icon: 'success' })
          }
        },
      })
    },
  },
}
</script>

<style lang="scss" scoped>
.page-activity-detail { background: #F8F6F3; min-height: 100vh; padding-bottom: 140rpx; }

.activity-cover { width: 100%; height: 400rpx; position: relative; overflow: hidden; display: flex; align-items: center; justify-content: center; }
.cover-bg { background: linear-gradient(135deg, #6B8E7F, #5A7A6B); }
.cover-emoji { font-size: 120rpx; opacity: 0.2; }
.cover-img { width: 100%; height: 100%; }
.cover-badge { position: absolute; top: 24rpx; right: 24rpx; background: #C4956C; color: #fff; font-size: 22rpx; padding: 6rpx 20rpx; border-radius: 20rpx; }

.info-card { margin: -40rpx 32rpx 24rpx; background: #fff; border-radius: 24rpx; padding: 32rpx; position: relative; z-index: 1; box-shadow: 0 4rpx 24rpx rgba(0,0,0,0.06); }
.activity-title { font-size: 36rpx; font-weight: 600; color: #2D2D2D; display: block; margin-bottom: 24rpx; }
.activity-meta { display: flex; flex-direction: column; gap: 16rpx; }
.meta-row { display: flex; align-items: center; gap: 12rpx; }
.meta-icon { font-size: 28rpx; flex-shrink: 0; }
.meta-value { font-size: 26rpx; color: #666; }

.section-card { margin: 0 32rpx 24rpx; background: #fff; border-radius: 20rpx; padding: 32rpx; box-shadow: 0 2rpx 12rpx rgba(0,0,0,0.04); }
.section-title { font-size: 30rpx; font-weight: 600; color: #2D2D2D; margin-bottom: 24rpx; }
.section-content { font-size: 26rpx; color: #666; line-height: 1.7; }

.rules-list { display: flex; flex-direction: column; gap: 16rpx; }
.rule-item { font-size: 24rpx; color: #999; line-height: 1.6; }

.bottom-bar { position: fixed; bottom: 0; left: 0; right: 0; display: flex; align-items: center; justify-content: space-between; background: #fff; padding: 20rpx 32rpx; box-shadow: 0 -4rpx 20rpx rgba(0,0,0,0.06); z-index: 10; }
.bar-info { display: flex; flex-direction: column; }
.bar-label { font-size: 22rpx; color: #999; }
.bar-count { font-size: 30rpx; font-weight: 600; color: #6B8E7F; }
.bar-btn { padding: 20rpx 64rpx; border-radius: 40rpx; font-size: 30rpx; font-weight: 500; background: #6B8E7F; color: #fff; &:active { opacity: 0.85; } }
</style>
