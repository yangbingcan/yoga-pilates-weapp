<!-- @file 会员卡列表页 - 上方"我的会员卡"（已购），下方"购卡中心"（可购买） -->
<template>
  <view class="page-card-list">
    <!-- 我的会员卡 -->
    <view class="section-header">
      <text class="section-title">我的会员卡</text>
    </view>
    <view class="my-card-list" v-if="myCards.length">
      <MemberCardItem v-for="item in myCards" :key="item.card_id" :card="item" @click="handleViewMyCard(item)" />
    </view>
    <view class="empty-my-cards" v-else>
      <text class="empty-text">暂无会员卡，快去购买吧～</text>
    </view>

    <!-- 购卡中心 -->
    <view class="section-header" style="margin-top: 32rpx;">
      <text class="section-title">购卡中心</text>
    </view>
    <view class="card-types">
      <view class="type-item" v-for="t in cardTypes" :key="t.type" :class="{active: currentType === t.type}" @click="switchType(t.type)">{{ t.title }}</view>
    </view>
    <view class="card-list">
      <view class="card-item" v-for="item in filteredCardList" :key="item.card_id" @click="handleViewCard(item)">
        <view class="card-thumb" :class="'thumb-bg-' + ((item.card_id % 4) + 1)"><text class="thumb-emoji">{{ cardEmoji(item.card_id) }}</text></view>
        <view class="card-content">
          <text class="card-name">{{ item.name }}</text>
          <text class="card-desc">{{ item.description }}</text>
          <view class="card-price">
            <text class="price-current">¥{{ item.current_price }}</text>
            <text class="price-original" v-if="item.original_price > item.current_price">¥{{ item.original_price }}</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import { getCardList, getCardTypes } from '@/api/mock/card'
import { getMyCards } from '@/api/mock/user'
import MemberCardItem from '@/components/business/MemberCardItem.vue'

export default {
  components: { MemberCardItem },
  data() {
    return {
      myCards: [],
      cardList: [],
      cardTypes: [],
      currentType: '1',
    }
  },
  computed: {
    filteredCardList() {
      if (this.currentType === '1') return this.cardList.filter(c => c.type === 1)
      return this.cardList.filter(c => c.type == this.currentType)
    },
  },
  onShow() { this.loadData() },
  methods: {
    cardEmoji(id) {
      const emojis = ['🧘', '💪', '🌿', '🔥', '⚡']
      return emojis[id % emojis.length]
    },
    async loadData() {
      const [myCards, cards, types] = await Promise.all([getMyCards(), getCardList(), getCardTypes()])
      this.myCards = myCards
      this.cardList = cards
      this.cardTypes = types
    },
    switchType(type) { this.currentType = type },
    handleViewMyCard(item) {
      uni.navigateTo({ url: '/pages/card/detail?id=' + item.card_id + '&mode=my' })
    },
    handleViewCard(item) {
      uni.navigateTo({ url: '/pages/card/detail?id=' + item.card_id })
    },
  },
}
</script>

<style lang="scss" scoped>
.page-card-list { padding: 24rpx 32rpx; background: #F8F6F3; min-height: 100vh; }

.section-header { margin-bottom: 20rpx; }
.section-title { font-size: 32rpx; font-weight: 600; color: #2D2D2D; }

.my-card-list { margin-bottom: 16rpx; }
.empty-my-cards { background: #fff; border-radius: 20rpx; padding: 48rpx; text-align: center; margin-bottom: 16rpx; .empty-text { font-size: 26rpx; color: #999; } }

.card-types { display: flex; gap: 16rpx; margin-bottom: 24rpx; overflow-x: auto; white-space: nowrap; }
.type-item { padding: 10rpx 32rpx; border-radius: 24rpx; font-size: 26rpx; color: #666; background: #fff; flex-shrink: 0; &.active { background: #6B8E7F; color: #fff; } }

.card-list { display: flex; flex-direction: column; gap: 20rpx; }
.card-item { display: flex; background: #fff; border-radius: 20rpx; overflow: hidden; box-shadow: 0 2rpx 12rpx rgba(0,0,0,0.04); }
.card-thumb { width: 200rpx; height: 160rpx; flex-shrink: 0; display: flex; align-items: center; justify-content: center; }
.thumb-emoji { font-size: 56rpx; }
.thumb-bg-1 { background: linear-gradient(135deg, #E8F0EA, #D4E5D9); }
.thumb-bg-2 { background: linear-gradient(135deg, #F5E6D8, #E8D0B8); }
.thumb-bg-3 { background: linear-gradient(135deg, #E0EAF6, #C8D8EB); }
.thumb-bg-4 { background: linear-gradient(135deg, #F0E6F5, #DCC8EB); }
.card-content { flex: 1; padding: 24rpx; display: flex; flex-direction: column; justify-content: space-between; }
.card-name { font-size: 30rpx; font-weight: 600; color: #2D2D2D; }
.card-desc { font-size: 22rpx; color: #999; margin: 8rpx 0; }
.card-price { display: flex; align-items: baseline; gap: 12rpx; }
.price-current { font-size: 34rpx; font-weight: 600; color: #C4956C; }
.price-original { font-size: 22rpx; color: #ccc; text-decoration: line-through; }
</style>
