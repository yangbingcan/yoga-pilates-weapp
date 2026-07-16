<template>
  <view class="page-profile">
    <view class="profile-card">
      <view class="avatar-row" @click="handleChooseAvatar">
        <text class="row-label">头像</text>
        <view class="avatar-box">
          <image :src="form.avatar" mode="aspectFill" v-if="form.avatar" />
          <view class="avatar-placeholder" v-else>👤</view>
        </view>
      </view>
      <view class="form-row">
        <text class="row-label">昵称</text>
        <input class="row-input" v-model="form.nickname" placeholder="请输入昵称" />
      </view>
      <view class="form-row">
        <text class="row-label">手机号</text>
        <input class="row-input" v-model="form.phone" placeholder="请输入手机号" type="number" maxlength="11" />
      </view>
      <view class="form-row" @click="handleSelectSex">
        <text class="row-label">性别</text>
        <text class="row-value">{{ form.sex === 1 ? '男' : form.sex === 2 ? '女' : '未设置' }}</text>
      </view>
    </view>
    <view class="btn-save" @click="handleSave">保存</view>
  </view>
</template>
<script>
export default {
  data() {
    return { form: { avatar: '', nickname: '', phone: '', sex: 0 } }
  },
  methods: {
    handleChooseAvatar() { uni.showToast({ title: '选择头像功能开发中', icon: 'none' }) },
    handleSelectSex() {
      uni.showActionSheet({
        itemList: ['男', '女'],
        success: (res) => { this.form.sex = res.tapIndex + 1 },
      })
    },
    handleSave() { uni.showToast({ title: '保存成功', icon: 'success' }); setTimeout(() => uni.navigateBack(), 1500) },
  },
}
</script>
<style lang="scss" scoped>
.page-profile { padding: 24rpx 32rpx; background: #F8F6F3; min-height: 100vh; }
.profile-card { background: #fff; border-radius: 20rpx; overflow: hidden; margin-bottom: 40rpx; box-shadow: 0 2rpx 12rpx rgba(0,0,0,0.04); }
.avatar-row { display: flex; align-items: center; justify-content: space-between; padding: 24rpx 32rpx; border-bottom: 2rpx solid #F0F0EC; }
.avatar-box { width: 100rpx; height: 100rpx; border-radius: 50%; overflow: hidden; }
.avatar-placeholder { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; font-size: 40rpx; background: #F8F6F3; }
.form-row { display: flex; align-items: center; padding: 28rpx 32rpx; border-bottom: 2rpx solid #F0F0EC; }
.form-row:last-child { border-bottom: none; }
.row-label { font-size: 28rpx; color: #2D2D2D; width: 140rpx; flex-shrink: 0; }
.row-input { flex: 1; font-size: 28rpx; color: #333; text-align: right; }
.row-value { flex: 1; font-size: 28rpx; color: #999; text-align: right; }
.btn-save { height: 88rpx; line-height: 88rpx; background: #6B8E7F; color: #fff; border-radius: 44rpx; font-size: 32rpx; font-weight: 500; text-align: center; }
</style>
