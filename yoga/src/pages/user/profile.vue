<!-- @file 个人信息页 - 编辑用户资料 -->
<template>
  <view class="page-profile">
    <view class="profile-card">
      <view class="avatar-row" @click="handleChooseAvatar">
        <text class="row-label">头像</text>
        <view class="avatar-box">
          <image :src="form.avatar" mode="aspectFill" v-if="form.avatar" @error="onAvatarError" />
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
      <view class="form-row">
        <text class="row-label">生日</text>
        <picker mode="date" :value="form.birthday" @change="handleBirthdayChange">
          <text class="row-value">{{ form.birthday || '请选择' }}</text>
        </picker>
      </view>
    </view>

    <view class="profile-card">
      <view class="form-row">
        <text class="row-label">身高(cm)</text>
        <input class="row-input" v-model="form.height" placeholder="选填" type="number" />
      </view>
      <view class="form-row">
        <text class="row-label">体重(kg)</text>
        <input class="row-input" v-model="form.weight" placeholder="选填" type="digit" />
      </view>
    </view>

    <view class="btn-save" :class="{ disabled: saving }" @click="handleSave">
      <text v-if="!saving">保存</text>
      <text v-else>保存中...</text>
    </view>
  </view>
</template>

<script>
import { getProfile, saveProfile } from '@/api/mock/user'
import { useUserStore } from '@/store/user'

export default {
  data() {
    return {
      form: {
        avatar: '',
        nickname: '',
        phone: '',
        sex: 0,
        birthday: '',
        height: '',
        weight: '',
      },
      saving: false,
    }
  },
  onLoad() {
    this.loadProfile()
  },
  methods: {
    async loadProfile() {
      const profile = await getProfile()
      this.form = {
        avatar: profile.avatar || '',
        nickname: profile.nickname || '',
        phone: profile.phone || '',
        sex: profile.sex || 0,
        birthday: profile.birthday || '',
        height: profile.height ? String(profile.height) : '',
        weight: profile.weight ? String(profile.weight) : '',
      }
    },
    onAvatarError() { this.form.avatar = '' },
    handleChooseAvatar() {
      uni.chooseImage({
        count: 1,
        sizeType: ['compressed'],
        success: (res) => {
          this.form.avatar = res.tempFilePaths[0]
        },
      })
    },
    handleSelectSex() {
      uni.showActionSheet({
        itemList: ['男', '女'],
        success: (res) => { this.form.sex = res.tapIndex + 1 },
      })
    },
    handleBirthdayChange(e) {
      this.form.birthday = e.detail.value
    },
    async handleSave() {
      if (this.saving) return
      if (!this.form.nickname.trim()) {
        uni.showToast({ title: '请输入昵称', icon: 'none' })
        return
      }
      this.saving = true
      try {
        await saveProfile(this.form)
        // 同步更新 store
        const userStore = useUserStore()
        const currentInfo = userStore.userInfo
        userStore.setUserInfo({
          ...currentInfo,
          nickname: this.form.nickname,
          avatar: this.form.avatar,
          phone: this.form.phone,
        })
        uni.showToast({ title: '保存成功', icon: 'success' })
        setTimeout(() => uni.navigateBack(), 1500)
      } catch (e) {
        uni.showToast({ title: '保存失败', icon: 'none' })
      } finally {
        this.saving = false
      }
    },
  },
}
</script>

<style lang="scss" scoped>
.page-profile { padding: 24rpx 32rpx; background: #F8F6F3; min-height: 100vh; }
.profile-card { background: #fff; border-radius: 20rpx; overflow: hidden; margin-bottom: 24rpx; box-shadow: 0 2rpx 12rpx rgba(0,0,0,0.04); }
.avatar-row { display: flex; align-items: center; justify-content: space-between; padding: 24rpx 32rpx; border-bottom: 2rpx solid #F0F0EC; }
.avatar-box { width: 100rpx; height: 100rpx; border-radius: 50%; overflow: hidden; }
.avatar-placeholder { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; font-size: 40rpx; background: #F8F6F3; }
.form-row { display: flex; align-items: center; padding: 28rpx 32rpx; border-bottom: 2rpx solid #F0F0EC; }
.form-row:last-child { border-bottom: none; }
.row-label { font-size: 28rpx; color: #2D2D2D; width: 140rpx; flex-shrink: 0; }
.row-input { flex: 1; font-size: 28rpx; color: #333; text-align: right; }
.row-value { flex: 1; font-size: 28rpx; color: #999; text-align: right; }
.btn-save { height: 88rpx; line-height: 88rpx; background: #6B8E7F; color: #fff; border-radius: 44rpx; font-size: 32rpx; font-weight: 500; text-align: center; margin-top: 16rpx; &.disabled { opacity: 0.6; } }
</style>
