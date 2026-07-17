<!-- @file 教练卡片组件 - 通用教练展示卡片 -->
<template>
  <view class="coach-card" @click="handleClick">
    <view class="coach-avatar" :class="'bg-' + ((coachIdNum % 4) + 1)">
      <text class="avatar-text">{{ coach.name ? coach.name.charAt(0) : '' }}</text>
    </view>
    <view class="coach-info">
      <view class="info-top">
        <text class="coach-name">{{ coach.name }}</text>
        <view class="coach-position" v-if="coach.position">{{ coach.position }}</view>
      </view>
      <view class="coach-tags" v-if="coach.specialty && coach.specialty.length">
        <text class="tag" v-for="(s, i) in coach.specialty.slice(0, 2)" :key="i">{{ s }}</text>
      </view>
    </view>
    <text class="coach-arrow" v-if="showArrow">›</text>
  </view>
</template>

<script>
export default {
  name: 'CoachCard',
  props: {
    coach: { type: Object, default: () => ({}) },
    showArrow: { type: Boolean, default: true },
  },
  computed: {
    coachIdNum() {
      return (this.coach.id || 0)
    },
  },
  methods: {
    handleClick() { this.$emit('click', this.coach) },
  },
}
</script>

<style lang="scss" scoped>
.coach-card { display: flex; align-items: center; background: #fff; border-radius: 20rpx; padding: 28rpx; box-shadow: 0 2rpx 12rpx rgba(0,0,0,0.04); }
.coach-avatar { width: 120rpx; height: 120rpx; border-radius: 50%; flex-shrink: 0; border: 4rpx solid #F8F6F3; display: flex; align-items: center; justify-content: center; }
.avatar-text { font-size: 48rpx; font-weight: 600; color: #fff; }
.bg-1 { background: linear-gradient(135deg, #6B8E7F, #5A7A6B); }
.bg-2 { background: linear-gradient(135deg, #C4956C, #B08050); }
.bg-3 { background: linear-gradient(135deg, #8B7AB5, #75649F); }
.bg-4 { background: linear-gradient(135deg, #5BA882, #4A8E6F); }
.coach-info { flex: 1; margin-left: 24rpx; overflow: hidden; }
.info-top { display: flex; align-items: center; gap: 12rpx; margin-bottom: 8rpx; }
.coach-name { font-size: 32rpx; font-weight: 600; color: #2D2D2D; }
.coach-position { font-size: 22rpx; color: #6B8E7F; background: rgba(107,142,127,0.08); padding: 4rpx 12rpx; border-radius: 8rpx; }
.coach-tags { display: flex; gap: 12rpx; }
.tag { font-size: 20rpx; color: #C4956C; background: rgba(196,149,108,0.1); padding: 4rpx 12rpx; border-radius: 8rpx; }
.coach-arrow { font-size: 36rpx; color: #ccc; flex-shrink: 0; }
</style>
