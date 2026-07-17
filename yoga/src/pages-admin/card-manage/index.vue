<!-- @file B端卡券管理 - 展示卡种列表，支持上下架管理 -->
<template>
  <view class="page-card-manage">
    <!-- 卡券列表 -->
    <view class="card-list" v-if="cardList.length">
      <view class="card-item" v-for="item in cardList" :key="item.card_id">
        <view class="card-top">
          <view class="card-info">
            <text class="card-name">{{ item.name }}</text>
            <view class="card-tags">
              <text class="card-tag">{{ item.type_text }}</text>
              <text class="card-tag price">¥{{ item.current_price }}</text>
            </view>
          </view>
          <view class="card-status" :class="'status-' + item.status">{{ item.status_text }}</view>
        </view>
        <view class="card-meta">
          <text class="meta-text">{{ item.number }}次 · {{ item.end_time }}天有效</text>
          <text class="meta-original" v-if="item.original_price > item.current_price">原价¥{{ item.original_price }}</text>
        </view>
        <view class="card-stats">
          <view class="stat-item"><text class="stat-num">{{ item.sold_count }}</text><text class="stat-label">已售</text></view>
          <view class="stat-item"><text class="stat-num">{{ item.active_count }}</text><text class="stat-label">在用</text></view>
        </view>
        <view class="card-actions">
          <view class="action-btn edit" @click="handleEdit(item)">编辑</view>
          <view class="action-btn" :class="item.status === 1 ? 'off' : 'on'" @click="handleToggle(item)">
            {{ item.status === 1 ? '下架' : '上架' }}
          </view>
        </view>
      </view>
    </view>
    <view class="empty-state" v-else>
      <text class="empty-icon">💳</text>
      <text class="empty-text">暂无卡券数据</text>
    </view>

    <!-- 新增卡券按钮 -->
    <view class="fab-btn" @click="handleAdd">+</view>
    <view class="bottom-space"></view>
  </view>
</template>

<script>
import { getCardManageList } from '@/api/mock/admin'

export default {
  data() {
    return {
      cardList: [],
    }
  },
  onShow() { this.loadCards() },
  methods: {
    async loadCards() { this.cardList = await getCardManageList() },
    handleAdd() { uni.showToast({ title: '新增卡券（Mock）', icon: 'none' }) },
    handleEdit(item) { uni.showToast({ title: '编辑「' + item.name + '」', icon: 'none' }) },
    handleToggle(item) {
      const action = item.status === 1 ? '下架' : '上架'
      uni.showModal({
        title: '确认' + action,
        content: action + '「' + item.name + '」？',
        success: (res) => {
          if (res.confirm) {
            item.status = item.status === 1 ? 2 : 1
            item.status_text = item.status === 1 ? '上架中' : '已下架'
            uni.showToast({ title: action + '成功', icon: 'success' })
          }
        },
      })
    },
  },
}
</script>

<style lang="scss" scoped>
.page-card-manage { background: #F8F6F3; min-height: 100vh; }

.card-list { padding: 24rpx 32rpx; }
.card-item { background: #fff; border-radius: 20rpx; padding: 28rpx; margin-bottom: 20rpx; box-shadow: 0 2rpx 12rpx rgba(0,0,0,0.04); }
.card-top { display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 16rpx; }
.card-info { flex: 1; }
.card-name { font-size: 30rpx; font-weight: 600; color: #2D2D2D; display: block; margin-bottom: 12rpx; }
.card-tags { display: flex; gap: 12rpx; }
.card-tag { font-size: 22rpx; padding: 4rpx 12rpx; border-radius: 8rpx; background: rgba(196,149,108,0.1); color: #C4956C;
  &.price { background: rgba(107,142,127,0.1); color: #6B8E7F; font-weight: 600; }
}
.card-status { font-size: 22rpx; padding: 6rpx 16rpx; border-radius: 12rpx; flex-shrink: 0;
  &.status-1 { background: rgba(91,168,130,0.1); color: #5BA882; }
  &.status-2 { background: #F8F6F3; color: #999; }
}
.card-meta { display: flex; align-items: center; gap: 16rpx; margin-bottom: 20rpx; padding-bottom: 20rpx; border-bottom: 2rpx solid #F0F0EC; }
.meta-text { font-size: 24rpx; color: #666; }
.meta-original { font-size: 22rpx; color: #ccc; text-decoration: line-through; }
.card-stats { display: flex; gap: 40rpx; margin-bottom: 20rpx; }
.stat-item { display: flex; flex-direction: column; }
.stat-num { font-size: 32rpx; font-weight: 600; color: #6B8E7F; }
.stat-label { font-size: 22rpx; color: #999; }
.card-actions { display: flex; gap: 16rpx; justify-content: flex-end; }
.action-btn { padding: 12rpx 36rpx; border-radius: 30rpx; font-size: 26rpx;
  &.edit { background: rgba(107,142,127,0.1); color: #6B8E7F; }
  &.off { background: rgba(217,107,107,0.1); color: #D96B6B; }
  &.on { background: rgba(91,168,130,0.1); color: #5BA882; }
}

.empty-state { display: flex; flex-direction: column; align-items: center; padding: 120rpx 0; .empty-icon { font-size: 80rpx; margin-bottom: 20rpx; } .empty-text { font-size: 28rpx; color: #999; } }

.fab-btn { position: fixed; right: 40rpx; bottom: 120rpx; width: 100rpx; height: 100rpx; border-radius: 50%; background: #6B8E7F; color: #fff; font-size: 56rpx; display: flex; align-items: center; justify-content: center; box-shadow: 0 8rpx 24rpx rgba(107,142,127,0.4); z-index: 100; }
.bottom-space { height: 40rpx; }
</style>
