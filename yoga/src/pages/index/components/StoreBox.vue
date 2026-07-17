<template>
  <view class="store-box" @click="handleClick">
    <view class="store-avatar">
      <text class="store-emoji">🏠</text>
    </view>
    <view class="store-info">
      <view class="store-name ellipsis">{{ store.name }}</view>
      <view class="store-meta">
        <text class="meta-distance">距您 {{ store.distance }}</text>
        <text class="meta-divider">|</text>
        <text class="meta-address ellipsis">{{ store.address }}</text>
      </view>
    </view>
    <view class="store-arrow" v-if="more">
      <text class="arrow-text">切换</text>
      <text class="arrow-icon">›</text>
    </view>
  </view>
</template>

<script>
export default {
  name: 'StoreBox',
  props: {
    store: {
      type: Object,
      default: () => ({}),
    },
    more: {
      type: Boolean,
      default: false,
    },
  },
  methods: {
    handleClick() {
      if (this.more) {
        uni.navigateTo({ url: '/pages/store/list' })
      }
      this.$emit('click')
    },
  },
}
</script>

<style lang="scss" scoped>
.store-box {
  display: flex;
  align-items: center;
  background: linear-gradient(135deg, #6B8E7F 0%, #5A7A6B 100%);
  border-radius: 24rpx;
  padding: 28rpx;
  margin-bottom: 24rpx;
  box-shadow: 0 4rpx 20rpx rgba(107, 142, 127, 0.2);
}

.store-avatar {
  width: 100rpx;
  height: 100rpx;
  border-radius: 20rpx;
  overflow: hidden;
  flex-shrink: 0;
  border: 2rpx solid rgba(255, 255, 255, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.15);
}

.store-emoji {
  font-size: 48rpx;
}

.store-info {
  flex: 1;
  margin-left: 24rpx;
  overflow: hidden;
}

.store-name {
  font-size: 30rpx;
  font-weight: 600;
  color: #fff;
  margin-bottom: 8rpx;
}

.store-meta {
  display: flex;
  align-items: center;
  font-size: 22rpx;
  color: rgba(255, 255, 255, 0.7);
}

.meta-distance {
  flex-shrink: 0;
}

.meta-divider {
  margin: 0 12rpx;
}

.meta-address {
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.store-arrow {
  display: flex;
  align-items: center;
  margin-left: 16rpx;
  color: rgba(255, 255, 255, 0.8);
  font-size: 24rpx;
  flex-shrink: 0;
}

.arrow-icon {
  font-size: 32rpx;
  margin-left: 4rpx;
}
</style>
