<template>
  <view class="banner-wrapper">
    <swiper
      class="banner-swiper"
      circular
      autoplay
      :interval="4000"
      :duration="500"
      indicator-dots
      indicator-color="rgba(255,255,255,0.4)"
      indicator-active-color="#ffffff"
    >
      <swiper-item v-for="item in list" :key="item.id" @click="handleClick(item)">
        <view class="banner-item">
          <image :src="item.image" mode="aspectFill" class="banner-image" />
          <view class="banner-overlay">
            <text class="banner-title" v-if="item.title">{{ item.title }}</text>
          </view>
        </view>
      </swiper-item>
    </swiper>
  </view>
</template>

<script>
export default {
  name: 'Banner',
  props: {
    list: {
      type: Array,
      default: () => [],
    },
  },
  methods: {
    handleClick(item) {
      if (item.link) {
        uni.navigateTo({ url: item.link })
      }
    },
  },
}
</script>

<style lang="scss" scoped>
.banner-wrapper {
  width: 100%;
  height: 380rpx;
  border-radius: 24rpx;
  overflow: hidden;
}

.banner-swiper {
  width: 100%;
  height: 100%;
}

.banner-item {
  width: 100%;
  height: 100%;
  position: relative;
}

.banner-image {
  width: 100%;
  height: 100%;
}

.banner-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 40rpx 32rpx 60rpx;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.3));
}

.banner-title {
  color: #fff;
  font-size: 32rpx;
  font-weight: 500;
}
</style>
