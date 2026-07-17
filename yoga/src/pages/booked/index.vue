<template>
  <view class="page-booked">
    <!-- 筛选标签 -->
    <view class="filter-bar">
      <view
        class="filter-item"
        v-for="item in filters"
        :key="item.type"
        :class="{ active: currentFilter === item.type }"
        @click="switchFilter(item.type)"
      >{{ item.name }}</view>
    </view>

    <!-- 预约列表 -->
    <scroll-view scroll-y class="booked-scroll" :show-scrollbar="false">
      <view class="booked-list" v-if="bookedList.length">
        <view class="booked-card" v-for="item in bookedList" :key="item.book_id">
          <view class="card-header">
            <view class="card-date">
              <text class="date-text">{{ item.date }}</text>
              <text class="date-time">{{ item.begin_time }} - {{ item.end_time }}</text>
            </view>
            <view class="card-status" :class="item.status">
              {{ item.status_text }}
            </view>
          </view>
          <view class="card-body">
            <view class="body-coach">
              <view class="coach-avatar coach-avatar-bg">
                <text class="avatar-initial">{{ item.coach_name ? item.coach_name.charAt(0) : '' }}</text>
              </view>
              <view class="body-info">
                <text class="body-name">{{ item.class_name }}</text>
                <text class="body-coach-name">{{ item.coach_name }}老师</text>
              </view>
            </view>
            <view class="body-room">📍 {{ item.classroom_name }}</view>
          </view>
          <view class="card-footer">
            <view class="footer-btn cancel" v-if="item.status === 'upcoming'" @click="handleCancel(item)">
              取消预约
            </view>
            <view class="footer-btn detail" @click="handleDetail(item)">
              课程详情
            </view>
          </view>
        </view>
      </view>
      <view class="empty-state" v-else>
        <text class="empty-icon">📋</text>
        <text class="empty-text">暂无预约记录</text>
      </view>
      <view class="bottom-space"></view>
    </scroll-view>
  </view>
</template>

<script>
import { getBookedList } from '@/api/mock/booking'

export default {
  data() {
    return {
      currentFilter: 1,
      bookedList: [],
      filters: [
        { type: 1, name: '今日' },
        { type: 2, name: '明日' },
        { type: 3, name: '本周' },
        { type: 4, name: '历史' },
      ],
    }
  },
  onShow() {
    this.loadBooked()
  },
  methods: {
    switchFilter(type) {
      this.currentFilter = type
      this.loadBooked()
    },
    async loadBooked() {
      this.bookedList = await getBookedList(this.currentFilter)
    },
    handleCancel(item) {
      uni.showModal({
        title: '取消预约',
        content: `确定取消 ${item.class_name} 的预约吗？`,
        success: (res) => {
          if (res.confirm) {
            uni.showToast({ title: '已取消预约', icon: 'success' })
            this.loadBooked()
          }
        },
      })
    },
    handleDetail(item) {
      uni.navigateTo({ url: '/pages/booking/detail?id=' + item.course_schedule_id })
    },
  },
}
</script>

<style lang="scss" scoped>
.page-booked { display: flex; flex-direction: column; height: 100vh; background: #F8F6F3; }

.filter-bar { display: flex; background: #fff; padding: 16rpx 32rpx; gap: 24rpx;
  .filter-item { padding: 10rpx 32rpx; border-radius: 24rpx; font-size: 26rpx; color: #666; background: #F8F6F3; transition: all 0.2s;
    &.active { background: #6B8E7F; color: #fff; font-weight: 500; }
  }
}

.booked-scroll { flex: 1; overflow: hidden; }
.booked-list { padding: 24rpx 32rpx; }

.booked-card { background: #fff; border-radius: 20rpx; padding: 28rpx; margin-bottom: 20rpx; box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.04); }

.card-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 20rpx; padding-bottom: 20rpx; border-bottom: 2rpx solid #F0F0EC;
  .card-date { display: flex; flex-direction: column;
    .date-text { font-size: 28rpx; font-weight: 600; color: #2D2D2D; }
    .date-time { font-size: 24rpx; color: #999; margin-top: 4rpx; }
  }
  .card-status { font-size: 24rpx; padding: 6rpx 20rpx; border-radius: 20rpx;
    &.upcoming { background: rgba(107, 142, 127, 0.1); color: #6B8E7F; }
    &.completed { background: #F8F6F3; color: #999; }
  }
}

.card-body { margin-bottom: 20rpx;
  .body-coach { display: flex; align-items: center; margin-bottom: 12rpx;
    .coach-avatar { width: 72rpx; height: 72rpx; border-radius: 50%; margin-right: 16rpx; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
    .coach-avatar-bg { background: linear-gradient(135deg, #6B8E7F, #5A7A6B); }
    .avatar-initial { font-size: 28rpx; font-weight: 600; color: #fff; }
    .body-info { display: flex; flex-direction: column;
      .body-name { font-size: 30rpx; font-weight: 600; color: #2D2D2D; }
      .body-coach-name { font-size: 24rpx; color: #666; margin-top: 4rpx; }
    }
  }
  .body-room { font-size: 24rpx; color: #999; }
}

.card-footer { display: flex; justify-content: flex-end; gap: 20rpx;
  .footer-btn { padding: 12rpx 36rpx; border-radius: 30rpx; font-size: 26rpx;
    &.cancel { background: #fff; border: 2rpx solid #E0E0E0; color: #666; }
    &.detail { background: #6B8E7F; color: #fff; }
  }
}

.empty-state { display: flex; flex-direction: column; align-items: center; padding: 120rpx 0;
  .empty-icon { font-size: 80rpx; margin-bottom: 20rpx; }
  .empty-text { font-size: 28rpx; color: #999; }
}

.bottom-space { height: 120rpx; }
</style>
