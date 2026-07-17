<template>
  <view class="page-coach-list">
    <view class="coach-grid">
      <view class="coach-card" v-for="item in coachList" :key="item.id" @click="handleViewCoach(item)">
        <view class="coach-avatar" :class="'bg-' + ((item.id % 4) + 1)">
          <text class="avatar-text">{{ item.name.charAt(0) }}</text>
        </view>
        <view class="coach-info">
          <text class="coach-name">{{ item.name }}</text>
          <text class="coach-position">{{ item.position }}</text>
          <view class="coach-tags">
            <text class="tag" v-for="(s, i) in item.specialty.slice(0,2)" :key="i">{{ s }}</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>
<script>
import { getCoachList } from '@/api/mock/coach'
export default {
  data() { return { coachList: [] } },
  onShow() { this.loadCoaches() },
  methods: {
    async loadCoaches() { this.coachList = await getCoachList() },
    handleViewCoach(item) { uni.navigateTo({ url: '/pages/coach/detail?id=' + item.id }) },
  },
}
</script>
<style lang="scss" scoped>
.page-coach-list { padding: 24rpx 32rpx; background: #F8F6F3; min-height: 100vh; }
.coach-grid { display: flex; flex-direction: column; gap: 20rpx; }
.coach-card { display: flex; align-items: center; background: #fff; border-radius: 20rpx; padding: 28rpx; box-shadow: 0 2rpx 12rpx rgba(0,0,0,0.04); }
.coach-avatar { width: 120rpx; height: 120rpx; border-radius: 50%; overflow: hidden; flex-shrink: 0; border: 4rpx solid #F8F6F3; display: flex; align-items: center; justify-content: center; }
.avatar-text { font-size: 48rpx; font-weight: 600; color: #fff; }
.bg-1 { background: linear-gradient(135deg, #6B8E7F, #5A7A6B); }
.bg-2 { background: linear-gradient(135deg, #C4956C, #B08050); }
.bg-3 { background: linear-gradient(135deg, #8B7AB5, #75649F); }
.bg-4 { background: linear-gradient(135deg, #5BA882, #4A8E6F); }
.coach-info { flex: 1; margin-left: 24rpx; display: flex; flex-direction: column; }
.coach-name { font-size: 32rpx; font-weight: 600; color: #2D2D2D; margin-bottom: 4rpx; }
.coach-position { font-size: 24rpx; color: #6B8E7F; margin-bottom: 12rpx; }
.coach-tags { display: flex; gap: 12rpx; }
.tag { font-size: 20rpx; color: #C4956C; background: rgba(196,149,108,0.1); padding: 4rpx 12rpx; border-radius: 8rpx; }
</style>
