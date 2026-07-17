<template>
  <view class="page-booking">
    <!-- Tab 切换 -->
    <view class="tab-bar">
      <view
        class="tab-item"
        v-for="tab in tabs"
        :key="tab.type"
        :class="{ active: currentTab === tab.type, disabled: tab.disabled }"
        @click="switchTab(tab)"
      >
        <text>{{ tab.name }}</text>
        <view class="tab-line" v-if="currentTab === tab.type"></view>
      </view>
    </view>

    <!-- 日期选择 -->
    <DateBar @change="handleDateChange" />

    <!-- 课程列表 -->
    <scroll-view scroll-y class="course-scroll" :show-scrollbar="false">
      <view class="course-list" v-if="courseList.length">
        <CourseCard
          v-for="item in courseList"
          :key="item.course_schedule_id"
          :course="item"
          @view="handleViewCourse"
          @book="handleBook"
          @cancel="handleCancel"
        />
      </view>
      <view class="empty-state" v-else-if="!loading">
        <text class="empty-icon">🧘</text>
        <text class="empty-text">今日暂无课程安排</text>
      </view>
      <view class="loading-state" v-if="loading">
        <text class="loading-text">加载中...</text>
      </view>
      <view class="bottom-space"></view>
    </scroll-view>
  </view>
</template>

<script>
import DateBar from '@/pages/booking/components/DateBar.vue'
import CourseCard from '@/pages/booking/components/CourseCard.vue'
import { getBookingCourseList } from '@/api/mock/booking'

export default {
  components: { DateBar, CourseCard },
  data() {
    return {
      currentTab: 1,
      loading: false,
      selectedDate: 0,
      courseList: [],
      tabs: [
        { type: 1, name: '团课' },
        { type: 2, name: '私教课' },
        { type: 3, name: '体验课' },
      ],
    }
  },
  onLoad(options) {
    if (options.tab) {
      this.currentTab = Number(options.tab)
    }
  },
  onShow() {
    this.loadCourses()
  },
  methods: {
    switchTab(tab) {
      if (tab.disabled) return
      this.currentTab = tab.type
      this.loadCourses()
    },
    handleDateChange(timestamp) {
      this.selectedDate = timestamp
      this.loadCourses()
    },
    async loadCourses() {
      this.loading = true
      try {
        this.courseList = await getBookingCourseList(this.currentTab, this.selectedDate)
      } finally {
        this.loading = false
      }
    },
    handleViewCourse(course) {
      uni.navigateTo({ url: '/pages/booking/detail?id=' + course.course_schedule_id })
    },
    handleBook(course) {
      uni.showModal({
        title: '确认预约',
        content: `预约 ${course.class_name}（${course.begin_time}-${course.end_time}）？`,
        success: (res) => {
          if (res.confirm) {
            uni.navigateTo({ url: '/pages/booking/confirm?id=' + course.course_schedule_id })
          }
        },
      })
    },
    handleCancel(course) {
      uni.showModal({
        title: '取消预约',
        content: `确定取消 ${course.class_name} 的预约吗？`,
        success: (res) => {
          if (res.confirm) {
            uni.showToast({ title: '已取消预约', icon: 'success' })
            course.booked = false
          }
        },
      })
    },
  },
}
</script>

<style lang="scss" scoped>
.page-booking {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background: #F8F6F3;
}

.tab-bar {
  display: flex;
  background: #fff;
  padding: 0 32rpx;
  height: 88rpx;
  align-items: center;
  gap: 48rpx;

  .tab-item {
    position: relative;
    font-size: 30rpx;
    color: #999;
    padding: 8rpx 0;
    transition: all 0.2s;

    &.active {
      color: #2D2D2D;
      font-weight: 600;
      font-size: 32rpx;
    }

    &.disabled {
      color: #ccc;
    }

    .tab-line {
      position: absolute;
      bottom: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 40rpx;
      height: 6rpx;
      border-radius: 3rpx;
      background: #6B8E7F;
    }
  }
}

.course-scroll {
  flex: 1;
  overflow: hidden;
}

.course-list {
  padding: 24rpx 32rpx;
}

.empty-state, .loading-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 120rpx 0;

  .empty-icon {
    font-size: 80rpx;
    margin-bottom: 20rpx;
  }

  .empty-text, .loading-text {
    font-size: 28rpx;
    color: #999;
  }
}

.bottom-space { height: 120rpx; }
</style>
