# 英语提分快 H5 版

一个基于 Vue.js 的英语学习移动端 H5 应用，提供英语学习、练习、考试等功能。

## 📋 项目简介

英语提分快 H5 版是一个面向移动端的英语学习平台，支持自适应测试、错题本、学习记录、专栏阅读等功能。

## 🛠 技术栈

- **框架**: Vue 2.6.6
- **路由**: Vue Router 3.0.2
- **状态管理**: Vuex 3.1.0
- **HTTP 客户端**: Axios 0.18.0
- **UI 组件**: Vant 2.5.0
- **构建工具**: Vue CLI 3.x
- **样式预处理**: Less
- **其他**: 
  - iScroll (滚动组件)
  - Swiper (轮播组件)
  - ECharts (图表)
  - Moment.js (时间处理)
  - js-cookie (Cookie 管理)

## 📦 环境要求

- Node.js >= 12.x
- npm >= 6.x 或 yarn >= 1.x 或 pnpm

## 🚀 快速开始

### 安装依赖

```bash
# 使用 npm
npm install

# 或使用 yarn
yarn install

# 或使用 pnpm
pnpm install
```

### 开发运行

```bash
npm run dev
```

项目将在 `http://localhost:80` 启动（默认端口 80）

### 构建项目

```bash
# 生产环境构建
npm run build

# 测试环境构建
npm run test
```

### 本地服务器运行

```bash
# 生产环境服务器
npm run server

# 测试环境服务器
npm run start
```

## 📁 项目结构

```
everyday_en_server_h5/
├── config/              # 配置文件
│   ├── env.js          # 环境配置
│   └── url.js          # URL 配置
├── public/             # 静态资源目录
│   ├── index.html      # HTML 模板
│   ├── prod.js         # 生产环境服务器
│   └── test.js         # 测试环境服务器
├── src/
│   ├── api/            # API 接口
│   ├── assets/         # 静态资源（图片、字体等）
│   ├── components/     # 公共组件
│   ├── config/         # 应用配置
│   ├── libs/           # 工具库
│   ├── less/           # 全局样式
│   ├── mock/           # Mock 数据
│   ├── plug/           # 插件（Loading、Message 等）
│   ├── router/         # 路由配置
│   ├── store/          # Vuex 状态管理
│   ├── types/          # TypeScript 类型定义
│   ├── vendors/        # 第三方库入口
│   ├── view/           # 页面组件
│   ├── App.vue         # 根组件
│   └── main.js         # 入口文件
├── tests/              # 测试文件
├── vue.config.js       # Vue CLI 配置
└── package.json        # 项目配置
```

## 🔧 配置说明

### 环境变量

项目支持三种环境：
- `development`: 开发环境
- `testing`: 测试环境
- `production`: 生产环境

### CDN 配置

生产环境使用 CDN 加载以下库：
- Vue
- Vue Router
- Vuex
- Axios
- js-cookie

### 构建优化

- 代码分割（vendor-base、vendor-exten）
- Gzip 压缩
- 代码混淆和压缩
- 生产环境关闭 SourceMap

## 📝 开发规范

### 代码检查

项目使用 ESLint 进行代码检查：

```bash
npm run lint
```

### Git Hooks

项目配置了 pre-commit hook，提交前会自动执行代码检查。

## 🌐 部署

### 生产环境部署

```bash
# 构建生产版本
npm run build

# 或使用部署脚本
./deploy.sh
```

### 测试环境部署

```bash
# 构建测试版本
npm run test

# 或使用测试部署脚本
./deploy-test.sh
```

## 📄 许可证

查看 [LICENSE](LICENSE) 文件了解详情。

## 👤 作者

WangShaoqi <924384288@qq.com>

---

如有问题或建议，欢迎提交 Issue 或 Pull Request。

## ☕ 请作者喝杯奶茶

如果这个项目对你有帮助，欢迎请作者喝杯奶茶 🥤

<div align="center">
  <img src="https://raw.githubusercontent.com/RiverGodo/gallery/main/pay.png" alt="请作者喝杯奶茶" width="400">
</div>

---