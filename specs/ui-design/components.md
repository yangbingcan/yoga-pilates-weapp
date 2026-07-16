# 组件规范

> 基于 uniapp + Vue3 微信小程序平台，使用 rpx 单位。

## 一、容器组件

### 1.1 页面容器

```css
.page-container {
  min-height: 100vh;
  background-color: #F8F6F3;
  padding: 32rpx;
  box-sizing: border-box;
}
```

### 1.2 卡片容器

```css
.card {
  background-color: #FFFFFF;
  border-radius: 24rpx;
  padding: 32rpx;
  box-shadow: 0 4rpx 16rpx rgba(107, 142, 127, 0.08);
}

.card-nopadding {
  background-color: #FFFFFF;
  border-radius: 24rpx;
  box-shadow: 0 4rpx 16rpx rgba(107, 142, 127, 0.08);
  overflow: hidden;
}
```

### 1.3 分区标题

```css
.section-title {
  font-size: 36rpx;
  font-weight: 600;
  color: #2D3436;
  margin-bottom: 24rpx;
  display: flex;
  align-items: center;
}

.section-title::before {
  content: '';
  width: 8rpx;
  height: 32rpx;
  background-color: #6B8E7F;
  border-radius: 4rpx;
  margin-right: 16rpx;
}
```

## 二、按钮组件

### 2.1 主按钮

```css
.btn-primary {
  background-color: #6B8E7F;
  color: #FFFFFF;
  border-radius: 16rpx;
  padding: 24rpx 48rpx;
  font-size: 32rpx;
  font-weight: 500;
  text-align: center;
  border: none;
}

.btn-primary::after {
  border: none;
}

.btn-primary:active {
  background-color: #4A6B5C;
  opacity: 0.9;
}

.btn-primary[disabled] {
  background-color: #9BB5A8;
  color: rgba(255, 255, 255, 0.7);
}
```

### 2.2 次按钮

```css
.btn-secondary {
  background-color: #FFFFFF;
  color: #6B8E7F;
  border: 2rpx solid #6B8E7F;
  border-radius: 16rpx;
  padding: 22rpx 46rpx;
  font-size: 32rpx;
  font-weight: 500;
  text-align: center;
}

.btn-secondary::after {
  border: none;
}
```

### 2.3 金色按钮（VIP/支付场景）

```css
.btn-gold {
  background-color: #C4956C;
  color: #FFFFFF;
  border-radius: 16rpx;
  padding: 24rpx 48rpx;
  font-size: 32rpx;
  font-weight: 500;
  text-align: center;
  border: none;
}
```

### 2.4 文字按钮

```css
.btn-text {
  color: #6B8E7F;
  font-size: 28rpx;
  padding: 16rpx 24rpx;
  background: transparent;
  border: none;
}

.btn-text::after {
  border: none;
}
```

## 三、列表组件

### 3.1 课程列表项

```css
.course-item {
  display: flex;
  flex-direction: column;
  background-color: #FFFFFF;
  border-radius: 24rpx;
  padding: 32rpx;
  margin-bottom: 24rpx;
  box-shadow: 0 4rpx 16rpx rgba(107, 142, 127, 0.08);
}

.course-item-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16rpx;
}

.course-item-time {
  font-family: "DIN Alternate", "SF Mono", monospace;
  font-size: 28rpx;
  color: #4A4A4A;
  font-weight: 500;
}

.course-item-name {
  font-size: 32rpx;
  font-weight: 600;
  color: #2D3436;
  margin-bottom: 12rpx;
}

.course-item-info {
  display: flex;
  align-items: center;
  gap: 16rpx;
  font-size: 24rpx;
  color: #8A8A8A;
}
```

### 3.2 通用列表项

```css
.list-item {
  display: flex;
  align-items: center;
  padding: 32rpx;
  background-color: #FFFFFF;
  border-bottom: 1rpx solid #EAEAE8;
}

.list-item:last-child {
  border-bottom: none;
}

.list-item-label {
  font-size: 28rpx;
  color: #4A4A4A;
  flex-shrink: 0;
}

.list-item-value {
  font-size: 28rpx;
  color: #8A8A8A;
  text-align: right;
  flex: 1;
}
```

## 四、表单组件

### 4.1 输入框

```css
.input-field {
  background-color: #F8F6F3;
  border: 2rpx solid #EAEAE8;
  border-radius: 16rpx;
  padding: 24rpx 32rpx;
  font-size: 28rpx;
  color: #2D3436;
  width: 100%;
  box-sizing: border-box;
}

.input-field:focus {
  border-color: #6B8E7F;
  background-color: #FFFFFF;
}
```

### 4.2 搜索框

```css
.search-bar {
  display: flex;
  align-items: center;
  background-color: #F8F6F3;
  border-radius: 32rpx;
  padding: 16rpx 32rpx;
  gap: 16rpx;
}

.search-bar-input {
  font-size: 28rpx;
  color: #2D3436;
  flex: 1;
}
```

## 五、标签/徽章组件

### 5.1 课程类型标签

```css
.tag-group {
  display: inline-flex;
  align-items: center;
  padding: 6rpx 16rpx;
  border-radius: 8rpx;
  font-size: 22rpx;
  font-weight: 500;
}

.tag-group {
  background-color: #E8F0EC;
  color: #6B8E7F;
}

.tag-private {
  background-color: #F5EBE0;
  color: #C4956C;
}

.tag-trial {
  background-color: #FDF6E8;
  color: #E8A838;
}
```

### 5.2 难度标签

```css
.tag-difficulty {
  display: inline-flex;
  align-items: center;
  padding: 6rpx 16rpx;
  border-radius: 8rpx;
  font-size: 22rpx;
}

.tag-beginner {
  background-color: #E8F5EE;
  color: #5BA882;
}

.tag-intermediate {
  background-color: #FDF6E8;
  color: #E8A838;
}

.tag-advanced {
  background-color: #FBEAEA;
  color: #D96B6B;
}
```

### 5.3 状态徽章

```css
.badge {
  display: inline-flex;
  align-items: center;
  padding: 8rpx 20rpx;
  border-radius: 999rpx;
  font-size: 22rpx;
  font-weight: 500;
}

.badge-success {
  background-color: #E8F5EE;
  color: #5BA882;
}

.badge-warning {
  background-color: #FDF6E8;
  color: #E8A838;
}

.badge-danger {
  background-color: #FBEAEA;
  color: #D96B6B;
}
```

## 六、头像组件

```css
.avatar {
  border-radius: 50%;
  background-color: #E8F0EC;
  overflow: hidden;
}

.avatar-sm { width: 64rpx; height: 64rpx; }
.avatar-md { width: 96rpx; height: 96rpx; }
.avatar-lg { width: 128rpx; height: 128rpx; }
.avatar-xl { width: 160rpx; height: 160rpx; }
```

## 七、底部导航（TabBar）

| Tab | 图标 | 文字 | 选中色 | 未选中色 |
|-----|------|------|--------|---------|
| 首页 | home | 首页 | `#6B8E7F` | `#B5B5B5` |
| 预约 | calendar | 预约 | `#6B8E7F` | `#B5B5B5` |
| 记录 | chart | 记录 | `#6B8E7F` | `#B5B5B5` |
| 我的 | user | 我的 | `#6B8E7F` | `#B5B5B5` |

## 八、弹窗组件

```css
.modal-mask {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999;
}

.modal-container {
  background-color: #FFFFFF;
  border-radius: 32rpx;
  width: 600rpx;
  padding: 48rpx;
  box-shadow: 0 16rpx 48rpx rgba(107, 142, 127, 0.16);
}

.modal-title {
  font-size: 36rpx;
  font-weight: 600;
  color: #2D3436;
  text-align: center;
  margin-bottom: 24rpx;
}

.modal-content {
  font-size: 28rpx;
  color: #4A4A4A;
  text-align: center;
  margin-bottom: 40rpx;
  line-height: 40rpx;
}

.modal-actions {
  display: flex;
  gap: 24rpx;
}
```

## 九、空状态

```css
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 96rpx 48rpx;
}

.empty-state-icon {
  width: 160rpx;
  height: 160rpx;
  margin-bottom: 32rpx;
  opacity: 0.5;
}

.empty-state-text {
  font-size: 28rpx;
  color: #B5B5B5;
}
```
