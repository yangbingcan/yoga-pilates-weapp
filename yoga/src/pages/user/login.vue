<template>
  <view class="page-login">
    <view class="login-header">
      <view class="logo">🧘</view>
      <text class="app-name">静瑜伽</text>
      <text class="app-desc">专注瑜伽与普拉提教学</text>
    </view>
    <view class="login-body">
      <button class="btn-wechat" open-type="getUserInfo" @click="handleLogin">微信一键登录</button>
      <text class="login-tip">登录即表示同意《用户协议》和《隐私政策》</text>
    </view>
  </view>
</template>
<script>
export default {
  methods: {
    handleLogin() {
      uni.showToast({ title: '登录功能开发中', icon: 'none' })
    },
  },
}
</script>
<style lang="scss" scoped>
.page-login { display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 100vh; background: linear-gradient(180deg, #F8F6F3 0%, #E8F0EA 100%); }
.login-header { display: flex; flex-direction: column; align-items: center; margin-bottom: 80rpx; }
.logo { font-size: 120rpx; margin-bottom: 24rpx; }
.app-name { font-size: 44rpx; font-weight: 600; color: #6B8E7F; margin-bottom: 8rpx; }
.app-desc { font-size: 26rpx; color: #999; }
.login-body { width: 100%; padding: 0 64rpx; display: flex; flex-direction: column; align-items: center; }
.btn-wechat { width: 100%; height: 88rpx; line-height: 88rpx; background: #6B8E7F; color: #fff; border-radius: 44rpx; font-size: 32rpx; font-weight: 500; text-align: center; }
.login-tip { font-size: 22rpx; color: #ccc; margin-top: 24rpx; }
</style>
