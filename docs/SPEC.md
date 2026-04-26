# 规范：Web 极简番茄时钟

## 目标
构建一个功能丰富、视觉可定制的番茄时钟网页应用，支持工作/休息循环管理、个性化设置及数据持久化。

## 技术栈
- **框架:** React 18 (Vite)
- **语言:** TypeScript
- **样式:** CSS Modules + CSS Variables (用于主题定制)
- **图标:** Lucide-React
- **持久化:** Browser LocalStorage

## 核心功能
- **计时器:** 支持 25/5/15 默认周期，支持手动启动/暂停/重置。
- **自定义设置:** 用户可自由调整工作、短休、长休的时长。
- **音频提醒:** 计时结束时播放提示音。
- **持久化:** 自动保存用户设置和已完成的番茄数（Pomodoro Count）。
- **个性化 UI:** 
  - 支持切换主题颜色。
  - 网页标题同步倒计时。
  - 响应式布局，适配手机和电脑。

## 项目结构
```
src/
  components/
    Timer/        → 倒计时核心组件
    Controls/     → 播放/暂停/跳过按钮
    Settings/     → 自定义时长与主题设置
    Stats/        → 番茄数统计展示
  hooks/
    useTimer      → 计时逻辑核心 Hook
    useLocalStorage → 持久化 Hook
  assets/
    sounds/       → 提醒音效文件
  styles/
    themes.css    → 颜色变量定义
    App.module.css
```

## 成功标准
- [ ] 计时器精准倒计时并在结束时触发提示音。
- [ ] 用户修改的时长和主题在刷新页面后依然保留。
- [ ] 番茄数统计能正确累加。
- [ ] UI 在不同屏幕尺寸下表现一致。

## 边界
- **必须:** 遵循移动优先设计（Mobile-First）。
- **询问:** 是否需要增加“自动开始下一轮”的开关？
- **禁止:** 不使用大型状态管理库（如 Redux），仅使用原生 Context/Hooks。
