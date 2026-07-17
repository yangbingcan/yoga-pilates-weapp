<!-- @file 空状态组件 - 通用空数据占位 -->
<template>
  <view class="empty-state">
    <text class="empty-icon">{{ icon }}</text>
    <text class="empty-text">{{ text }}</text>
    <view class="empty-btn" v-if="btnText" @click="handleClick">{{ btnText }}</view>
  </view>
</template>

<script>
export default {
  name: 'EmptyState',
  props: {
    icon: { type: String, default: '📭' },
    text: { type: String, default: '暂无数据' },
    btnText: { type: String, default: '' },
  },
  methods: {
    handleClick() { this.$emit('click') },
  },
}
</script>

<style lang="scss" scoped>
.empty-state { display: flex; flex-direction: column; align-items: center; padding: 120rpx 0; }
.empty-icon { font-size: 80rpx; margin-bottom: 20rpx; }
.empty-text { font-size: 28rpx; color: #999; }
.empty-btn { margin-top: 32rpx; padding: 16rpx 48rpx; border-radius: 40rpx; background: #6B8E7F; color: #fff; font-size: 26rpx; }
</style>
