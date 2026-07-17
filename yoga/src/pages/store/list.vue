<template>
  <view class="page-store-list">
    <view class="store-list">
      <view class="store-card" v-for="item in storeList" :key="item.id" @click="handleViewStore(item)">
        <view class="store-thumb" :class="'thumb-bg-' + ((item.id % 3) + 1)"><text class="thumb-emoji">🏠</text></view>
        <view class="store-content">
          <text class="store-name">{{ item.name }}</text>
          <text class="store-address">📍 {{ item.address }}</text>
          <view class="store-meta">
            <text class="meta-distance">{{ item.distance }}</text>
            <text class="meta-phone">📞 {{ item.phone }}</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>
<script>
import { getStoreList } from '@/api/mock/store'
export default {
  data() { return { storeList: [] } },
  onShow() { this.storeList = []; this.loadStores() },
  methods: {
    async loadStores() { this.storeList = await getStoreList() },
    handleViewStore(item) { uni.navigateTo({ url: '/pages/store/detail?id=' + item.id }) },
  },
}
</script>
<style lang="scss" scoped>
.page-store-list { padding: 24rpx 32rpx; background: #F8F6F3; min-height: 100vh; }
.store-list { display: flex; flex-direction: column; gap: 20rpx; }
.store-card { background: #fff; border-radius: 20rpx; overflow: hidden; box-shadow: 0 2rpx 12rpx rgba(0,0,0,0.04); }
.store-thumb { width: 100%; height: 280rpx; display: flex; align-items: center; justify-content: center; }
.thumb-emoji { font-size: 80rpx; opacity: 0.4; }
.thumb-bg-1 { background: linear-gradient(135deg, #6B8E7F, #5A7A6B); }
.thumb-bg-2 { background: linear-gradient(135deg, #C4956C, #B08050); }
.thumb-bg-3 { background: linear-gradient(135deg, #8B7AB5, #75649F); }
.store-content { padding: 24rpx; }
.store-name { font-size: 32rpx; font-weight: 600; color: #2D2D2D; display: block; margin-bottom: 8rpx; }
.store-address { font-size: 24rpx; color: #999; display: block; margin-bottom: 12rpx; }
.store-meta { display: flex; gap: 24rpx; }
.meta-distance { font-size: 24rpx; color: #6B8E7F; }
.meta-phone { font-size: 24rpx; color: #999; }
</style>
