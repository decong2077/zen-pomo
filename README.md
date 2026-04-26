# Web 极简番茄时钟 (Minimalist Pomodoro Timer)

这是一个基于 React 18 和 TypeScript 构建的高性能、精准番茄时钟网页应用。它旨在通过科学的时间管理方法（番茄工作法）帮助用户提升工作效率。

## 🚀 核心特性

- **🎯 三种专注模式：** 支持工作 (Work)、短休 (Short Break) 和长休 (Long Break) 模式切换。
- **⏱️ 精准计时系统：** 采用基于时间戳（Timestamp Diff）的计算方案，即使浏览器标签页在后台运行，计时也绝对精准。
- **⚙️ 高度可定制：** 用户可以根据个人习惯自由调整每个阶段的时长，并支持“自动开始下一轮”。
- **🎨 个性化 UI：** 界面颜色随模式自动切换，支持平滑的主题过渡动画。
- **💾 数据持久化：** 所有设置和已完成的番茄钟统计均自动保存至浏览器的 `LocalStorage`。
- **🔔 音频提醒：** 倒计时结束时自动播放提示音。
- **📌 标题同步：** 网页标签实时显示剩余时间。

## 🛠️ 技术栈

- **前端框架:** React 18
- **开发语言:** TypeScript
- **构建工具:** Vite
- **测试框架:** Vitest + JSDOM
- **图标库:** Lucide-React
- **样式方案:** CSS Modules + CSS Variables

## 📦 快速开始

### 安装依赖
```bash
npm install
```

### 开发模式
```bash
npm run dev
```

### 运行测试
```bash
npm test
```

### 生产环境构建
```bash
npm run build
```

## 📄 许可

MIT License
