<!-- @file 标签组件 - 通用标签/徽章 -->
<template>
  <view class="tag" :class="['tag-' + type]" :style="{ fontSize: size + 'rpx', padding: padding }">
    <slot>{{ text }}</slot>
  </view>
</template>

<script>
export default {
  name: 'Tag',
  props: {
    text: { type: String, default: '' },
    type: { type: String, default: 'primary' }, // primary/accent/success/warning/danger/default
    size: { type: [Number, String], default: 22 },
    padding: { type: String, default: '4rpx 16rpx' },
  },
}
</script>

<style lang="scss" scoped>
.tag { display: inline-flex; align-items: center; border-radius: 12rpx; line-height: 1.5; }
.tag-primary { background: rgba(107,142,127,0.1); color: #6B8E7F; }
.tag-accent { background: rgba(196,149,108,0.1); color: #C4956C; }
.tag-success { background: rgba(91,168,130,0.1); color: #5BA882; }
.tag-warning { background: rgba(232,168,56,0.1); color: #E8A838; }
.tag-danger { background: rgba(217,107,107,0.1); color: #D96B6B; }
.tag-default { background: #F8F6F3; color: #999; }
</style>
