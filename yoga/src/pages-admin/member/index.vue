<!-- @file B端会员管理 - 展示会员列表，支持搜索、查看详情 -->
<template>
  <view class="page-member">
    <!-- 搜索栏 -->
    <view class="search-bar">
      <text class="search-icon">🔍</text>
      <input class="search-input" v-model="keyword" placeholder="搜索会员姓名/手机号" confirm-type="search" @confirm="handleSearch" />
    </view>

    <!-- 会员列表 -->
    <view class="member-list" v-if="memberList.length">
      <view class="member-card" v-for="item in memberList" :key="item.member_id" @click="handleViewDetail(item)">
        <view class="member-avatar" :class="'bg-' + ((item.member_id % 4) + 1)">
          <text class="avatar-text">{{ item.name ? item.name.charAt(0) : '' }}</text>
        </view>
        <view class="member-info">
          <view class="info-top">
            <text class="member-name">{{ item.name }}</text>
            <view class="member-level">{{ item.level }}</view>
          </view>
          <text class="member-phone">{{ item.phone }}</text>
          <view class="member-meta">
            <text class="meta-card">💳 {{ item.card_name }}</text>
            <text class="meta-remaining">余{{ item.remaining }}次</text>
          </view>
        </view>
        <view class="member-status" :class="'status-' + item.status">{{ item.status_text }}</view>
      </view>
    </view>
    <view class="empty-state" v-else>
      <text class="empty-icon">👥</text>
      <text class="empty-text">暂无会员数据</text>
    </view>
    <view class="bottom-space"></view>
  </view>
</template>

<script>
import { getMemberList } from '@/api/mock/admin'

export default {
  data() {
    return {
      keyword: '',
      memberList: [],
    }
  },
  onShow() { this.loadMembers() },
  methods: {
    async loadMembers() { this.memberList = await getMemberList(this.keyword) },
    handleSearch() { this.loadMembers() },
    handleViewDetail(item) { uni.showToast({ title: '会员详情（Mock）', icon: 'none' }) },
  },
}
</script>

<style lang="scss" scoped>
.page-member { background: #F8F6F3; min-height: 100vh; }

.search-bar { display: flex; align-items: center; background: #fff; margin: 24rpx 32rpx; border-radius: 40rpx; padding: 16rpx 28rpx; box-shadow: 0 2rpx 12rpx rgba(0,0,0,0.04); }
.search-icon { font-size: 28rpx; margin-right: 12rpx; }
.search-input { flex: 1; font-size: 28rpx; color: #333; }

.member-list { padding: 0 32rpx; }
.member-card { display: flex; align-items: center; background: #fff; border-radius: 20rpx; padding: 24rpx; margin-bottom: 16rpx; box-shadow: 0 2rpx 12rpx rgba(0,0,0,0.04); }
.member-avatar { width: 96rpx; height: 96rpx; border-radius: 50%; flex-shrink: 0; display: flex; align-items: center; justify-content: center; }
.avatar-text { font-size: 36rpx; font-weight: 600; color: #fff; }
.bg-1 { background: linear-gradient(135deg, #6B8E7F, #5A7A6B); }
.bg-2 { background: linear-gradient(135deg, #C4956C, #B08050); }
.bg-3 { background: linear-gradient(135deg, #8B7AB5, #75649F); }
.bg-4 { background: linear-gradient(135deg, #5BA882, #4A8E6F); }
.member-info { flex: 1; margin-left: 20rpx; overflow: hidden; }
.info-top { display: flex; align-items: center; gap: 12rpx; margin-bottom: 4rpx; }
.member-name { font-size: 30rpx; font-weight: 600; color: #2D2D2D; }
.member-level { font-size: 20rpx; color: #C4956C; background: rgba(196,149,108,0.1); padding: 4rpx 12rpx; border-radius: 8rpx; }
.member-phone { font-size: 24rpx; color: #999; display: block; margin-bottom: 8rpx; }
.member-meta { display: flex; gap: 16rpx; }
.meta-card { font-size: 22rpx; color: #666; }
.meta-remaining { font-size: 22rpx; color: #6B8E7F; }
.member-status { font-size: 22rpx; padding: 6rpx 16rpx; border-radius: 12rpx; flex-shrink: 0;
  &.status-1 { background: rgba(91,168,130,0.1); color: #5BA882; }
  &.status-2 { background: rgba(232,168,56,0.1); color: #E8A838; }
  &.status-3 { background: rgba(217,107,107,0.1); color: #D96B6B; }
}

.empty-state { display: flex; flex-direction: column; align-items: center; padding: 120rpx 0; .empty-icon { font-size: 80rpx; margin-bottom: 20rpx; } .empty-text { font-size: 28rpx; color: #999; } }
.bottom-space { height: 40rpx; }
</style>
