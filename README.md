# 汐式起始页

## 一个简洁的本地起始页

![Vue](https://img.shields.io/badge/Vue-3.5.34-brightgreen)
![TypeScript](https://img.shields.io/badge/TypeScript-6.0.3-blue)
![Vite](https://img.shields.io/badge/Vite-8.0.11-purple)
![License](https://img.shields.io/badge/License-MIT-orange)

### 📖 项目介绍

一个现代化、高个性化配置的浏览器起始页应用

### 🛠️ 技术栈

- **前端框架**: Vue 3.5.34 (Composition API)
- **开发语言**: TypeScript 6.0.3
- **构建工具**: Vite 8.0.11
- **路由管理**: Vue Router 4.6.4
- **本地数据存储**: Dexie 4.4.3
- **动画**: GSAP 3.15.0
- **工具库**: Lodash 4.18.1

### 👀 快速预览

![主页](docs/assets/homepage.png)
![设置页面-关于](docs/assets/AboutSettingsPage.png)
![设置页面-书签](docs/assets/TabBarSettingsPage.png)

### 📦 安装与运行

#### 环境要求

- Node.js >= 18.x
- npm >= 8.x

#### 快速开始

1. **克隆项目**
   ```bash
    git clone https://gitee.com/ymlku/tide_start_page.git
    cd tide_start_page
    ```
2. **安装依赖**
   ```bash
   npm install
   ```
3. **启动开发服务器**
   ```bash
   npm run dev
   ```
4. **构建生产版本**
   ```bash
   npm run build
   ```

### 📅 后续计划
- [x] 书签栏组件
- [ ] 自动获取书签图标和手动设置图标
- [ ] 自定义壁纸功能
- [ ] 翻译器组件
- [ ] 搜索引擎设置(根据地区使用不同的搜索引擎)
- [ ] 自定义搜索栏头部logo功能
- [ ] 自动追焦功能开关
- [ ] 鼠标移入书签栏显示书签名开关
- [ ] 锁焦到搜索栏背景模糊开关
- [ ] 自定义搜索引擎模式(可添加更多搜索引擎)