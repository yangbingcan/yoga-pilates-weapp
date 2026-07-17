<!-- @file 教练详情页 - 展示教练信息、资质、擅长课程、学员评价 -->
<template>
  <view class="page-coach-detail">
    <!-- 顶部教练信息 -->
    <view class="coach-header">
      <view class="header-bg"></view>
      <view class="header-content">
        <view class="coach-avatar avatar-bg">
        <text class="avatar-text">{{ coach.name ? coach.name.charAt(0) : '' }}</text>
      </view>
        <text class="coach-name">{{ coach.name }}</text>
        <text class="coach-position">{{ coach.position }}</text>
        <view class="coach-tags" v-if="coach.specialty">
          <text class="tag" v-for="(s, i) in coach.specialty" :key="i">{{ s }}</text>
        </view>
        <view class="coach-rating" v-if="coach.rating">
          <text class="rating-num">{{ coach.rating }}</text>
          <text class="rating-stars">⭐⭐⭐⭐⭐</text>
          <text class="rating-count">{{ coach.rating_count }}条评价</text>
        </view>
      </view>
    </view>

    <!-- 个人简介 -->
    <view class="section-card" v-if="coach.intro">
      <view class="section-title">个人简介</view>
      <view class="section-content">{{ coach.intro }}</view>
    </view>

    <!-- 资质认证 -->
    <view class="section-card" v-if="coach.aptitude">
      <view class="section-title">资质认证</view>
      <view class="aptitude-list">
        <view class="aptitude-item" v-for="(item, i) in aptitudeList" :key="i">
          <text class="aptitude-icon">🏅</text>
          <text class="aptitude-text">{{ item }}</text>
        </view>
      </view>
    </view>

    <!-- 擅长课程 -->
    <view class="section-card" v-if="coach.class_list && coach.class_list.length">
      <view class="section-title">擅长课程</view>
      <view class="class-list">
        <view class="class-item" v-for="item in coach.class_list" :key="item.card_id" @click="handleViewCard(item)">
          <view class="class-info">
            <text class="class-name">{{ item.name }}</text>
            <text class="class-meta">{{ item.duration }}分钟 · ¥{{ item.single_price }}/次</text>
          </view>
          <text class="class-arrow">›</text>
        </view>
      </view>
    </view>

    <!-- 学员评价 -->
    <view class="section-card" v-if="coach.reviews && coach.reviews.length">
      <view class="section-title">学员评价 ({{ coach.rating_count }})</view>
      <view class="review-list">
        <view class="review-item" v-for="item in coach.reviews" :key="item.id">
          <view class="review-header">
            <view class="review-avatar avatar-bg-sm" :class="'bg-' + ((item.id % 4) + 1)">
          <text class="avatar-initial-sm">{{ item.user_name.charAt(0) }}</text>
        </view>
            <view class="review-info">
              <text class="review-name">{{ item.user_name }}</text>
              <text class="review-date">{{ item.date }}</text>
            </view>
            <view class="review-stars">
              <text class="star" v-for="n in 5" :key="n" :class="{ active: n <= item.rating }">★</text>
            </view>
          </view>
          <text class="review-content">{{ item.content }}</text>
        </view>
      </view>
    </view>

    <view class="bottom-space"></view>
  </view>
</template>

<script>
import { getCoachDetail } from '@/api/mock/coach'

export default {
  data() {
    return {
      coachId: '',
      coach: {},
    }
  },
  computed: {
    aptitudeList() {
      if (!this.coach.aptitude) return []
      return this.coach.aptitude.split('\n').filter(s => s.trim())
    },
  },
  onLoad(options) {
    this.coachId = options.id
    this.loadDetail()
  },
  methods: {
    async loadDetail() {
      this.coach = await getCoachDetail(this.coachId)
    },
    handleViewCard(item) {
      uni.navigateTo({ url: '/pages/card/detail?id=' + item.card_id })
    },
  },
}
</script>

<style lang="scss" scoped>
.page-coach-detail { background: #F8F6F3; min-height: 100vh; }

.coach-header { position: relative; padding-bottom: 40rpx; }
.header-bg { position: absolute; top: 0; left: 0; right: 0; height: 320rpx; background: linear-gradient(135deg, #6B8E7F 0%, #5A7A6B 100%); border-radius: 0 0 32rpx 32rpx; }
.header-content { position: relative; display: flex; flex-direction: column; align-items: center; padding-top: 60rpx; }
.coach-avatar { width: 160rpx; height: 160rpx; border-radius: 50%; border: 6rpx solid rgba(255,255,255,0.3); margin-bottom: 20rpx; display: flex; align-items: center; justify-content: center; }
.avatar-bg { background: rgba(255,255,255,0.15); }
.avatar-text { font-size: 64rpx; font-weight: 600; color: #fff; }
.coach-name { font-size: 36rpx; font-weight: 600; color: #fff; }
.coach-position { font-size: 26rpx; color: rgba(255,255,255,0.8); margin-top: 8rpx; }
.coach-tags { display: flex; flex-wrap: wrap; gap: 12rpx; margin-top: 20rpx; padding: 0 32rpx; justify-content: center; }
.tag { font-size: 22rpx; color: #fff; background: rgba(255,255,255,0.2); padding: 6rpx 20rpx; border-radius: 20rpx; }
.coach-rating { display: flex; align-items: center; gap: 12rpx; margin-top: 16rpx; .rating-num { font-size: 36rpx; font-weight: 600; color: #C4956C; } .rating-stars { font-size: 24rpx; } .rating-count { font-size: 22rpx; color: rgba(255,255,255,0.6); } }

.section-card { margin: 0 32rpx 24rpx; background: #fff; border-radius: 20rpx; padding: 32rpx; box-shadow: 0 2rpx 12rpx rgba(0,0,0,0.04); }
.section-title { font-size: 30rpx; font-weight: 600; color: #2D2D2D; margin-bottom: 20rpx; }
.section-content { font-size: 26rpx; color: #666; line-height: 1.7; }

.aptitude-list { display: flex; flex-direction: column; gap: 16rpx; }
.aptitude-item { display: flex; align-items: center; gap: 12rpx; }
.aptitude-icon { font-size: 32rpx; }
.aptitude-text { font-size: 26rpx; color: #666; }

.class-list { display: flex; flex-direction: column; gap: 20rpx; }
.class-item { display: flex; align-items: center; justify-content: space-between; padding: 24rpx; background: #F8F6F3; border-radius: 16rpx; }
.class-info { display: flex; flex-direction: column; }
.class-name { font-size: 28rpx; font-weight: 500; color: #2D2D2D; }
.class-meta { font-size: 24rpx; color: #999; margin-top: 4rpx; }
.class-arrow { font-size: 36rpx; color: #ccc; }

.review-list { display: flex; flex-direction: column; gap: 24rpx; }
.review-item { padding-bottom: 24rpx; border-bottom: 2rpx solid #F0F0EC; &:last-child { border-bottom: none; padding-bottom: 0; } }
.review-header { display: flex; align-items: center; margin-bottom: 12rpx; }
.review-avatar { width: 64rpx; height: 64rpx; border-radius: 50%; flex-shrink: 0; display: flex; align-items: center; justify-content: center; }
.avatar-bg-sm { display: flex; align-items: center; justify-content: center; }
.avatar-initial-sm { font-size: 28rpx; color: #fff; font-weight: 600; }
.bg-1 { background: linear-gradient(135deg, #6B8E7F, #5A7A6B); }
.bg-2 { background: linear-gradient(135deg, #C4956C, #B08050); }
.bg-3 { background: linear-gradient(135deg, #8B7AB5, #75649F); }
.bg-4 { background: linear-gradient(135deg, #5BA882, #4A8E6F); }
.review-info { flex: 1; margin-left: 16rpx; display: flex; flex-direction: column; .review-name { font-size: 26rpx; font-weight: 500; color: #2D2D2D; } .review-date { font-size: 22rpx; color: #ccc; margin-top: 4rpx; } }
.review-stars { display: flex; gap: 4rpx; .star { font-size: 24rpx; color: #ddd; &.active { color: #E8A838; } } }
.review-content { font-size: 26rpx; color: #666; line-height: 1.6; }

.bottom-space { height: 40rpx; }
</style>
