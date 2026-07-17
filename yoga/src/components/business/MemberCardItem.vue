<!-- @file 会员卡项组件 - 通用会员卡展示卡片 -->
<template>
  <view class="member-card-item" :class="'card-type-' + (card.type || 1)" @click="handleClick">
    <view class="card-top">
      <text class="card-name">{{ card.name }}</text>
      <view class="card-status" :class="'status-' + (card.status || 1)" v-if="card.status">{{ card.status_text }}</view>
    </view>
    <view class="card-body">
      <view class="card-stat">
        <text class="stat-num">{{ card.remaining !== undefined ? card.remaining : card.number }}</text>
        <text class="stat-label">{{ card.type == 3 ? '余额(元)' : '剩余次数' }}</text>
      </view>
      <view class="card-divider"></view>
      <view class="card-stat">
        <text class="stat-num">{{ card.total_used || 0 }}</text>
        <text class="stat-label">已使用</text>
      </view>
      <view class="card-divider"></view>
      <view class="card-stat">
        <text class="stat-num">{{ card.end_time || '-' }}</text>
        <text class="stat-label">天有效期</text>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  name: 'MemberCardItem',
  props: {
    card: { type: Object, default: () => ({}) },
  },
  methods: {
    handleClick() { this.$emit('click', this.card) },
  },
}
</script>

<style lang="scss" scoped>
.member-card-item { background: linear-gradient(135deg, #6B8E7F 0%, #5A7A6B 100%); border-radius: 24rpx; padding: 32rpx; margin-bottom: 20rpx; box-shadow: 0 4rpx 20rpx rgba(107,142,127,0.2);
  &.card-type-2 { background: linear-gradient(135deg, #C4956C 0%, #B08050 100%); box-shadow: 0 4rpx 20rpx rgba(196,149,108,0.2); }
  &.card-type-3 { background: linear-gradient(135deg, #5BA882 0%, #4A8E6F 100%); }
  &.card-type-4 { background: linear-gradient(135deg, #8B7AB5 0%, #75649F 100%); }
}
.card-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 28rpx; }
.card-name { font-size: 32rpx; font-weight: 600; color: #fff; }
.card-status { font-size: 22rpx; padding: 6rpx 16rpx; border-radius: 12rpx;
  &.status-1 { background: rgba(255,255,255,0.2); color: #fff; }
  &.status-2 { background: rgba(217,107,107,0.3); color: #fff; }
  &.status-3 { background: rgba(255,255,255,0.1); color: rgba(255,255,255,0.6); }
}
.card-body { display: flex; align-items: center; }
.card-stat { flex: 1; display: flex; flex-direction: column; align-items: center; }
.stat-num { font-size: 36rpx; font-weight: 600; color: #fff; }
.stat-label { font-size: 22rpx; color: rgba(255,255,255,0.7); margin-top: 4rpx; }
.card-divider { width: 2rpx; height: 50rpx; background: rgba(255,255,255,0.15); }
</style>
