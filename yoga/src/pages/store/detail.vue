<!-- @file 门店详情页 - 展示门店图片、信息、导航、联系方式 -->
<template>
  <view class="page-store-detail">
    <!-- 门店封面 -->
    <view class="store-cover cover-bg">
      <text class="cover-emoji">🏠</text>
      <view class="cover-mask"></view>
    </view>

    <!-- 门店信息卡片 -->
    <view class="store-card">
      <text class="store-name">{{ store.name }}</text>
      <view class="store-meta">
        <view class="meta-row" @click="handleCall">
          <text class="meta-icon">📞</text>
          <text class="meta-value">{{ store.phone }}</text>
        </view>
        <view class="meta-row" @click="handleNavigate">
          <text class="meta-icon">📍</text>
          <text class="meta-value">{{ store.address }}</text>
          <text class="meta-arrow">›</text>
        </view>
        <view class="meta-row">
          <text class="meta-icon">🚗</text>
          <text class="meta-value">距您 {{ store.distance }}</text>
        </view>
      </view>
    </view>

    <!-- 门店介绍 -->
    <view class="section-card" v-if="store.description">
      <view class="section-title">门店介绍</view>
      <view class="section-content">{{ store.description }}</view>
    </view>

    <!-- 营业时间 -->
    <view class="section-card">
      <view class="section-title">营业时间</view>
      <view class="hours-list">
        <view class="hours-row">
          <text class="hours-day">周一至周五</text>
          <text class="hours-time">07:00 - 22:00</text>
        </view>
        <view class="hours-row">
          <text class="hours-day">周六至周日</text>
          <text class="hours-time">08:00 - 21:00</text>
        </view>
        <view class="hours-row">
          <text class="hours-day">法定节假日</text>
          <text class="hours-time">09:00 - 20:00</text>
        </view>
      </view>
    </view>

    <!-- 设施服务 -->
    <view class="section-card">
      <view class="section-title">设施服务</view>
      <view class="facility-grid">
        <view class="facility-item"><text class="facility-icon">🅿️</text><text class="facility-text">免费停车</text></view>
        <view class="facility-item"><text class="facility-icon">🚿</text><text class="facility-text">淋浴间</text></view>
        <view class="facility-item"><text class="facility-icon">👔</text><text class="facility-text">更衣柜</text></view>
        <view class="facility-item"><text class="facility-icon">💧</text><text class="facility-text">直饮水</text></view>
        <view class="facility-item"><text class="facility-icon">🧘</text><text class="facility-text">瑜伽垫</text></view>
        <view class="facility-item"><text class="facility-icon">📶</text><text class="facility-text">免费WiFi</text></view>
      </view>
    </view>

    <!-- 底部操作栏 -->
    <view class="bottom-bar safe-bottom">
      <view class="bar-btn outline" @click="handleCall"><text class="btn-icon">📞</text> 电话</view>
      <view class="bar-btn outline" @click="handleNavigate"><text class="btn-icon">🧭</text> 导航</view>
      <view class="bar-btn primary" @click="handleBook">去约课</view>
    </view>
  </view>
</template>

<script>
import { getStoreInfo } from '@/api/mock/store'

export default {
  data() {
    return {
      storeId: '',
      store: {},
    }
  },
  onLoad(options) {
    this.storeId = options.id
    this.loadDetail()
  },
  methods: {
    async loadDetail() {
      this.store = await getStoreInfo(this.storeId)
    },
    handleCall() {
      uni.makePhoneCall({ phoneNumber: this.store.phone })
    },
    handleNavigate() {
      uni.openLocation({
        latitude: parseFloat(this.store.lat),
        longitude: parseFloat(this.store.lng),
        name: this.store.name,
        address: this.store.address,
      })
    },
    handleBook() {
      uni.switchTab({ url: '/pages/booking/index' })
    },
  },
}
</script>

<style lang="scss" scoped>
.page-store-detail { background: #F8F6F3; min-height: 100vh; padding-bottom: 140rpx; }

.store-cover { width: 100%; height: 400rpx; position: relative; overflow: hidden; display: flex; align-items: center; justify-content: center; }
.cover-bg { background: linear-gradient(135deg, #6B8E7F, #5A7A6B); }
.cover-emoji { font-size: 120rpx; opacity: 0.2; }
.cover-img { width: 100%; height: 100%; }
.cover-mask { position: absolute; bottom: 0; left: 0; right: 0; height: 120rpx; background: linear-gradient(transparent, rgba(0,0,0,0.2)); }

.store-card { margin: -60rpx 32rpx 24rpx; background: #fff; border-radius: 24rpx; padding: 32rpx; position: relative; z-index: 1; box-shadow: 0 4rpx 24rpx rgba(0,0,0,0.06); }
.store-name { font-size: 36rpx; font-weight: 600; color: #2D2D2D; display: block; margin-bottom: 24rpx; }
.store-meta { display: flex; flex-direction: column; gap: 20rpx; }
.meta-row { display: flex; align-items: center; gap: 12rpx; }
.meta-icon { font-size: 28rpx; flex-shrink: 0; }
.meta-value { flex: 1; font-size: 26rpx; color: #666; }
.meta-arrow { font-size: 32rpx; color: #ccc; }

.section-card { margin: 0 32rpx 24rpx; background: #fff; border-radius: 20rpx; padding: 32rpx; box-shadow: 0 2rpx 12rpx rgba(0,0,0,0.04); }
.section-title { font-size: 30rpx; font-weight: 600; color: #2D2D2D; margin-bottom: 24rpx; }
.section-content { font-size: 26rpx; color: #666; line-height: 1.7; }

.hours-list { display: flex; flex-direction: column; gap: 16rpx; }
.hours-row { display: flex; justify-content: space-between; align-items: center; }
.hours-day { font-size: 26rpx; color: #666; }
.hours-time { font-size: 26rpx; color: #6B8E7F; font-weight: 500; }

.facility-grid { display: flex; flex-wrap: wrap; gap: 24rpx; }
.facility-item { width: calc(33.33% - 16rpx); display: flex; flex-direction: column; align-items: center; gap: 8rpx; }
.facility-icon { font-size: 40rpx; }
.facility-text { font-size: 24rpx; color: #666; }

.bottom-bar { position: fixed; bottom: 0; left: 0; right: 0; display: flex; gap: 16rpx; background: #fff; padding: 20rpx 32rpx; box-shadow: 0 -4rpx 20rpx rgba(0,0,0,0.06); z-index: 10; }
.bar-btn { flex: 1; display: flex; align-items: center; justify-content: center; gap: 8rpx; height: 80rpx; border-radius: 40rpx; font-size: 28rpx; font-weight: 500;
  &.outline { background: #fff; border: 2rpx solid #E0E0E0; color: #666; }
  &.primary { background: #6B8E7F; color: #fff; flex: 2; }
}
.btn-icon { font-size: 28rpx; }
</style>
