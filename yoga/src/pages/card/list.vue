<template>
  <view class="page-card-list">
    <view class="card-types">
      <view class="type-item" v-for="t in cardTypes" :key="t.type" :class="{active: currentType === t.type}" @click="currentType = t.type">{{ t.title }}</view>
    </view>
    <view class="card-list">
      <view class="card-item" v-for="item in cardList" :key="item.card_id" @click="handleViewCard(item)">
        <view class="card-thumb"><image :src="item.thumb" mode="aspectFill" /></view>
        <view class="card-content">
          <text class="card-name">{{ item.name }}</text>
          <text class="card-desc">{{ item.description }}</text>
          <view class="card-price">
            <text class="price-current">¥{{ item.current_price }}</text>
            <text class="price-original" v-if="item.original_price > item.current_price">¥{{ item.original_price }}</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>
<script>
import { getHomeCardList, getCardTypes } from '@/api/mock/card'
export default {
  data() { return { cardList: [], cardTypes: [], currentType: '1' } },
  onShow() { this.loadData() },
  methods: {
    async loadData() {
      const [cards, types] = await Promise.all([getHomeCardList(), getCardTypes()])
      this.cardList = cards
      this.cardTypes = types
    },
    handleViewCard(item) { uni.navigateTo({ url: '/pages/card/detail?id=' + item.card_id }) },
  },
}
</script>
<style lang="scss" scoped>
.page-card-list { padding: 24rpx 32rpx; background: #F8F6F3; min-height: 100vh; }
.card-types { display: flex; gap: 16rpx; margin-bottom: 24rpx; }
.type-item { padding: 10rpx 32rpx; border-radius: 24rpx; font-size: 26rpx; color: #666; background: #fff; &.active { background: #6B8E7F; color: #fff; } }
.card-list { display: flex; flex-direction: column; gap: 20rpx; }
.card-item { display: flex; background: #fff; border-radius: 20rpx; overflow: hidden; box-shadow: 0 2rpx 12rpx rgba(0,0,0,0.04); }
.card-thumb { width: 200rpx; height: 160rpx; flex-shrink: 0; }
.card-content { flex: 1; padding: 24rpx; display: flex; flex-direction: column; justify-content: space-between; }
.card-name { font-size: 30rpx; font-weight: 600; color: #2D2D2D; }
.card-desc { font-size: 22rpx; color: #999; margin: 8rpx 0; }
.card-price { display: flex; align-items: baseline; gap: 12rpx; }
.price-current { font-size: 34rpx; font-weight: 600; color: #C4956C; }
.price-original { font-size: 22rpx; color: #ccc; text-decoration: line-through; }
</style>
