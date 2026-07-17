<!-- @file 优惠券列表页 - 展示用户优惠券 -->
<template>
  <view class="page-coupon">
    <view class="tabs">
      <view class="tab" :class="{active: currentTab === 1}" @click="switchTab(1)">可使用 ({{ usableList.length }})</view>
      <view class="tab" :class="{active: currentTab === 2}" @click="switchTab(2)">已使用 ({{ usedList.length }})</view>
      <view class="tab" :class="{active: currentTab === 3}" @click="switchTab(3)">已过期 ({{ expiredList.length }})</view>
    </view>

    <view class="coupon-list" v-if="filteredList.length">
      <view class="coupon-item" v-for="item in filteredList" :key="item.id" :class="'status-' + item.status">
        <view class="coupon-left">
          <text class="coupon-value" v-if="item.type === 1">¥{{ item.value }}</text>
          <text class="coupon-value" v-else-if="item.type === 2">¥{{ item.value }}</text>
          <text class="coupon-value" v-else>{{ (item.value * 10).toFixed(0) }}折</text>
          <text class="coupon-condition" v-if="item.min_spend > 0">满{{ item.min_spend }}可用</text>
          <text class="coupon-condition" v-else>无门槛</text>
        </view>
        <view class="coupon-right">
          <text class="coupon-name">{{ item.name }}</text>
          <text class="coupon-desc">{{ item.desc }}</text>
          <text class="coupon-date">有效期至 {{ item.end_date }}</text>
        </view>
        <view class="coupon-badge" v-if="item.status === 2">已过期</view>
        <view class="coupon-badge" v-if="item.status === 3">已使用</view>
      </view>
    </view>
    <view class="empty" v-else>
      <text class="empty-icon">🎟️</text>
      <text class="empty-text">暂无优惠券</text>
    </view>
  </view>
</template>

<script>
import { getCouponList } from '@/api/mock/coupon'

export default {
  data() {
    return {
      currentTab: 1,
      couponList: [],
    }
  },
  computed: {
    usableList() { return this.couponList.filter(c => c.status === 1) },
    usedList() { return this.couponList.filter(c => c.status === 3) },
    expiredList() { return this.couponList.filter(c => c.status === 2) },
    filteredList() {
      if (this.currentTab === 1) return this.usableList
      if (this.currentTab === 2) return this.usedList
      return this.expiredList
    },
  },
  onShow() { this.loadData() },
  methods: {
    async loadData() {
      this.couponList = await getCouponList()
    },
    switchTab(tab) { this.currentTab = tab },
  },
}
</script>

<style lang="scss" scoped>
.page-coupon { background: #F8F6F3; min-height: 100vh; }
.tabs { display: flex; background: #fff; padding: 0 32rpx; box-shadow: 0 2rpx 8rpx rgba(0,0,0,0.04); }
.tab { flex: 1; text-align: center; padding: 24rpx 0; font-size: 26rpx; color: #999; position: relative; &.active { color: #6B8E7F; font-weight: 600; &::after { content: ''; position: absolute; bottom: 0; left: 50%; transform: translateX(-50%); width: 48rpx; height: 4rpx; background: #6B8E7F; border-radius: 2rpx; } } }
.coupon-list { padding: 24rpx 32rpx; }
.coupon-item { display: flex; align-items: stretch; background: #fff; border-radius: 20rpx; overflow: hidden; margin-bottom: 20rpx; box-shadow: 0 2rpx 12rpx rgba(0,0,0,0.04); position: relative;
  &.status-2, &.status-3 { opacity: 0.5; }
}
.coupon-left { width: 200rpx; display: flex; flex-direction: column; align-items: center; justify-content: center; background: linear-gradient(135deg, #6B8E7F 0%, #5A7A6B 100%); color: #fff; padding: 24rpx 0;
  .coupon-value { font-size: 48rpx; font-weight: 600; }
  .coupon-condition { font-size: 20rpx; margin-top: 8rpx; opacity: 0.8; }
}
.coupon-right { flex: 1; padding: 24rpx; display: flex; flex-direction: column; justify-content: center;
  .coupon-name { font-size: 28rpx; font-weight: 600; color: #2D2D2D; margin-bottom: 8rpx; }
  .coupon-desc { font-size: 22rpx; color: #999; margin-bottom: 8rpx; }
  .coupon-date { font-size: 20rpx; color: #ccc; }
}
.coupon-badge { position: absolute; top: 16rpx; right: 16rpx; font-size: 20rpx; color: #fff; background: #ccc; padding: 4rpx 16rpx; border-radius: 12rpx; }
.empty { display: flex; flex-direction: column; align-items: center; padding: 120rpx 0;
  .empty-icon { font-size: 80rpx; margin-bottom: 20rpx; }
  .empty-text { font-size: 28rpx; color: #999; }
}
</style>
