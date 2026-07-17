<template>
  <view class="page-activity-list">
    <view class="activity-list">
      <view class="activity-card" v-for="item in activityList" :key="item.id" @click="handleViewActivity(item)">
        <view class="activity-cover" :class="'cover-bg-' + ((item.id % 3) + 1)"><text class="cover-emoji">🎯</text></view>
        <view class="activity-content">
          <text class="activity-name">{{ item.name }}</text>
          <text class="activity-desc">{{ item.description }}</text>
          <view class="activity-meta">
            <text class="meta-sign">已报{{ item.sign_count }}人</text>
            <text class="meta-date">{{ item.beg_date }} ~ {{ item.end_date }}</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>
<script>
import { getActivityList } from '@/api/mock/activity'
export default {
  data() { return { activityList: [] } },
  onShow() { this.activityList = []; this.loadActivities() },
  methods: {
    async loadActivities() { this.activityList = await getActivityList() },
    handleViewActivity(item) { uni.navigateTo({ url: '/pages/activity/detail?id=' + item.id }) },
  },
}
</script>
<style lang="scss" scoped>
.page-activity-list { padding: 24rpx 32rpx; background: #F8F6F3; min-height: 100vh; }
.activity-list { display: flex; flex-direction: column; gap: 24rpx; }
.activity-card { background: #fff; border-radius: 20rpx; overflow: hidden; box-shadow: 0 2rpx 12rpx rgba(0,0,0,0.04); }
.activity-cover { width: 100%; height: 300rpx; display: flex; align-items: center; justify-content: center; }
.cover-emoji { font-size: 80rpx; opacity: 0.3; }
.cover-bg-1 { background: linear-gradient(135deg, #E8F0EA, #C8DCCD); }
.cover-bg-2 { background: linear-gradient(135deg, #F5E6D8, #E0C8A8); }
.cover-bg-3 { background: linear-gradient(135deg, #F0E6F5, #D8C8E8); }
.activity-content { padding: 24rpx; }
.activity-name { font-size: 32rpx; font-weight: 600; color: #2D2D2D; display: block; margin-bottom: 8rpx; }
.activity-desc { font-size: 24rpx; color: #999; display: block; margin-bottom: 12rpx; }
.activity-meta { display: flex; justify-content: space-between; align-items: center; }
.meta-sign { font-size: 24rpx; color: #6B8E7F; background: rgba(107,142,127,0.1); padding: 4rpx 16rpx; border-radius: 12rpx; }
.meta-date { font-size: 22rpx; color: #999; }
</style>
