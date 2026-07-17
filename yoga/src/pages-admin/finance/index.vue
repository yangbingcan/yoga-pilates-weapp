<!-- @file B端收银管理 - 展示营收统计、订单列表 -->
<template>
  <view class="page-finance">
    <!-- 营收统计卡片 -->
    <view class="stats-card">
      <view class="stats-row">
        <view class="stats-item"><text class="stats-num">¥{{ stats.today_revenue }}</text><text class="stats-label">今日营收</text></view>
        <view class="stats-item"><text class="stats-num">¥{{ stats.week_revenue }}</text><text class="stats-label">本周营收</text></view>
      </view>
      <view class="stats-row">
        <view class="stats-item"><text class="stats-num">¥{{ stats.month_revenue }}</text><text class="stats-label">本月营收</text></view>
        <view class="stats-item"><text class="stats-num">{{ stats.today_orders }}</text><text class="stats-label">今日订单</text></view>
      </view>
    </view>

    <!-- 类型筛选 -->
    <view class="filter-bar">
      <view class="filter-item" v-for="item in filters" :key="item.type" :class="{ active: currentFilter === item.type }" @click="switchFilter(item.type)">{{ item.name }}</view>
    </view>

    <!-- 订单列表 -->
    <view class="order-list" v-if="orderList.length">
      <view class="order-card" v-for="item in orderList" :key="item.order_id">
        <view class="card-top">
          <text class="order-id">{{ item.order_id }}</text>
          <view class="order-status" :class="'status-' + item.status">{{ item.status_text }}</view>
        </view>
        <view class="card-body">
          <view class="card-row">
            <text class="row-label">会员</text>
            <text class="row-value">{{ item.member_name }}</text>
          </view>
          <view class="card-row">
            <text class="row-label">类型</text>
            <text class="row-value">{{ item.type_text }}</text>
          </view>
          <view class="card-row">
            <text class="row-label">项目</text>
            <text class="row-value">{{ item.item_name }}</text>
          </view>
          <view class="card-row">
            <text class="row-label">支付</text>
            <text class="row-value">{{ item.pay_method }} · {{ item.pay_time }}</text>
          </view>
        </view>
        <view class="card-footer">
          <text class="order-amount">¥{{ item.amount }}</text>
        </view>
      </view>
    </view>
    <view class="empty-state" v-else>
      <text class="empty-icon">💰</text>
      <text class="empty-text">暂无订单记录</text>
    </view>
    <view class="bottom-space"></view>
  </view>
</template>

<script>
import { getFinanceList, getFinanceStatistics } from '@/api/mock/admin'

export default {
  data() {
    return {
      stats: {},
      orderList: [],
      currentFilter: 0,
      filters: [
        { type: 0, name: '全部' },
        { type: 1, name: '会员卡' },
        { type: 2, name: '私教课' },
        { type: 3, name: '体验课' },
        { type: 4, name: '储值' },
      ],
    }
  },
  onShow() { this.loadData() },
  methods: {
    async loadData() {
      const [stats, orders] = await Promise.all([getFinanceStatistics(), getFinanceList(this.currentFilter)])
      this.stats = stats
      this.orderList = orders
    },
    switchFilter(type) { this.currentFilter = type; this.loadData() },
  },
}
</script>

<style lang="scss" scoped>
.page-finance { background: #F8F6F3; min-height: 100vh; }

.stats-card { background: linear-gradient(135deg, #6B8E7F 0%, #5A7A6B 100%); padding: 32rpx; border-radius: 0 0 32rpx 32rpx; }
.stats-row { display: flex; margin-bottom: 24rpx; &:last-child { margin-bottom: 0; } }
.stats-item { flex: 1; display: flex; flex-direction: column; align-items: center; }
.stats-num { font-size: 40rpx; font-weight: 600; color: #fff; }
.stats-label { font-size: 22rpx; color: rgba(255,255,255,0.7); margin-top: 4rpx; }

.filter-bar { display: flex; background: #fff; padding: 16rpx 32rpx; gap: 16rpx; margin-bottom: 16rpx; overflow-x: auto; white-space: nowrap; }
.filter-item { padding: 10rpx 28rpx; border-radius: 24rpx; font-size: 26rpx; color: #666; background: #F8F6F3; flex-shrink: 0; transition: all 0.2s;
  &.active { background: #6B8E7F; color: #fff; font-weight: 500; }
}

.order-list { padding: 0 32rpx; }
.order-card { background: #fff; border-radius: 20rpx; padding: 28rpx; margin-bottom: 16rpx; box-shadow: 0 2rpx 12rpx rgba(0,0,0,0.04); }
.card-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 20rpx; padding-bottom: 20rpx; border-bottom: 2rpx solid #F0F0EC; }
.order-id { font-size: 24rpx; color: #999; }
.order-status { font-size: 22rpx; padding: 6rpx 16rpx; border-radius: 12rpx;
  &.status-1 { background: rgba(91,168,130,0.1); color: #5BA882; }
  &.status-2 { background: rgba(217,107,107,0.1); color: #D96B6B; }
}
.card-body { display: flex; flex-direction: column; gap: 12rpx; margin-bottom: 20rpx; }
.card-row { display: flex; align-items: center; }
.row-label { width: 80rpx; font-size: 24rpx; color: #999; flex-shrink: 0; }
.row-value { flex: 1; font-size: 26rpx; color: #333; }
.card-footer { display: flex; justify-content: flex-end; }
.order-amount { font-size: 36rpx; font-weight: 600; color: #C4956C; }

.empty-state { display: flex; flex-direction: column; align-items: center; padding: 120rpx 0; .empty-icon { font-size: 80rpx; margin-bottom: 20rpx; } .empty-text { font-size: 28rpx; color: #999; } }
.bottom-space { height: 40rpx; }
</style>
