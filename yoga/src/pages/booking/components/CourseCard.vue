<template>
  <view class="course-card" @click="handleClick">
    <view class="course-time">
      <text class="time-begin">{{ course.begin_time }}</text>
      <text class="time-end">{{ course.end_time }}</text>
      <text class="time-duration">{{ course.duration }}分钟</text>
    </view>
    <view class="course-divider"></view>
    <view class="course-main">
      <view class="course-header">
        <text class="course-name ellipsis">{{ course.class_name }}</text>
        <view class="course-level" v-if="course.class_level_text">{{ course.class_level_text }}</view>
      </view>
      <view class="course-meta">
        <view class="meta-coach">
          <view class="coach-avatar" :class="'avatar-bg-' + ((coachIdNum % 4) + 1)">
            <text class="avatar-initial">{{ course.coach_name.charAt(0) }}</text>
          </view>
          <text class="coach-name">{{ course.coach_name }}</text>
        </view>
        <text class="meta-room">📍 {{ course.classroom_name }}</text>
      </view>
      <view class="course-footer">
        <view class="course-seats">
          <text class="seats-text" v-if="course.surplus > 0">余 {{ course.surplus }} 席</text>
          <text class="seats-text full" v-else>已满</text>
        </view>
        <view
          class="course-btn"
          :class="{ disabled: course.disabled, booked: course.booked }"
          @click.stop="handleAction"
        >
          <text v-if="course.booked">已预约</text>
          <text v-else-if="course.disabled">已满</text>
          <text v-else>预约</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  name: 'CourseCard',
  props: {
    course: {
      type: Object,
      default: () => ({}),
    },
  },
  computed: {
    coachIdNum() {
      return (this.course.coach_id || 0)
    },
  },
  methods: {
    handleClick() {
      this.$emit('view', this.course)
    },
    handleAction() {
      if (this.course.disabled) return
      if (this.course.booked) {
        this.$emit('cancel', this.course)
      } else {
        this.$emit('book', this.course)
      }
    },
  },
}
</script>

<style lang="scss" scoped>
.course-card {
  display: flex;
  background: #fff;
  border-radius: 20rpx;
  padding: 24rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.04);
}

.course-time {
  width: 100rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  .time-begin {
    font-size: 30rpx;
    font-weight: 600;
    color: #2D2D2D;
  }

  .time-end {
    font-size: 22rpx;
    color: #999;
    margin-top: 4rpx;
  }

  .time-duration {
    font-size: 20rpx;
    color: #C4956C;
    margin-top: 8rpx;
    background: rgba(196, 149, 108, 0.1);
    padding: 2rpx 10rpx;
    border-radius: 8rpx;
  }
}

.course-divider {
  width: 2rpx;
  background: #F0F0EC;
  margin: 0 20rpx;
  flex-shrink: 0;
}

.course-main {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  overflow: hidden;
}

.course-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12rpx;

  .course-name {
    font-size: 30rpx;
    font-weight: 600;
    color: #2D2D2D;
    flex: 1;
  }

  .course-level {
    font-size: 20rpx;
    color: #6B8E7F;
    background: rgba(107, 142, 127, 0.1);
    padding: 4rpx 12rpx;
    border-radius: 8rpx;
    flex-shrink: 0;
    margin-left: 12rpx;
  }
}

.course-meta {
  display: flex;
  align-items: center;
  gap: 20rpx;
  margin-bottom: 12rpx;

  .meta-coach {
    display: flex;
    align-items: center;

    .coach-avatar {
      width: 36rpx;
      height: 36rpx;
      border-radius: 50%;
      margin-right: 8rpx;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;

      .avatar-initial {
        font-size: 20rpx;
        color: #fff;
        font-weight: 600;
      }
    }

    .avatar-bg-1 { background: linear-gradient(135deg, #6B8E7F, #5A7A6B); }
    .avatar-bg-2 { background: linear-gradient(135deg, #C4956C, #B08050); }
    .avatar-bg-3 { background: linear-gradient(135deg, #8B7AB5, #75649F); }
    .avatar-bg-4 { background: linear-gradient(135deg, #5BA882, #4A8E6F); }

    .coach-name {
      font-size: 24rpx;
      color: #666;
    }
  }

  .meta-room {
    font-size: 22rpx;
    color: #999;
  }
}

.course-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;

  .course-seats {
    .seats-text {
      font-size: 24rpx;
      color: #6B8E7F;
      font-weight: 500;

      &.full {
        color: #ccc;
      }
    }
  }

  .course-btn {
    padding: 12rpx 36rpx;
    border-radius: 30rpx;
    font-size: 26rpx;
    font-weight: 500;
    background: #6B8E7F;
    color: #fff;
    transition: all 0.2s;

    &:active {
      opacity: 0.85;
    }

    &.disabled {
      background: #E0E0E0;
      color: #999;
    }

    &.booked {
      background: rgba(107, 142, 127, 0.1);
      color: #6B8E7F;
    }
  }
}
</style>
