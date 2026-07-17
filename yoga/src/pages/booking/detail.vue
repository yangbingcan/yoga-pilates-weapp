<!-- @file 课程详情页 - 展示课程信息、教练、场地、余位，支持预约入口 -->
<template>
  <view class="page-course-detail">
    <!-- 课程封面图 -->
    <view class="course-cover cover-bg">
      <text class="cover-emoji">🧘</text>
      <view class="cover-overlay">
        <view class="cover-tag" :class="'type-' + course.course_type">{{ course.course_type_text || '团课' }}</view>
      </view>
    </view>

    <!-- 课程基本信息 -->
    <view class="info-card">
      <view class="info-title">{{ course.class_name }}</view>
      <view class="info-meta">
        <view class="meta-item">
          <text class="meta-icon">🕐</text>
          <text class="meta-text">{{ course.begin_time }} - {{ course.end_time }}</text>
        </view>
        <view class="meta-item">
          <text class="meta-icon">⏱</text>
          <text class="meta-text">{{ course.duration }}分钟</text>
        </view>
        <view class="meta-item">
          <text class="meta-icon">📍</text>
          <text class="meta-text">{{ course.classroom_name }}</text>
        </view>
      </view>
      <view class="info-level">
        <text class="level-label">难度等级</text>
        <view class="level-badge" :class="'level-' + course.class_level">{{ course.class_level_text }}</view>
      </view>
    </view>

    <!-- 教练信息 -->
    <view class="coach-card" @click="handleViewCoach">
      <view class="coach-avatar coach-avatar-bg">
        <text class="avatar-initial">{{ course.coach_name ? course.coach_name.charAt(0) : '' }}</text>
      </view>
      <view class="coach-info">
        <text class="coach-name">{{ course.coach_name }}</text>
        <text class="coach-desc">点击查看教练详情</text>
      </view>
      <text class="coach-arrow">›</text>
    </view>

    <!-- 课程介绍 -->
    <view class="section-card" v-if="course.description">
      <view class="section-title">课程介绍</view>
      <view class="section-content">{{ course.description }}</view>
    </view>

    <!-- 预约须知 -->
    <view class="section-card" v-if="course.tips">
      <view class="section-title">预约须知</view>
      <view class="section-content tips">{{ course.tips }}</view>
    </view>

    <!-- 底部预约栏 -->
    <view class="bottom-bar safe-bottom">
      <view class="bar-left">
        <text class="bar-status" v-if="course.surplus > 0">余 {{ course.surplus }} 席</text>
        <text class="bar-status full" v-else>已满员</text>
        <text class="bar-price" v-if="course.class_price">¥{{ course.class_price }}</text>
      </view>
      <view
        class="bar-btn"
        :class="{ disabled: course.disabled || course.surplus === 0, booked: course.booked }"
        @click="handleBook"
      >
        <text v-if="course.booked">已预约</text>
        <text v-else-if="course.disabled || course.surplus === 0">已满</text>
        <text v-else>立即预约</text>
      </view>
    </view>
  </view>
</template>

<script>
import { getBookingCourseDetail } from '@/api/mock/booking'

export default {
  data() {
    return {
      courseId: '',
      course: {},
    }
  },
  onLoad(options) {
    this.courseId = options.id
    this.loadDetail()
  },
  methods: {
    async loadDetail() {
      this.course = await getBookingCourseDetail(this.courseId)
    },
    handleViewCoach() {
      uni.navigateTo({ url: '/pages/coach/detail?id=' + this.course.coach_id })
    },
    handleBook() {
      if (this.course.booked) {
        uni.showModal({
          title: '取消预约',
          content: '确定取消此课程预约吗？',
          success: (res) => {
            if (res.confirm) {
              this.course.booked = false
              uni.showToast({ title: '已取消', icon: 'success' })
            }
          },
        })
        return
      }
      if (this.course.disabled || this.course.surplus === 0) return
      uni.navigateTo({ url: '/pages/booking/confirm?id=' + this.courseId })
    },
  },
}
</script>

<style lang="scss" scoped>
.page-course-detail { background: #F8F6F3; min-height: 100vh; padding-bottom: 140rpx; }

.course-cover { width: 100%; height: 400rpx; position: relative; overflow: hidden; display: flex; align-items: center; justify-content: center; }
.cover-bg { background: linear-gradient(135deg, #6B8E7F 0%, #5A7A6B 100%); }
.cover-emoji { font-size: 120rpx; opacity: 0.2; }
.cover-img { width: 100%; height: 100%; }
.cover-overlay { position: absolute; top: 24rpx; left: 24rpx; }
.cover-tag { padding: 8rpx 24rpx; border-radius: 20rpx; font-size: 22rpx; color: #fff;
  &.type-1 { background: rgba(107, 142, 127, 0.9); }
  &.type-2 { background: rgba(196, 149, 108, 0.9); }
  &.type-3 { background: rgba(232, 168, 56, 0.9); }
}

.info-card { margin: -40rpx 32rpx 24rpx; background: #fff; border-radius: 24rpx; padding: 32rpx; position: relative; z-index: 1; box-shadow: 0 4rpx 24rpx rgba(0,0,0,0.06); }
.info-title { font-size: 36rpx; font-weight: 600; color: #2D2D2D; margin-bottom: 24rpx; }
.info-meta { display: flex; flex-wrap: wrap; gap: 24rpx; margin-bottom: 20rpx; }
.meta-item { display: flex; align-items: center; gap: 8rpx; }
.meta-icon { font-size: 28rpx; }
.meta-text { font-size: 26rpx; color: #666; }
.info-level { display: flex; align-items: center; gap: 16rpx; padding-top: 20rpx; border-top: 2rpx solid #F0F0EC; }
.level-label { font-size: 26rpx; color: #999; }
.level-badge { padding: 6rpx 20rpx; border-radius: 12rpx; font-size: 24rpx;
  &.level-1 { background: rgba(91, 168, 130, 0.1); color: #5BA882; }
  &.level-2 { background: rgba(232, 168, 56, 0.1); color: #E8A838; }
  &.level-3 { background: rgba(217, 107, 107, 0.1); color: #D96B6B; }
}

.coach-card { display: flex; align-items: center; margin: 0 32rpx 24rpx; background: #fff; border-radius: 20rpx; padding: 28rpx; box-shadow: 0 2rpx 12rpx rgba(0,0,0,0.04); }
.coach-avatar { width: 96rpx; height: 96rpx; border-radius: 50%; flex-shrink: 0; display: flex; align-items: center; justify-content: center; }
.coach-avatar-bg { background: linear-gradient(135deg, #6B8E7F, #5A7A6B); }
.avatar-initial { font-size: 36rpx; font-weight: 600; color: #fff; }
.coach-info { flex: 1; margin-left: 24rpx; display: flex; flex-direction: column; }
.coach-name { font-size: 30rpx; font-weight: 600; color: #2D2D2D; }
.coach-desc { font-size: 24rpx; color: #999; margin-top: 4rpx; }
.coach-arrow { font-size: 36rpx; color: #ccc; }

.section-card { margin: 0 32rpx 24rpx; background: #fff; border-radius: 20rpx; padding: 28rpx; box-shadow: 0 2rpx 12rpx rgba(0,0,0,0.04); }
.section-title { font-size: 30rpx; font-weight: 600; color: #2D2D2D; margin-bottom: 16rpx; }
.section-content { font-size: 26rpx; color: #666; line-height: 1.7; }
.section-content.tips { color: #E8A838; background: rgba(232,168,56,0.06); padding: 20rpx; border-radius: 12rpx; }

.bottom-bar { position: fixed; bottom: 0; left: 0; right: 0; display: flex; align-items: center; justify-content: space-between; background: #fff; padding: 20rpx 32rpx; box-shadow: 0 -4rpx 20rpx rgba(0,0,0,0.06); z-index: 10; }
.bar-left { display: flex; align-items: baseline; gap: 16rpx; }
.bar-status { font-size: 28rpx; color: #6B8E7F; font-weight: 600; &.full { color: #ccc; } }
.bar-price { font-size: 36rpx; font-weight: 600; color: #C4956C; }
.bar-btn { padding: 20rpx 64rpx; border-radius: 40rpx; font-size: 30rpx; font-weight: 500; background: #6B8E7F; color: #fff; transition: all 0.2s;
  &:active { opacity: 0.85; }
  &.disabled { background: #E0E0E0; color: #999; }
  &.booked { background: rgba(107,142,127,0.1); color: #6B8E7F; }
}
</style>
