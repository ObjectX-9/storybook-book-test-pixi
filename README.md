# PixiJS API Demo Project

这是一个用于测试和展示 PixiJS 8 所有 API 的 demo 项目，使用 Storybook + React + Vite + pnpm 技术栈构建。

## 技术栈

- **PixiJS 8.0.0** - 2D WebGL 渲染引擎
- **React 18** - UI 框架
- **Vite** - 构建工具
- **Storybook 7** - 组件开发环境
- **TypeScript** - 类型安全
- **pnpm** - 包管理器

## 快速开始

### 安装依赖

```bash
pnpm install
```

### 运行开发服务器

```bash
pnpm dev
```

### 运行 Storybook

```bash
pnpm storybook
```

## 项目结构

```
├── src/
│   ├── components/
│   │   └── PixiCanvas.tsx          # PixiJS 画布组件
│   ├── stories/                    # Storybook 故事文件
│   │   ├── BasicShapes.stories.tsx # 基础图形
│   │   ├── Sprites.stories.tsx     # 精灵
│   │   ├── Text.stories.tsx        # 文本
│   │   ├── Containers.stories.tsx  # 容器
│   │   ├── Filters.stories.tsx     # 滤镜
│   │   ├── Interaction.stories.tsx # 交互
│   │   ├── Animation.stories.tsx   # 动画
│   │   └── ParticleSystem.stories.tsx # 粒子系统
│   ├── App.tsx                     # 主应用
│   └── main.tsx                    # 入口文件
├── .storybook/                     # Storybook 配置
├── package.json
├── vite.config.ts
└── tsconfig.json
```

## PixiJS API 覆盖

### 已实现的 API 演示

1. **基础图形 (Graphics)**
   - 矩形、圆形、多边形
   - 圆角矩形、椭圆
   - 多种图形组合

2. **精灵 (Sprites)**
   - 基础精灵创建
   - 变换操作（缩放、旋转、位移）
   - 着色和动画

3. **文本 (Text)**
   - 基础文本渲染
   - 样式设置（字体、颜色、描边）
   - 渐变和阴影效果

4. **容器 (Containers)**
   - 基础容器操作
   - 嵌套容器
   - 容器变换和动画

5. **滤镜 (Filters)**
   - 模糊滤镜
   - 颜色矩阵滤镜
   - 多滤镜组合
   - 动画滤镜效果

6. **交互 (Interaction)**
   - 点击事件
   - 拖拽功能
   - 悬停效果

7. **动画 (Animation)**
   - 旋转动画
   - 物理模拟（弹跳球）
   - 正弦波动画

8. **粒子系统 (Particle System)**
   - 简单粒子效果
   - 烟花粒子系统

### 待扩展的 API

- Textures 和 RenderTextures
- Masks 遮罩
- Graphics 高级绘图
- Loader 资源加载
- Sound 音频（需要额外插件）
- Mesh 网格
- TilingSprite 平铺精灵
- AnimatedSprite 动画精灵序列

## 开发指南

### 添加新的 API 演示

1. 在 `src/stories/` 目录下创建新的 `.stories.tsx` 文件
2. 使用 `PixiCanvas` 组件作为基础
3. 在 `onAppReady` 回调中编写 PixiJS 代码
4. 导出多个 Story 展示不同用法

### 示例代码结构

```typescript
import type { Meta, StoryObj } from '@storybook/react';
import * as PIXI from 'pixi.js';
import { PixiCanvas } from '../components/PixiCanvas';

const meta: Meta<typeof PixiCanvas> = {
  title: 'PixiJS/YourFeature',
  component: PixiCanvas,
};

export default meta;
type Story = StoryObj<typeof meta>;

export const BasicExample: Story = {
  args: {
    onAppReady: (app: PIXI.Application) => {
      // 你的 PixiJS 代码
    }
  }
};
```

## 构建和部署

### 构建应用

```bash
pnpm build
```

### 构建 Storybook

```bash
pnpm build-storybook
```

## 贡献

欢迎提交 PR 来添加更多 PixiJS API 的演示！

## 许可证

MIT