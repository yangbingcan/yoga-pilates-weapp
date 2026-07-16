<template>
  <view class="date-bar">
    <view class="week-toggle">
      <view class="toggle-item" :class="{ active: weekOffset === 0 }" @click="setWeek(0)">本周</view>
      <view class="toggle-item" :class="{ active: weekOffset === 1 }" @click="setWeek(1)">下周</view>
    </view>
    <scroll-view scroll-x class="date-scroll" :show-scrollbar="false">
      <view class="date-list">
        <view
          class="date-item"
          v-for="item in dates"
          :key="item.timestamp"
          :class="{ active: selectedDate === item.timestamp, today: item.isToday }"
          @click="selectDate(item)"
        >
          <text class="date-week">{{ item.weekName }}</text>
          <text class="date-day">{{ item.day }}</text>
          <view class="date-dot" v-if="item.isToday"></view>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script>
import { getWeekDates } from '@/utils'

export default {
  name: 'DateBar',
  props: {
    value: {
      type: Number,
      default: 0,
    },
  },
  data() {
    return {
      weekOffset: 0,
      selectedDate: 0,
      dates: [],
    }
  },
  watch: {
    weekOffset() {
      this.dates = getWeekDates(this.weekOffset)
    },
  },
  created() {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    this.selectedDate = Math.floor(today.getTime() / 1000)
    this.dates = getWeekDates(0)
  },
  methods: {
    setWeek(offset) {
      this.weekOffset = offset
      this.dates = getWeekDates(offset)
      // 选中本周第一天
      if (this.dates.length) {
        this.selectDate(this.dates[0])
      }
    },
    selectDate(item) {
      this.selectedDate = item.timestamp
      this.$emit('change', item.timestamp)
    },
  },
}
</script>

<style lang="scss" scoped>
.date-bar {
  background: #fff;
  padding: 20rpx 32rpx;
}

.week-toggle {
  display: flex;
  gap: 16rpx;
  margin-bottom: 20rpx;

  .toggle-item {
    padding: 8rpx 28rpx;
    border-radius: 24rpx;
    font-size: 24rpx;
    color: #666;
    background: #F8F6F3;
    transition: all 0.2s;

    &.active {
      background: #6B8E7F;
      color: #fff;
    }
  }
}

.date-scroll {
  width: 100%;
  white-space: nowrap;
}

.date-list {
  display: inline-flex;
  gap: 16rpx;
  padding: 4rpx;
}

.date-item {
  width: 96rpx;
  height: 120rpx;
  border-radius: 16rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: #F8F6F3;
  position: relative;
  transition: all 0.2s;

  .date-week {
    font-size: 22rpx;
    color: #999;
    margin-bottom: 8rpx;
  }

  .date-day {
    font-size: 32rpx;
    font-weight: 600;
    color: #2D2D2D;
  }

  .date-dot {
    position: absolute;
    bottom: 16rpx;
    width: 8rpx;
    height: 8rpx;
    border-radius: 50%;
    background: #C4956C;
  }

  &.active {
    background: #6B8E7F;

    .date-week { color: rgba(255, 255, 255, 0.8); }
    .date-day { color: #fff; }
    .date-dot { background: #fff; }
  }

  &.today {
    .date-day { color: #6B8E7F; }
  }

  &.today.active {
    .date-day { color: #fff; }
  }
}
</style>
