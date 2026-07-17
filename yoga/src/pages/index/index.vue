<!-- @file 首页 - 轮播推荐 + 今日课程 + 快捷入口 + 门店 + 卡课 + 教练 + 活动 -->
<template>
  <view class="page-index">
    <!-- 顶部自定义导航栏 -->
    <view class="custom-navbar" :style="{ paddingTop: statusBarHeight + 'px' }">
      <view class="navbar-content">
        <view class="navbar-left" @click="handleViewStore">
          <text class="location-icon">📍</text>
          <text class="location-text">{{ storeInfo.name || '选择门店' }}</text>
          <text class="location-arrow">›</text>
        </view>
        <view class="navbar-right" @click="handleViewMessage">
          <text class="qr-icon">📢</text>
          <view class="unread-dot" v-if="unreadCount > 0"></view>
        </view>
      </view>
    </view>
    <view :style="{ height: (statusBarHeight + 44) + 'px' }"></view>

    <!-- 滚动内容 -->
    <scroll-view scroll-y class="main-scroll" :style="{ height: 'calc(100vh - ' + (statusBarHeight + 44) + 'px)' }">
      <view class="scroll-inner">
        <view class="banner-container">
          <Banner :list="bannerList" />
        </view>

        <view class="quick-actions">
          <view class="quick-item" v-for="item in quickActions" :key="item.id" @click="handleQuickAction(item)">
            <view class="quick-icon">{{ item.icon }}</view>
            <text class="quick-text">{{ item.name }}</text>
          </view>
        </view>

        <view class="notice-bar" v-if="notices.length" @click="handleViewMessage">
          <text class="notice-icon">📢</text>
          <swiper class="notice-swiper" vertical autoplay circular :interval="3000" :duration="500">
            <swiper-item v-for="item in notices" :key="item.id">
              <text class="notice-text ellipsis">{{ item.title }}</text>
            </swiper-item>
          </swiper>
          <text class="notice-arrow">›</text>
        </view>

        <!-- 今日课程 -->
        <view class="section-wrap">
          <Box title="今日课程" more moreText="全部" to="/pages/booking/index">
            <view class="today-list">
              <view class="today-item" v-for="item in todayCourses" :key="item.course_schedule_id" @click="handleViewCourse(item)">
                <view class="today-time">
                  <text class="time-begin">{{ item.begin_time }}</text>
                  <text class="time-end">{{ item.end_time }}</text>
                </view>
                <view class="today-info">
                  <text class="today-name ellipsis">{{ item.class_name }}</text>
                  <view class="today-meta">
                    <text class="meta-coach">{{ item.coach_name }}</text>
                    <text class="meta-room">📍 {{ item.classroom_name }}</text>
                  </view>
                </view>
                <view class="today-seats">
                  <text class="seats-text" v-if="item.surplus > 0">余{{ item.surplus }}</text>
                  <text class="seats-text full" v-else>已满</text>
                </view>
              </view>
            </view>
          </Box>
        </view>

        <view class="section-wrap">
          <StoreBox :store="storeInfo" more @click="handleViewStore" />
        </view>

        <view class="section-wrap">
          <Box title="精选课程" more moreText="查看更多" to="/pages/card/list">
            <view class="card-list">
              <view class="card-item" v-for="item in cardList" :key="item.card_id" @click="handleViewCard(item)">
                <view class="card-image" :class="'card-bg-' + ((item.card_id % 4) + 1)">
                  <text class="card-emoji">{{ cardEmoji(item.card_id) }}</text>
                  <view class="card-badge" v-if="item.original_price > item.current_price">特惠</view>
                </view>
                <view class="card-content">
                  <view class="card-title ellipsis">{{ item.name }}</view>
                  <view class="card-desc">{{ item.number }}次 · {{ item.end_time }}天有效</view>
                  <view class="card-price">
                    <text class="price-current">¥{{ item.current_price }}</text>
                    <text class="price-original" v-if="item.original_price > item.current_price">¥{{ item.original_price }}</text>
                  </view>
                </view>
              </view>
            </view>
          </Box>
        </view>

        <view class="section-wrap">
          <Box title="明星教练" more moreText="全部" to="/pages/coach/list">
            <scroll-view scroll-x class="coach-scroll" :show-scrollbar="false">
              <view class="coach-list">
                <view class="coach-item" v-for="item in coachList" :key="item.id" @click="handleViewCoach(item)">
                  <view class="coach-avatar" :class="'avatar-bg-' + ((item.id % 4) + 1)">
                    <text class="avatar-text">{{ item.name.charAt(0) }}</text>
                  </view>
                  <view class="coach-name">{{ item.name }}</view>
                  <view class="coach-position">{{ item.position }}</view>
                </view>
              </view>
            </scroll-view>
          </Box>
        </view>

        <view class="section-wrap">
          <Box more moreText="全部" to="/pages/activity/list">
            <template #title>
              <view class="box-title">热门活动<view class="title-badge">HOT</view></view>
            </template>
            <view class="activity-list">
              <view class="activity-item" v-for="item in activityList" :key="item.id" @click="handleViewActivity(item)">
                <view class="activity-cover" :class="'act-bg-' + ((item.id % 3) + 1)">
                  <text class="act-emoji">🎯</text>
                </view>
                <view class="activity-info">
                  <view class="activity-title ellipsis">{{ item.name }}</view>
                  <view class="activity-meta">
                    <text class="meta-sign">已报{{ item.sign_count }}人</text>
                    <text class="meta-date">{{ item.beg_date }} ~ {{ item.end_date }}</text>
                  </view>
                </view>
              </view>
            </view>
          </Box>
        </view>
        <view class="bottom-space"></view>
      </view>
    </scroll-view>
  </view>
</template>

<script>
import Box from '@/components/Box.vue'
import Banner from '@/pages/index/components/Banner.vue'
import StoreBox from '@/pages/index/components/StoreBox.vue'
import { getBanners, getQuickActions, getNotices, getTodayCourses } from '@/api/mock/global'
import { getStoreInfo } from '@/api/mock/store'
import { getHomeCardList } from '@/api/mock/card'
import { getHomeCoachList } from '@/api/mock/coach'
import { getActivityList } from '@/api/mock/activity'
import { getUnreadCount } from '@/api/mock/user'

export default {
  components: { Box, Banner, StoreBox },
  data() {
    return {
      statusBarHeight: 20,
      storeInfo: {},
      bannerList: [],
      quickActions: [],
      notices: [],
      todayCourses: [],
      cardList: [],
      coachList: [],
      activityList: [],
      unreadCount: 0,
    }
  },
  onLoad() {
    const windowInfo = uni.getWindowInfo()
    this.statusBarHeight = windowInfo.statusBarHeight || 20
  },
  onShow() {
    this.loadData()
  },
  methods: {
    async loadData() {
      const [store, banners, actions, notices, today, cards, coaches, activities, unread] = await Promise.all([
        getStoreInfo(), getBanners(), getQuickActions(), getNotices(),
        getTodayCourses(), getHomeCardList(), getHomeCoachList(), getActivityList(),
        getUnreadCount(),
      ])
      this.storeInfo = store
      this.bannerList = banners
      this.quickActions = actions
      this.notices = notices
      this.todayCourses = today
      this.cardList = cards
      this.coachList = coaches
      this.activityList = activities
      this.unreadCount = unread.count
    },
    cardEmoji(id) {
      const emojis = ['🧘', '💪', '🌿', '🔥', '⚡', '🌟']
      return emojis[id % emojis.length]
    },
    handleViewStore() { uni.navigateTo({ url: '/pages/store/list' }) },
    handleViewMessage() { uni.navigateTo({ url: '/pages/message/index' }) },
    handleQuickAction(item) { if (item.link) uni.navigateTo({ url: item.link }) },
    handleViewCourse(item) { uni.navigateTo({ url: '/pages/booking/detail?id=' + item.course_schedule_id }) },
    handleViewCard(item) { uni.navigateTo({ url: '/pages/card/detail?id=' + item.card_id }) },
    handleViewCoach(item) { uni.navigateTo({ url: '/pages/coach/detail?id=' + item.id }) },
    handleViewActivity(item) { uni.navigateTo({ url: '/pages/activity/detail?id=' + item.id }) },
  },
}
</script>

<style lang="scss" scoped>
.page-index { background: #F8F6F3; min-height: 100vh; overflow-x: hidden; }

.custom-navbar {
  position: fixed; top: 0; left: 0; right: 0; z-index: 100; background: #F8F6F3;
  .navbar-content { height: 88rpx; display: flex; align-items: center; justify-content: space-between; padding: 0 32rpx; }
  .navbar-left { display: flex; align-items: center; max-width: 70%;
    .location-icon { font-size: 28rpx; margin-right: 4rpx; }
    .location-text { font-size: 28rpx; font-weight: 600; color: #2D2D2D; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .location-arrow { font-size: 32rpx; color: #999; margin-left: 4rpx; }
  }
  .navbar-right { position: relative; display: flex; align-items: center; background: rgba(107, 142, 127, 0.1); border-radius: 30rpx; padding: 10rpx 20rpx; flex-shrink: 0;
    .qr-icon { font-size: 28rpx; }
    .unread-dot { position: absolute; top: 6rpx; right: 10rpx; width: 12rpx; height: 12rpx; border-radius: 50%; background: #D96B6B; }
  }
}

.main-scroll { width: 100%; }
.scroll-inner { padding: 24rpx 32rpx 0; }
.banner-container { margin-bottom: 24rpx; }

.quick-actions { display: flex; justify-content: space-between; background: #fff; border-radius: 24rpx; padding: 32rpx 16rpx; margin-bottom: 24rpx; box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.04); }
.quick-item { flex: 1; display: flex; flex-direction: column; align-items: center;
  .quick-icon { width: 88rpx; height: 88rpx; border-radius: 24rpx; background: #F8F6F3; display: flex; align-items: center; justify-content: center; font-size: 40rpx; margin-bottom: 12rpx; }
  .quick-text { font-size: 24rpx; color: #666; }
}

.notice-bar { display: flex; align-items: center; background: #fff; border-radius: 16rpx; padding: 20rpx 24rpx; margin-bottom: 24rpx; box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.04);
  .notice-icon { font-size: 28rpx; margin-right: 12rpx; flex-shrink: 0; }
  .notice-swiper { flex: 1; height: 40rpx; }
  .notice-text { font-size: 24rpx; color: #666; line-height: 40rpx; }
  .notice-arrow { font-size: 28rpx; color: #ccc; margin-left: 8rpx; flex-shrink: 0; }
}

.section-wrap { margin-bottom: 0; }

.today-list { display: flex; flex-direction: column; gap: 20rpx; }
.today-item { display: flex; align-items: center; background: #FAFAF8; border-radius: 16rpx; padding: 20rpx; }
.today-time { width: 100rpx; flex-shrink: 0; display: flex; flex-direction: column; .time-begin { font-size: 28rpx; font-weight: 600; color: #6B8E7F; } .time-end { font-size: 22rpx; color: #999; } }
.today-info { flex: 1; margin-left: 16rpx; overflow: hidden; .today-name { font-size: 28rpx; font-weight: 500; color: #2D2D2D; margin-bottom: 8rpx; } .today-meta { display: flex; gap: 16rpx; .meta-coach { font-size: 22rpx; color: #666; } .meta-room { font-size: 22rpx; color: #999; } } }
.today-seats { flex-shrink: 0; .seats-text { font-size: 24rpx; color: #6B8E7F; font-weight: 500; &.full { color: #ccc; } } }

.card-list { display: flex; flex-direction: column; gap: 24rpx; }
.card-item { display: flex; align-items: center; background: #FAFAF8; border-radius: 16rpx; overflow: hidden; }
.card-image { width: 200rpx; height: 130rpx; border-radius: 12rpx; flex-shrink: 0; position: relative; display: flex; align-items: center; justify-content: center;
  .card-emoji { font-size: 56rpx; }
  .card-badge { position: absolute; top: 8rpx; left: 8rpx; background: #C4956C; color: #fff; font-size: 20rpx; padding: 2rpx 10rpx; border-radius: 10rpx; }
}
.card-bg-1 { background: linear-gradient(135deg, #E8F0EA 0%, #D4E5D9 100%); }
.card-bg-2 { background: linear-gradient(135deg, #F5E6D8 0%, #E8D0B8 100%); }
.card-bg-3 { background: linear-gradient(135deg, #E0EAF6 0%, #C8D8EB 100%); }
.card-bg-4 { background: linear-gradient(135deg, #F0E6F5 0%, #DCC8EB 100%); }
.card-content { flex: 1; margin-left: 20rpx; overflow: hidden;
  .card-title { font-size: 28rpx; font-weight: 600; color: #2D2D2D; margin-bottom: 8rpx; }
  .card-desc { font-size: 22rpx; color: #999; margin-bottom: 8rpx; }
  .card-price { display: flex; align-items: baseline; gap: 12rpx;
    .price-current { font-size: 32rpx; font-weight: 600; color: #C4956C; }
    .price-original { font-size: 22rpx; color: #ccc; text-decoration: line-through; }
  }
}

.coach-scroll { width: 100%; white-space: nowrap; }
.coach-list { display: inline-flex; gap: 24rpx; padding: 4rpx; }
.coach-item { width: 160rpx; display: flex; flex-direction: column; align-items: center;
  .coach-avatar { width: 120rpx; height: 120rpx; border-radius: 50%; overflow: hidden; margin-bottom: 12rpx; border: 4rpx solid #F8F6F3; display: flex; align-items: center; justify-content: center;
    .avatar-text { font-size: 48rpx; font-weight: 600; color: #fff; }
  }
  .coach-name { font-size: 26rpx; font-weight: 600; color: #2D2D2D; margin-bottom: 4rpx; }
  .coach-position { font-size: 20rpx; color: #999; text-align: center; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 160rpx; }
}
.avatar-bg-1 { background: linear-gradient(135deg, #6B8E7F 0%, #5A7A6B 100%); }
.avatar-bg-2 { background: linear-gradient(135deg, #C4956C 0%, #B08050 100%); }
.avatar-bg-3 { background: linear-gradient(135deg, #8B7AB5 0%, #75649F 100%); }
.avatar-bg-4 { background: linear-gradient(135deg, #5BA882 0%, #4A8E6F 100%); }

.box-title { display: flex; align-items: center; gap: 12rpx; }
.title-badge { background: #C4956C; color: #fff; font-size: 18rpx; padding: 2rpx 10rpx; border-radius: 8rpx; font-weight: normal; }

.activity-list { display: flex; flex-direction: column; gap: 24rpx; }
.activity-item { background: #FAFAF8; border-radius: 16rpx; overflow: hidden; }
.activity-cover { width: 100%; height: 240rpx; overflow: hidden; display: flex; align-items: center; justify-content: center;
  .act-emoji { font-size: 80rpx; }
}
.act-bg-1 { background: linear-gradient(135deg, #E8F0EA 0%, #C8DCCD 100%); }
.act-bg-2 { background: linear-gradient(135deg, #F5E6D8 0%, #E0C8A8 100%); }
.act-bg-3 { background: linear-gradient(135deg, #F0E6F5 0%, #D8C8E8 100%); }
.activity-info { padding: 20rpx;
  .activity-title { font-size: 28rpx; font-weight: 600; color: #2D2D2D; margin-bottom: 8rpx; }
  .activity-meta { display: flex; justify-content: space-between; align-items: center;
    .meta-sign { font-size: 22rpx; color: #6B8E7F; background: rgba(107, 142, 127, 0.1); padding: 4rpx 12rpx; border-radius: 12rpx; }
    .meta-date { font-size: 22rpx; color: #999; }
  }
}

.bottom-space { height: 120rpx; }
</style>
