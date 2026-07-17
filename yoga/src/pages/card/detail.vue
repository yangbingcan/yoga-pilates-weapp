<!-- @file 会员卡详情页 - 展示卡信息、权益、使用记录 -->
<template>
  <view class="page-card-detail">
    <!-- 卡片视觉 -->
    <view class="card-visual" :class="'card-type-' + cardType">
      <view class="card-top">
        <text class="card-name">{{ card.name }}</text>
        <text class="card-type-badge">{{ cardTypeName }}</text>
      </view>
      <view class="card-mid">
        <view class="card-price">
          <text class="price-symbol">¥</text>
          <text class="price-num">{{ card.current_price }}</text>
          <text class="price-original" v-if="card.original_price > card.current_price">¥{{ card.original_price }}</text>
        </view>
      </view>
      <view class="card-bottom">
        <text class="card-info">{{ card.number }}次 · {{ card.end_time }}天有效 · 每次{{ card.duration }}分钟</text>
      </view>
    </view>

    <!-- 权益说明 -->
    <view class="section-card">
      <view class="section-title">权益说明</view>
      <view class="benefits-list">
        <view class="benefit-item">
          <text class="benefit-icon">✅</text>
          <text class="benefit-text">{{ card.description || '适用所有对应类型课程' }}</text>
        </view>
        <view class="benefit-item">
          <text class="benefit-icon">✅</text>
          <text class="benefit-text">有效期内不限次数使用（不超过总次数）</text>
        </view>
        <view class="benefit-item">
          <text class="benefit-icon">✅</text>
          <text class="benefit-text">支持团课/私教课预约</text>
        </view>
        <view class="benefit-item">
          <text class="benefit-icon">⚠️</text>
          <text class="benefit-text">过期未使用次数不予退还</text>
        </view>
      </view>
    </view>

    <!-- 购买须知 -->
    <view class="section-card">
      <view class="section-title">购买须知</view>
      <view class="tips-list">
        <text class="tips-item">· 购买后立即生效，可在「我的-会员卡课」中查看</text>
        <text class="tips-item">· 有效期自购买日起算，不可暂停或延长</text>
        <text class="tips-item">· 如需退卡，请在购买后7天内且未使用情况下申请</text>
        <text class="tips-item">· 最终解释权归门店所有</text>
      </view>
    </view>

    <!-- 底部购买栏 -->
    <view class="bottom-bar safe-bottom">
      <view class="bar-left">
        <text class="bar-price">¥{{ card.current_price }}</text>
        <text class="bar-original" v-if="card.original_price > card.current_price">¥{{ card.original_price }}</text>
      </view>
      <view class="bar-btn" @click="handleBuy">立即购买</view>
    </view>
  </view>
</template>

<script>
import { getHomeCardList } from '@/api/mock/card'

export default {
  data() {
    return {
      cardId: '',
      card: {},
      cardType: 1,
    }
  },
  computed: {
    cardTypeName() {
      const types = { 1: '团课卡', 2: '私教卡', 3: '储值卡', 4: '体验卡' }
      return types[this.cardType] || '会员卡'
    },
  },
  onLoad(options) {
    this.cardId = options.id
    this.loadDetail()
  },
  methods: {
    async loadDetail() {
      const list = await getHomeCardList()
      this.card = list.find(c => c.card_id == this.cardId) || list[0]
    },
    handleBuy() {
      uni.showModal({
        title: '确认购买',
        content: `购买「${this.card.name}」¥${this.card.current_price}？`,
        success: (res) => {
          if (res.confirm) {
            uni.showToast({ title: '购买成功（Mock）', icon: 'success' })
          }
        },
      })
    },
  },
}
</script>

<style lang="scss" scoped>
.page-card-detail { background: #F8F6F3; min-height: 100vh; padding-bottom: 140rpx; }

.card-visual { margin: 32rpx; border-radius: 24rpx; padding: 40rpx; background: linear-gradient(135deg, #6B8E7F 0%, #5A7A6B 100%); box-shadow: 0 8rpx 40rpx rgba(107,142,127,0.3); }
.card-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 40rpx; }
.card-name { font-size: 34rpx; font-weight: 600; color: #fff; }
.card-type-badge { font-size: 22rpx; color: rgba(255,255,255,0.8); background: rgba(255,255,255,0.15); padding: 6rpx 20rpx; border-radius: 20rpx; }
.card-mid { margin-bottom: 40rpx; }
.card-price { display: flex; align-items: baseline; gap: 8rpx; }
.price-symbol { font-size: 28rpx; color: #fff; }
.price-num { font-size: 56rpx; font-weight: 600; color: #fff; }
.price-original { font-size: 24rpx; color: rgba(255,255,255,0.5); text-decoration: line-through; margin-left: 12rpx; }
.card-bottom { padding-top: 24rpx; border-top: 2rpx solid rgba(255,255,255,0.15); }
.card-info { font-size: 24rpx; color: rgba(255,255,255,0.7); }

.section-card { margin: 0 32rpx 24rpx; background: #fff; border-radius: 20rpx; padding: 32rpx; box-shadow: 0 2rpx 12rpx rgba(0,0,0,0.04); }
.section-title { font-size: 30rpx; font-weight: 600; color: #2D2D2D; margin-bottom: 24rpx; }
.benefits-list { display: flex; flex-direction: column; gap: 16rpx; }
.benefit-item { display: flex; align-items: flex-start; gap: 12rpx; }
.benefit-icon { font-size: 28rpx; flex-shrink: 0; }
.benefit-text { font-size: 26rpx; color: #666; line-height: 1.6; }
.tips-list { display: flex; flex-direction: column; gap: 12rpx; }
.tips-item { font-size: 24rpx; color: #999; line-height: 1.6; }

.bottom-bar { position: fixed; bottom: 0; left: 0; right: 0; display: flex; align-items: center; justify-content: space-between; background: #fff; padding: 20rpx 32rpx; box-shadow: 0 -4rpx 20rpx rgba(0,0,0,0.06); z-index: 10; }
.bar-left { display: flex; align-items: baseline; gap: 12rpx; }
.bar-price { font-size: 40rpx; font-weight: 600; color: #C4956C; }
.bar-original { font-size: 24rpx; color: #ccc; text-decoration: line-through; }
.bar-btn { padding: 20rpx 64rpx; border-radius: 40rpx; font-size: 30rpx; font-weight: 500; background: #6B8E7F; color: #fff; &:active { opacity: 0.85; } }
</style>
