<!-- @file 加载组件 - 通用加载动画 -->
<template>
  <view class="loading-spinner" :class="{ fullscreen }">
    <view class="spinner"></view>
    <text class="loading-text" v-if="text">{{ text }}</text>
  </view>
</template>

<script>
export default {
  name: 'LoadingSpinner',
  props: {
    text: { type: String, default: '加载中...' },
    fullscreen: { type: Boolean, default: false },
  },
}
</script>

<style lang="scss" scoped>
.loading-spinner { display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 60rpx 0;
  &.fullscreen { position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(255,255,255,0.8); z-index: 999; }
}
.spinner { width: 48rpx; height: 48rpx; border: 4rpx solid #F0F0EC; border-top-color: #6B8E7F; border-radius: 50%; animation: spin 0.8s linear infinite; margin-bottom: 16rpx; }
.loading-text { font-size: 26rpx; color: #999; }
@keyframes spin { to { transform: rotate(360deg); } }
</style>
