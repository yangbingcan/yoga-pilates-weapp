<!-- @file 我的收藏页 - 展示收藏的课程/教练 -->
<template>
  <view class="page-favorite">
    <view class="tabs">
      <view class="tab" :class="{active: currentTab === 1}" @click="switchTab(1)">课程</view>
      <view class="tab" :class="{active: currentTab === 2}" @click="switchTab(2)">教练</view>
    </view>
    <view class="list" v-if="filteredList.length">
      <template v-if="currentTab === 1">
        <view class="course-item" v-for="item in courseList" :key="item.course_schedule_id" @click="handleViewCourse(item)">
          <view class="course-time">{{ item.begin_time }}</view>
          <view class="course-info">
            <text class="course-name">{{ item.class_name }}</text>
            <text class="course-coach">{{ item.coach_name }} · {{ item.classroom_name }}</text>
          </view>
          <text class="course-arrow">›</text>
        </view>
      </template>
      <template v-else>
        <view class="coach-item" v-for="item in coachList" :key="item.id" @click="handleViewCoach(item)">
          <view class="coach-avatar" :class="'bg-' + ((item.id % 4) + 1)">
            <text class="avatar-initial">{{ item.name.charAt(0) }}</text>
          </view>
          <view class="coach-info">
            <text class="coach-name">{{ item.name }}</text>
            <text class="coach-position">{{ item.position }}</text>
          </view>
          <text class="coach-arrow">›</text>
        </view>
      </template>
    </view>
    <view class="empty" v-else>
      <text class="empty-icon">⭐</text>
      <text class="empty-text">暂无收藏</text>
    </view>
  </view>
</template>

<script>
import { getBookingCourseList } from '@/api/mock/booking'
import { getCoachList } from '@/api/mock/coach'

export default {
  data() {
    return {
      currentTab: 1,
      courseList: [],
      coachList: [],
    }
  },
  computed: {
    filteredList() {
      return this.currentTab === 1 ? this.courseList : this.coachList
    },
  },
  onShow() { this.loadData() },
  methods: {
    async loadData() {
      const [courses, coaches] = await Promise.all([getBookingCourseList(1), getCoachList()])
      this.courseList = courses.slice(0, 4)
      this.coachList = coaches
    },
    switchTab(tab) { this.currentTab = tab },
    handleViewCourse(item) { uni.navigateTo({ url: '/pages/booking/detail?id=' + item.course_schedule_id }) },
    handleViewCoach(item) { uni.navigateTo({ url: '/pages/coach/detail?id=' + item.id }) },
  },
}
</script>

<style lang="scss" scoped>
.page-favorite { background: #F8F6F3; min-height: 100vh; }
.tabs { display: flex; background: #fff; box-shadow: 0 2rpx 8rpx rgba(0,0,0,0.04); }
.tab { flex: 1; text-align: center; padding: 24rpx 0; font-size: 28rpx; color: #999; &.active { color: #6B8E7F; font-weight: 600; position: relative; &::after { content: ''; position: absolute; bottom: 0; left: 50%; transform: translateX(-50%); width: 48rpx; height: 4rpx; background: #6B8E7F; border-radius: 2rpx; } } }
.list { padding: 24rpx 32rpx; }
.course-item { display: flex; align-items: center; background: #fff; border-radius: 16rpx; padding: 24rpx; margin-bottom: 16rpx; box-shadow: 0 2rpx 8rpx rgba(0,0,0,0.04); }
.course-time { font-size: 28rpx; font-weight: 600; color: #6B8E7F; width: 100rpx; flex-shrink: 0; }
.course-info { flex: 1; margin-left: 16rpx; .course-name { font-size: 28rpx; color: #2D2D2D; display: block; margin-bottom: 8rpx; } .course-coach { font-size: 22rpx; color: #999; } }
.course-arrow { font-size: 36rpx; color: #ccc; }
.coach-item { display: flex; align-items: center; background: #fff; border-radius: 16rpx; padding: 24rpx; margin-bottom: 16rpx; box-shadow: 0 2rpx 8rpx rgba(0,0,0,0.04); }
.coach-avatar { width: 96rpx; height: 96rpx; border-radius: 50%; flex-shrink: 0; display: flex; align-items: center; justify-content: center; }
.avatar-initial { font-size: 36rpx; font-weight: 600; color: #fff; }
.bg-1 { background: linear-gradient(135deg, #6B8E7F, #5A7A6B); }
.bg-2 { background: linear-gradient(135deg, #C4956C, #B08050); }
.bg-3 { background: linear-gradient(135deg, #8B7AB5, #75649F); }
.bg-4 { background: linear-gradient(135deg, #5BA882, #4A8E6F); }
.coach-info { flex: 1; margin-left: 24rpx; .coach-name { font-size: 30rpx; font-weight: 600; color: #2D2D2D; display: block; margin-bottom: 4rpx; } .coach-position { font-size: 24rpx; color: #999; } }
.coach-arrow { font-size: 36rpx; color: #ccc; }
.empty { display: flex; flex-direction: column; align-items: center; padding: 120rpx 0; .empty-icon { font-size: 80rpx; margin-bottom: 20rpx; } .empty-text { font-size: 28rpx; color: #999; } }
</style>
