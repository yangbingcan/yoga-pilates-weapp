<template>
  <view class="section-box">
    <view class="section-header" v-if="title || $slots.title">
      <view class="section-title">
        <slot name="title">{{ title }}</slot>
      </view>
      <view class="section-more" v-if="more" @click="handleMore">
        <text>{{ moreText }}</text>
        <text class="arrow">›</text>
      </view>
    </view>
    <view class="section-body">
      <slot />
    </view>
  </view>
</template>

<script>
export default {
  name: 'Box',
  props: {
    title: {
      type: String,
      default: '',
    },
    more: {
      type: Boolean,
      default: false,
    },
    moreText: {
      type: String,
      default: '查看更多',
    },
    to: {
      type: String,
      default: '',
    },
  },
  methods: {
    handleMore() {
      if (this.to) {
        uni.navigateTo({ url: this.to })
      }
      this.$emit('more')
    },
  },
}
</script>

<style lang="scss" scoped>
.section-box {
  background: #fff;
  border-radius: 24rpx;
  padding: 32rpx;
  margin-bottom: 24rpx;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.04);
}

.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24rpx;
}

.section-title {
  font-size: 34rpx;
  font-weight: 600;
  color: #2D2D2D;
}

.section-more {
  display: flex;
  align-items: center;
  font-size: 24rpx;
  color: #999;

  .arrow {
    margin-left: 4rpx;
    font-size: 28rpx;
  }
}
</style>
