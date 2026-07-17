<!-- @file 预约确认页 - 展示课程信息、选择会员卡、确认预约 -->
<template>
  <view class="page-confirm">
    <!-- 课程信息卡片 -->
    <view class="course-card">
      <view class="course-header">
        <view class="course-time">
          <text class="time-begin">{{ course.begin_time }}</text>
          <text class="time-end">- {{ course.end_time }}</text>
        </view>
        <text class="course-name">{{ course.class_name }}</text>
      </view>
      <view class="course-meta">
        <view class="meta-row">
          <text class="meta-label">教练</text>
          <text class="meta-value">{{ course.coach_name }}</text>
        </view>
        <view class="meta-row">
          <text class="meta-label">教室</text>
          <text class="meta-value">{{ course.classroom_name }}</text>
        </view>
        <view class="meta-row">
          <text class="meta-label">时长</text>
          <text class="meta-value">{{ course.duration }}分钟</text>
        </view>
        <view class="meta-row" v-if="course.class_price">
          <text class="meta-label">单次价格</text>
          <text class="meta-value">¥{{ course.class_price }}</text>
        </view>
      </view>
    </view>

    <!-- 选择会员卡 -->
    <view class="card-section" v-if="course.cards && course.cards.length">
      <view class="section-title">选择会员卡扣次</view>
      <view class="card-options">
        <view
          class="card-option"
          v-for="item in course.cards"
          :key="item.card_id"
          :class="{ active: selectedCardId === item.card_id }"
          @click="selectedCardId = item.card_id"
        >
          <view class="option-info">
            <text class="option-name">{{ item.card_name }}</text>
            <text class="option-desc">扣 {{ item.todeduct }} 次</text>
          </view>
          <view class="option-check" v-if="selectedCardId === item.card_id">✓</view>
        </view>
      </view>
    </view>

    <!-- 预约须知 -->
    <view class="tips-section">
      <view class="section-title">预约须知</view>
      <view class="tips-list">
        <text class="tips-item">· 开课前2小时内不可取消预约</text>
        <text class="tips-item">· 缺勤将扣除相应课时，不予返还</text>
        <text class="tips-item">· 请提前10分钟到店签到</text>
        <text class="tips-item">· 课程开始后5分钟未签到视为缺勤</text>
      </view>
    </view>

    <!-- 底部确认 -->
    <view class="bottom-bar safe-bottom">
      <view class="bar-info">
        <text class="bar-label">使用卡券</text>
        <text class="bar-value">{{ selectedCardName }}</text>
      </view>
      <view class="bar-btn" @click="handleConfirm">确认预约</view>
    </view>
  </view>
</template>

<script>
import { getBookingCourseDetail } from '@/api/mock/booking'
import { bookCourse } from '@/api/mock/booking'

export default {
  data() {
    return {
      courseId: '',
      course: {},
      selectedCardId: null,
    }
  },
  computed: {
    selectedCardName() {
      if (!this.course.cards || !this.selectedCardId) return '请选择'
      const card = this.course.cards.find(c => c.card_id === this.selectedCardId)
      return card ? card.card_name : '请选择'
    },
  },
  onLoad(options) {
    this.courseId = options.id
    this.loadDetail()
  },
  methods: {
    async loadDetail() {
      this.course = await getBookingCourseDetail(this.courseId)
      if (this.course.cards && this.course.cards.length) {
        this.selectedCardId = this.course.cards[0].card_id
      }
    },
    async handleConfirm() {
      if (this.course.cards && this.course.cards.length && !this.selectedCardId) {
        uni.showToast({ title: '请选择会员卡', icon: 'none' })
        return
      }
      uni.showLoading({ title: '预约中...' })
      await bookCourse(this.courseId, this.selectedCardId)
      uni.hideLoading()
      uni.showToast({ title: '预约成功', icon: 'success' })
      setTimeout(() => {
        uni.switchTab({ url: '/pages/booked/index' })
      }, 1500)
    },
  },
}
</script>

<style lang="scss" scoped>
.page-confirm { background: #F8F6F3; min-height: 100vh; padding: 24rpx 32rpx 140rpx; }

.course-card { background: #fff; border-radius: 24rpx; padding: 32rpx; margin-bottom: 24rpx; box-shadow: 0 2rpx 12rpx rgba(0,0,0,0.04); }
.course-header { margin-bottom: 24rpx; padding-bottom: 24rpx; border-bottom: 2rpx solid #F0F0EC; }
.course-time { margin-bottom: 8rpx; .time-begin { font-size: 36rpx; font-weight: 600; color: #6B8E7F; } .time-end { font-size: 28rpx; color: #999; } }
.course-name { font-size: 32rpx; font-weight: 600; color: #2D2D2D; }
.course-meta { display: flex; flex-direction: column; gap: 16rpx; }
.meta-row { display: flex; align-items: center; }
.meta-label { width: 120rpx; font-size: 26rpx; color: #999; flex-shrink: 0; }
.meta-value { font-size: 26rpx; color: #333; }

.card-section { background: #fff; border-radius: 24rpx; padding: 32rpx; margin-bottom: 24rpx; box-shadow: 0 2rpx 12rpx rgba(0,0,0,0.04); }
.section-title { font-size: 30rpx; font-weight: 600; color: #2D2D2D; margin-bottom: 24rpx; }
.card-options { display: flex; flex-direction: column; gap: 16rpx; }
.card-option { display: flex; align-items: center; justify-content: space-between; padding: 24rpx; border-radius: 16rpx; background: #F8F6F3; border: 2rpx solid transparent; transition: all 0.2s;
  &.active { background: rgba(107,142,127,0.08); border-color: #6B8E7F; }
}
.option-info { display: flex; flex-direction: column; }
.option-name { font-size: 28rpx; font-weight: 500; color: #2D2D2D; }
.option-desc { font-size: 24rpx; color: #999; margin-top: 4rpx; }
.option-check { width: 40rpx; height: 40rpx; border-radius: 50%; background: #6B8E7F; color: #fff; display: flex; align-items: center; justify-content: center; font-size: 24rpx; }

.tips-section { background: #fff; border-radius: 24rpx; padding: 32rpx; box-shadow: 0 2rpx 12rpx rgba(0,0,0,0.04); }
.tips-list { display: flex; flex-direction: column; gap: 12rpx; }
.tips-item { font-size: 24rpx; color: #999; line-height: 1.6; }

.bottom-bar { position: fixed; bottom: 0; left: 0; right: 0; display: flex; align-items: center; justify-content: space-between; background: #fff; padding: 20rpx 32rpx; box-shadow: 0 -4rpx 20rpx rgba(0,0,0,0.06); z-index: 10; }
.bar-info { display: flex; flex-direction: column; }
.bar-label { font-size: 22rpx; color: #999; }
.bar-value { font-size: 28rpx; font-weight: 500; color: #2D2D2D; }
.bar-btn { padding: 20rpx 64rpx; border-radius: 40rpx; font-size: 30rpx; font-weight: 500; background: #6B8E7F; color: #fff; &:active { opacity: 0.85; } }
</style>
