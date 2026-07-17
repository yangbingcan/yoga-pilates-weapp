<!-- @file 关于我们页 - 品牌介绍、联系方式、版本信息 -->
<template>
  <view class="page-about">
    <view class="about-header">
      <view class="logo">🧘</view>
      <text class="app-name">静瑜伽</text>
      <text class="app-slogan">专注瑜伽与普拉提教学</text>
      <text class="app-version">Version 1.0.0</text>
    </view>

    <view class="section-card">
      <view class="section-title">品牌故事</view>
      <text class="section-text">静瑜伽成立于2018年，是一家专注于瑜伽与普拉提教学的专业工作室。我们拥有国际认证教练团队，致力于为每一位会员提供专业、安全、舒适的运动体验。至今已服务超过5000名会员，帮助他们找到身心的平衡与健康。</text>
    </view>

    <view class="section-card">
      <view class="section-title">联系我们</view>
      <view class="contact-list">
        <view class="contact-item" @click="handleCall">
          <text class="contact-icon">📞</text>
          <view class="contact-info">
            <text class="contact-label">客服电话</text>
            <text class="contact-value">028-88888888</text>
          </view>
          <text class="contact-arrow">›</text>
        </view>
        <view class="contact-item" @click="handleCopyWechat">
          <text class="contact-icon">💬</text>
          <view class="contact-info">
            <text class="contact-label">官方微信</text>
            <text class="contact-value">jingyoga_2018</text>
          </view>
          <text class="contact-arrow">复制</text>
        </view>
        <view class="contact-item" @click="handleViewStore">
          <text class="contact-icon">🏠</text>
          <view class="contact-info">
            <text class="contact-label">门店地址</text>
            <text class="contact-value">成都市武侯区天府大道北段1700号</text>
          </view>
          <text class="contact-arrow">›</text>
        </view>
      </view>
    </view>

    <view class="section-card">
      <view class="section-title">用户协议</view>
      <view class="link-item" @click="handleViewAgreement('user')"><text>用户服务协议</text><text class="link-arrow">›</text></view>
      <view class="link-item" @click="handleViewAgreement('privacy')"><text>隐私政策</text><text class="link-arrow">›</text></view>
      <view class="link-item" @click="handleViewAgreement('refund')"><text>退费政策</text><text class="link-arrow">›</text></view>
    </view>

    <view class="copyright">© 2018-2026 静瑜伽 All Rights Reserved</view>
  </view>
</template>

<script>
export default {
  methods: {
    handleCall() { uni.makePhoneCall({ phoneNumber: '02888888888' }) },
    handleCopyWechat() { uni.setClipboardData({ data: 'jingyoga_2018', success: () => uni.showToast({ title: '已复制', icon: 'success' }) }) },
    handleViewStore() { uni.navigateTo({ url: '/pages/store/list' }) },
    handleViewAgreement(type) { uni.showToast({ title: '协议页面建设中', icon: 'none' }) },
  },
}
</script>

<style lang="scss" scoped>
.page-about { background: #F8F6F3; min-height: 100vh; padding: 24rpx 32rpx; }
.about-header { display: flex; flex-direction: column; align-items: center; padding: 60rpx 0; }
.logo { font-size: 120rpx; margin-bottom: 16rpx; }
.app-name { font-size: 40rpx; font-weight: 600; color: #6B8E7F; }
.app-slogan { font-size: 26rpx; color: #999; margin-top: 8rpx; }
.app-version { font-size: 22rpx; color: #ccc; margin-top: 16rpx; }
.section-card { background: #fff; border-radius: 20rpx; padding: 32rpx; margin-bottom: 24rpx; box-shadow: 0 2rpx 12rpx rgba(0,0,0,0.04); }
.section-title { font-size: 30rpx; font-weight: 600; color: #2D2D2D; margin-bottom: 20rpx; }
.section-text { font-size: 26rpx; color: #666; line-height: 1.8; }
.contact-list { display: flex; flex-direction: column; }
.contact-item { display: flex; align-items: center; padding: 24rpx 0; border-bottom: 2rpx solid #F0F0EC; &:last-child { border-bottom: none; } }
.contact-icon { font-size: 36rpx; flex-shrink: 0; }
.contact-info { flex: 1; margin-left: 20rpx; .contact-label { font-size: 24rpx; color: #999; display: block; } .contact-value { font-size: 28rpx; color: #2D2D2D; margin-top: 4rpx; display: block; } }
.contact-arrow { font-size: 24rpx; color: #ccc; flex-shrink: 0; }
.link-item { display: flex; align-items: center; justify-content: space-between; padding: 24rpx 0; border-bottom: 2rpx solid #F0F0EC; font-size: 28rpx; color: #2D2D2D; &:last-child { border-bottom: none; } }
.link-arrow { color: #ccc; font-size: 32rpx; }
.copyright { text-align: center; font-size: 22rpx; color: #ccc; padding: 40rpx 0; }
</style>
