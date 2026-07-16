# 项目配置

> 本文件存放项目特有配置，通用规范见 `.trae/rules/project_rules.md`。
> 新项目启动时，根据实际情况修改本文件内容。

---

## 基本信息

| 项目 | 内容 |
|------|------|
| 项目名称 | 瑜伽普拉提馆小程序 |
| 技术栈 | uniapp + Vue3 + JavaScript + Pinia + uniCloud |
| 目标平台 | 微信小程序 |
| 源码目录 | `yoga/src/` |
| 编译输出 | `yoga/dist/dev/mp-weixin/` |
| 参考项目 | fitness-weapp-main（前端架构参考）、wechat-yoga-miniprogram-main（业务功能参考） |

---

## 注释规范配置

### 文件头注释格式

| 语言 | 格式 | 示例 |
|------|------|------|
| JavaScript/Vue | `/** @file 简短中文描述 */` | `/** @file 首页 - 展示轮播图、课程推荐和门店信息 */` |

### 豁免文件

`*.d.ts`（纯类型声明）、`*.css`、`*.scss`、`*.json`、自动生成的文件

---

## 版本管理配置

### 当前版本

| 端 | 当前版本 | 版本文件位置 |
|----|---------|------------|
| 微信小程序 | v1.0.0 | `specs/releases/v1.0.0.md` |

### 版本号同步文件

| 文件 | 字段 |
|------|------|
| `yoga/package.json` | `version` |

---

## 主题色配置

| 色彩角色 | 色值 | 用途 |
|----------|------|------|
| 鼠尾草绿 | `#6B8E7F` | 主色调，导航栏、按钮、强调元素 |
| 暖金 | `#C4956C` | 辅助色，点缀、标签、特殊提示 |
| 米白 | `#F8F6F3` | 背景色，页面底色 |

---

## 开发范围

- C端用户小程序（课程预约、会员卡管理、教练查看、门店导航等）
- B端管理后台（课程管理、预约管理、会员管理、数据统计等）
- 数据统计看板（营业数据、会员分析、课程热度等）

---

## 项目目录结构概览

```
yoga/                          # 项目根目录
├── .trae/                     # 开发流程规则和技能
│   ├── rules/project_rules.md # 开发流程规范
│   └── skills/                # SpecForge 技能仓库
├── specs/                     # 项目规范和规划文档
│   ├── features/              # 功能级文档
│   ├── ui-design/             # UI设计规范
│   ├── releases/              # 版本发布文档
│   ├── GUARDRAILS.md          # 边界守卫协议
│   ├── PROJECT-CONTEXT.md     # 项目上下文协议
│   └── project_config.md      # 项目配置（本文件）
├── docs/                      # 项目文档
│   ├── 系统概述/               # 全局性需求文档
│   ├── 开发记录/               # 开发过程记录
│   ├── BUG修复文档/            # BUG修复报告
│   ├── 部署文档/               # 部署相关文档
│   ├── 技术文档/               # 技术说明文档
│   └── 开发文档/               # 开发辅助文档
├── templates/                 # 固定资源模板
│   ├── ui-design-data/        # UI设计数据素材
│   ├── project/               # 项目级模板
│   ├── feature/               # 功能级模板
│   └── workflow/              # 工作流模板
├── yoga/                      # uni-app 项目源码
│   ├── src/                   # 源代码
│   │   ├── api/mock/          # Mock 数据接口
│   │   ├── components/        # 公共组件
│   │   ├── interceptors/      # 拦截器
│   │   ├── pages/             # 页面
│   │   ├── store/             # Pinia 状态管理
│   │   ├── style/             # 全局样式
│   │   ├── utils/             # 工具函数
│   │   ├── App.vue            # 应用入口
│   │   ├── main.js            # 主入口
│   │   ├── pages.json         # 页面路由配置
│   │   └── manifest.json      # 应用配置
│   ├── dist/dev/mp-weixin/    # 编译输出目录
│   └── package.json           # 依赖管理
└── 参考/                      # 参考项目
    ├── fitness-weapp-main/    # 前端架构参考
    └── wechat-yoga-miniprogram-main/ # 业务功能参考
```
