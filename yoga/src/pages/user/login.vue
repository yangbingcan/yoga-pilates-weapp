<!-- @file 登录页 - 微信授权登录 -->
<template>
  <view class="page-login">
    <view class="login-header">
      <view class="logo">🧘</view>
      <text class="app-name">静瑜伽</text>
      <text class="app-desc">专注瑜伽与普拉提教学</text>
    </view>
    <view class="login-body">
      <button class="btn-wechat" :loading="loading" @click="handleLogin">微信一键登录</button>
      <view class="agreement">
        <view class="check-box" :class="{ checked: agreed }" @click="agreed = !agreed">
          <text v-if="agreed">✓</text>
        </view>
        <text class="agree-text" @click="agreed = !agreed">我已阅读并同意</text>
        <text class="agree-link">《用户协议》</text>
        <text class="agree-text">和</text>
        <text class="agree-link">《隐私政策》</text>
      </view>
    </view>
  </view>
</template>

<script>
import { login } from '@/api/mock/user'
import { useUserStore } from '@/store/user'
import { setToken } from '@/utils/auth'

export default {
  data() {
    return {
      loading: false,
      agreed: false,
    }
  },
  methods: {
    async handleLogin() {
      if (!this.agreed) {
        uni.showToast({ title: '请先同意用户协议和隐私政策', icon: 'none' })
        return
      }
      this.loading = true
      try {
        const result = await login('mock_code')
        const userStore = useUserStore()
        userStore.setUserInfo({
          nickname: result.nickname,
          avatar: result.avatar,
          phone: result.phone,
          token: result.token,
          openid: result.openid,
        })
        setToken(result.token)
        uni.showToast({ title: '登录成功', icon: 'success' })
        setTimeout(() => {
          const pages = getCurrentPages()
          if (pages.length > 1) {
            uni.navigateBack()
          } else {
            uni.switchTab({ url: '/pages/index/index' })
          }
        }, 1500)
      } catch (e) {
        uni.showToast({ title: '登录失败，请重试', icon: 'none' })
      } finally {
        this.loading = false
      }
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
.btn-wechat { width: 100%; height: 88rpx; line-height: 88rpx; background: #6B8E7F; color: #fff; border-radius: 44rpx; font-size: 32rpx; font-weight: 500; text-align: center; border: none; }
.agreement { display: flex; align-items: center; flex-wrap: wrap; justify-content: center; margin-top: 32rpx; }
.check-box { width: 32rpx; height: 32rpx; border: 2rpx solid #ccc; border-radius: 8rpx; display: flex; align-items: center; justify-content: center; font-size: 24rpx; color: #fff; margin-right: 8rpx; &.checked { background: #6B8E7F; border-color: #6B8E7F; } }
.agree-text { font-size: 24rpx; color: #999; }
.agree-link { font-size: 24rpx; color: #6B8E7F; }
</style>
