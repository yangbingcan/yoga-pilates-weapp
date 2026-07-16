# 字体规范

## 一、字体族

| 用途 | 字体族 | 说明 |
|------|--------|------|
| 标题/正文 | `-apple-system, "PingFang SC", "Microsoft YaHei", sans-serif` | 微信小程序系统默认字体，兼容iOS/Android |
| 数字 | `"DIN Alternate", "SF Mono", "Roboto Mono", monospace` | 金额、统计数字、时间 |
| 数字（备选） | `-apple-system, "PingFang SC", sans-serif` | 兼容性备选方案 |

## 二、字号层级

| 层级 | 名称 | 字号 | 行高 | 字重 | 使用场景 |
|------|------|------|------|------|---------|
| L1 | 超大标题 | 48rpx | 64rpx | 700 | 页面主标题、数字大屏 |
| L2 | 大标题 | 40rpx | 56rpx | 600 | 板块标题、弹窗标题 |
| L3 | 标题 | 36rpx | 48rpx | 600 | 卡片标题、列表标题 |
| L4 | 小标题 | 32rpx | 44rpx | 500 | 二级标题、导航栏标题 |
| L5 | 正文 | 28rpx | 40rpx | 400 | 正文内容、描述文字 |
| L6 | 辅助文字 | 24rpx | 36rpx | 400 | 辅助说明、标签、时间 |
| L7 | 小字 | 22rpx | 32rpx | 400 | 徽章、角标、备注 |

## 三、字重规范

| 字重值 | 名称 | 使用场景 |
|--------|------|---------|
| 400 | Regular | 正文、描述 |
| 500 | Medium | 小标题、按钮文字 |
| 600 | Semi-Bold | 标题、强调文字 |
| 700 | Bold | 大标题、数字大屏 |

## 四、特殊文字样式

### 4.1 金额数字

```css
.price-number {
  font-family: "DIN Alternate", "SF Mono", monospace;
  font-size: 48rpx;
  font-weight: 700;
  color: #C4956C;
  letter-spacing: -1rpx;
}
```

### 4.2 统计数字

```css
.stat-number {
  font-family: "DIN Alternate", "SF Mono", monospace;
  font-size: 56rpx;
  font-weight: 700;
  color: #2D3436;
}
```

### 4.3 时间显示

```css
.time-text {
  font-family: "DIN Alternate", "SF Mono", monospace;
  font-size: 28rpx;
  font-weight: 500;
  color: #4A4A4A;
}
```

## 五、文字颜色规范

| 用途 | 色值 | 对应层级 |
|------|------|---------|
| 主标题 | `#2D3436` | L1-L3 |
| 正文 | `#4A4A4A` | L4-L5 |
| 辅助文字 | `#8A8A8A` | L6-L7 |
| 链接文字 | `#6B8E7F` | 任意 |
| 价格/强调 | `#C4956C` | 数字专用 |
| 禁用文字 | `#B5B5B5` | 任意 |
