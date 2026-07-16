<template>
  <view class="page-placeholder">
    <view class="placeholder-card">
      <text class="placeholder-icon">👩‍🏫</text>
      <text class="placeholder-title">教练详情</text>
      <text class="placeholder-desc">此页面正在开发中，敬请期待</text>
    </view>
  </view>
</template>
<script>
export default { data() { return {} } }
</script>
<style lang="scss" scoped>
.page-placeholder { display: flex; align-items: center; justify-content: center; min-height: 100vh; background: #F8F6F3; }
.placeholder-card { display: flex; flex-direction: column; align-items: center; padding: 60rpx; }
.placeholder-icon { font-size: 80rpx; margin-bottom: 24rpx; }
.placeholder-title { font-size: 36rpx; font-weight: 600; color: #2D2D2D; margin-bottom: 12rpx; }
.placeholder-desc { font-size: 26rpx; color: #999; }
</style>
