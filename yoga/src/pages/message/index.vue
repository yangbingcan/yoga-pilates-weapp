<!-- @file 消息通知页 - 展示消息列表，支持类型筛选 -->
<template>
  <view class="page-message">
    <!-- 筛选标签 -->
    <view class="filter-bar">
      <view class="filter-item" v-for="item in filters" :key="item.type" :class="{ active: currentFilter === item.type }" @click="switchFilter(item.type)">{{ item.name }}</view>
    </view>

    <!-- 消息列表 -->
    <view class="message-list" v-if="messageList.length">
      <view class="message-card" v-for="item in messageList" :key="item.id" :class="{ unread: !item.is_read }" @click="handleRead(item)">
        <view class="message-icon" :class="'icon-' + item.type">{{ item.icon }}</view>
        <view class="message-content">
          <view class="message-header">
            <text class="message-title">{{ item.title }}</text>
            <view class="unread-dot" v-if="!item.is_read"></view>
          </view>
          <text class="message-text">{{ item.content }}</text>
          <view class="message-meta">
            <text class="meta-type">{{ item.type_text }}</text>
            <text class="meta-date">{{ item.date }}</text>
          </view>
        </view>
      </view>
    </view>
    <view class="empty-state" v-else>
      <text class="empty-icon">📭</text>
      <text class="empty-text">暂无消息</text>
    </view>
    <view class="bottom-space"></view>
  </view>
</template>

<script>
import { getMessageList } from '@/api/mock/message'

export default {
  data() {
    return {
      messageList: [],
      currentFilter: 1,
      filters: [
        { type: 1, name: '全部' },
        { type: 2, name: '课程提醒' },
        { type: 3, name: '活动通知' },
        { type: 4, name: '系统公告' },
      ],
    }
  },
  onShow() {
    this.loadMessages()
  },
  methods: {
    async loadMessages() {
      this.messageList = await getMessageList(this.currentFilter)
    },
    switchFilter(type) {
      this.currentFilter = type
      this.loadMessages()
    },
    handleRead(item) {
      item.is_read = true
    },
  },
}
</script>

<style lang="scss" scoped>
.page-message { background: #F8F6F3; min-height: 100vh; }

.filter-bar { display: flex; background: #fff; padding: 16rpx 32rpx; gap: 16rpx; margin-bottom: 16rpx; }
.filter-item { padding: 10rpx 32rpx; border-radius: 24rpx; font-size: 26rpx; color: #666; background: #F8F6F3; transition: all 0.2s;
  &.active { background: #6B8E7F; color: #fff; font-weight: 500; }
}

.message-list { padding: 0 32rpx; }
.message-card { display: flex; gap: 20rpx; background: #fff; border-radius: 20rpx; padding: 28rpx; margin-bottom: 16rpx; box-shadow: 0 2rpx 12rpx rgba(0,0,0,0.04); transition: all 0.2s;
  &.unread { border-left: 6rpx solid #6B8E7F; }
}
.message-icon { width: 80rpx; height: 80rpx; border-radius: 20rpx; background: #F8F6F3; display: flex; align-items: center; justify-content: center; font-size: 40rpx; flex-shrink: 0;
  &.icon-2 { background: rgba(107,142,127,0.08); }
  &.icon-3 { background: rgba(196,149,108,0.08); }
  &.icon-4 { background: rgba(232,168,56,0.08); }
}
.message-content { flex: 1; display: flex; flex-direction: column; overflow: hidden; }
.message-header { display: flex; align-items: center; gap: 12rpx; margin-bottom: 8rpx; }
.message-title { font-size: 28rpx; font-weight: 600; color: #2D2D2D; }
.unread-dot { width: 12rpx; height: 12rpx; border-radius: 50%; background: #D96B6B; flex-shrink: 0; }
.message-text { font-size: 24rpx; color: #999; line-height: 1.5; margin-bottom: 12rpx; overflow: hidden; text-overflow: ellipsis; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
.message-meta { display: flex; justify-content: space-between; align-items: center; }
.meta-type { font-size: 22rpx; color: #6B8E7F; background: rgba(107,142,127,0.08); padding: 4rpx 16rpx; border-radius: 12rpx; }
.meta-date { font-size: 22rpx; color: #ccc; }

.empty-state { display: flex; flex-direction: column; align-items: center; padding: 120rpx 0; .empty-icon { font-size: 80rpx; margin-bottom: 20rpx; } .empty-text { font-size: 28rpx; color: #999; } }
.bottom-space { height: 40rpx; }
</style>
