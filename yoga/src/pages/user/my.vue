<template>
  <view class="page-user">
    <view class="user-header">
      <view class="user-profile" @click="handleEditProfile">
        <view class="user-avatar">
          <image :src="userInfo.avatar" mode="aspectFill" v-if="userInfo.avatar" @error="onAvatarError" />
          <view class="avatar-placeholder" v-else>👤</view>
        </view>
        <view class="user-info">
          <text class="user-name">{{ userInfo.nickname || '点击登录' }}</text>
          <text class="user-phone" v-if="userInfo.phone">{{ userInfo.phone }}</text>
        </view>
        <text class="edit-icon">✏️</text>
      </view>
      <view class="user-stats">
        <view class="stat-item"><text class="stat-num">{{ statistics.total_classes || 0 }}</text><text class="stat-label">总课程</text></view>
        <view class="stat-divider"></view>
        <view class="stat-item"><text class="stat-num">{{ statistics.total_hours || 0 }}</text><text class="stat-label">总时长(h)</text></view>
        <view class="stat-divider"></view>
        <view class="stat-item"><text class="stat-num">{{ statistics.consecutive_days || 0 }}</text><text class="stat-label">连续打卡</text></view>
      </view>
    </view>

    <view class="balance-card" @click="handleRecharge">
      <view class="balance-left"><text class="balance-label">账户余额</text><text class="balance-num">¥{{ userInfo.balance || '0.00' }}</text></view>
      <view class="balance-btn">充值</view>
    </view>

    <view class="menu-section">
      <view class="menu-title">我的权益</view>
      <view class="menu-grid">
        <view class="menu-item" v-for="item in rightsMenus" :key="item.name" @click="handleMenu(item)">
          <view class="menu-icon">{{ item.icon }}</view><text class="menu-text">{{ item.name }}</text>
        </view>
      </view>
    </view>

    <view class="menu-section">
      <view class="menu-title">个人数据</view>
      <view class="menu-grid">
        <view class="menu-item" v-for="item in dataMenus" :key="item.name" @click="handleMenu(item)">
          <view class="menu-icon">{{ item.icon }}</view><text class="menu-text">{{ item.name }}</text>
        </view>
      </view>
    </view>

    <view class="menu-section">
      <view class="menu-title">其他</view>
      <view class="menu-grid">
        <view class="menu-item" v-for="item in otherMenus" :key="item.name" @click="handleMenu(item)">
          <view class="menu-icon">
            {{ item.icon }}
            <view class="menu-badge" v-if="item.badge && unreadCount > 0"></view>
          </view>
          <text class="menu-text">{{ item.name }}</text>
        </view>
      </view>
    </view>
    <view class="bottom-space"></view>
  </view>
</template>

<script>
import { getUserInfo, getUserStatistics, getUnreadCount } from '@/api/mock/user'
export default {
  data() {
    return {
      userInfo: {},
      statistics: {},
      rightsMenus: [
        { name: '会员卡课', icon: '💳', link: '/pages/card/list' },
        { name: '预约记录', icon: '📅', link: '/pages/booked/index' },
        { name: '优惠券', icon: '🎟️', link: '/pages/coupon/list' },
        { name: '我的收藏', icon: '⭐', link: '/pages/favorite/list' },
      ],
      dataMenus: [
        { name: '上课记录', icon: '📊', link: '/pages/record/index' },
        { name: '积分打卡', icon: '🏆', link: '/pages/points/index' },
        { name: '身体数据', icon: '📈', link: '/pages/body-data/index' },
        { name: '活动报名', icon: '🎯', link: '/pages/activity/list' },
      ],
      otherMenus: [
        { name: '消息通知', icon: '📢', link: '/pages/message/index', badge: true },
        { name: '门店信息', icon: '🏠', link: '/pages/store/list' },
        { name: '管理后台', icon: '⚙️', link: '/pages-admin/dashboard/index' },
        { name: '关于我们', icon: 'ℹ️', link: '/pages/about/index' },
      ],
      unreadCount: 0,
    }
  },
  onShow() { this.loadData() },
  methods: {
    async loadData() {
      const [info, stats, unread] = await Promise.all([getUserInfo(), getUserStatistics(), getUnreadCount()])
      this.userInfo = info
      this.statistics = stats
      this.unreadCount = unread.count
    },
    handleEditProfile() { uni.navigateTo({ url: '/pages/user/profile' }) },
    onAvatarError() { this.userInfo.avatar = '' },
    handleRecharge() { uni.showToast({ title: '充值功能开发中', icon: 'none' }) },
    handleMenu(item) {
      if (item.link) uni.navigateTo({ url: item.link })
      else uni.showToast({ title: '功能开发中', icon: 'none' })
    },
  },
}
</script>

<style lang="scss" scoped>
.page-user { background: #F8F6F3; min-height: 100vh; padding-bottom: 120rpx; }
.user-header { background: linear-gradient(135deg, #6B8E7F 0%, #5A7A6B 100%); padding: 40rpx 32rpx 48rpx; border-radius: 0 0 32rpx 32rpx; }
.user-profile { display: flex; align-items: center; margin-bottom: 40rpx; }
.user-avatar { width: 120rpx; height: 120rpx; border-radius: 50%; overflow: hidden; flex-shrink: 0; border: 4rpx solid rgba(255,255,255,0.3); }
.avatar-placeholder { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; font-size: 48rpx; background: rgba(255,255,255,0.2); }
.user-info { flex: 1; margin-left: 24rpx; display: flex; flex-direction: column; }
.user-name { font-size: 36rpx; font-weight: 600; color: #fff; }
.user-phone { font-size: 24rpx; color: rgba(255,255,255,0.7); margin-top: 8rpx; }
.edit-icon { font-size: 32rpx; }
.user-stats { display: flex; align-items: center; justify-content: space-between; background: rgba(255,255,255,0.1); border-radius: 20rpx; padding: 24rpx 0; }
.stat-item { flex: 1; display: flex; flex-direction: column; align-items: center; }
.stat-num { font-size: 40rpx; font-weight: 600; color: #fff; }
.stat-label { font-size: 22rpx; color: rgba(255,255,255,0.7); margin-top: 4rpx; }
.stat-divider { width: 2rpx; height: 60rpx; background: rgba(255,255,255,0.2); }
.balance-card { display: flex; align-items: center; justify-content: space-between; margin: -24rpx 32rpx 24rpx; background: #fff; border-radius: 20rpx; padding: 28rpx 32rpx; box-shadow: 0 4rpx 20rpx rgba(0,0,0,0.06); position: relative; z-index: 1; }
.balance-left { display: flex; flex-direction: column; }
.balance-label { font-size: 24rpx; color: #999; }
.balance-num { font-size: 40rpx; font-weight: 600; color: #C4956C; margin-top: 4rpx; }
.balance-btn { background: #6B8E7F; color: #fff; padding: 14rpx 40rpx; border-radius: 30rpx; font-size: 26rpx; }
.menu-section { margin: 0 32rpx 24rpx; background: #fff; border-radius: 20rpx; padding: 28rpx; box-shadow: 0 2rpx 12rpx rgba(0,0,0,0.04); }
.menu-title { font-size: 30rpx; font-weight: 600; color: #2D2D2D; margin-bottom: 24rpx; }
.menu-grid { display: flex; flex-wrap: wrap; }
.menu-item { width: 25%; display: flex; flex-direction: column; align-items: center; margin-bottom: 24rpx; }
.menu-icon { width: 80rpx; height: 80rpx; border-radius: 20rpx; background: #F8F6F3; display: flex; align-items: center; justify-content: center; font-size: 36rpx; margin-bottom: 12rpx; position: relative; }
.menu-text { font-size: 24rpx; color: #666; }
.menu-badge { position: absolute; top: 6rpx; right: 10rpx; width: 12rpx; height: 12rpx; border-radius: 50%; background: #D96B6B; }
.bottom-space { height: 40rpx; }
</style>
