<!-- @file 应用根组件 - 全局生命周期、全局样式 -->
<script>
	export default {
		onLaunch: function() {
			console.log('App Launch')
		},
		onShow: function() {
			console.log('App Show')
		},
		onHide: function() {
			console.log('App Hide')
		}
	}
</script>

<style lang="scss">
@import '@/style/index.scss';

/* 全局样式重置 */
page {
  background-color: #F8F6F3;
  font-family: -apple-system, "PingFang SC", "Helvetica Neue", Helvetica, sans-serif;
  font-size: 28rpx;
  color: #2D2D2D;
}

view, text {
  box-sizing: border-box;
}

image {
  width: 100%;
  height: 100%;
  vertical-align: middle;
}

button {
  margin: 0;
  padding: 0;
  font-size: inherit;
  line-height: inherit;
  background: none;
  border: none;
}

button::after {
  border: none;
}

swiper, scroll-view {
  flex: 1;
  height: 100%;
  overflow: hidden;
}

/* 单行省略 */
.ellipsis {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* 两行省略 */
.ellipsis-2 {
  display: -webkit-box;
  overflow: hidden;
  text-overflow: ellipsis;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

/* 三行省略 */
.ellipsis-3 {
  display: -webkit-box;
  overflow: hidden;
  text-overflow: ellipsis;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
}

/* 富文本样式 */
.rich-text {
  font-size: 28rpx;
  line-height: 1.6;
  padding: 24rpx 0;
  word-break: break-all;
}
</style>
