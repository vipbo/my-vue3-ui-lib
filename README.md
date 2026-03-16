## my-vue3-ui-lib

一个基于 **Vue 3 + Vite + Storybook** 搭建的轻量级 UI 组件库示例项目，用于演示如何开发组件并通过 Storybook 进行文档化展示与交互预览。

目前内置了两个基础组件：

- **Button**：基础按钮组件，支持在 Storybook 中查看不同状态和用法。
- **Tag**：标签组件，支持展示不同类型/样式的标签。

### 本地运行

在项目根目录下先安装依赖：

```bash
pnpm install
# 或者
npm install
```

启动组件库开发环境（Vite）：

```bash
npm run dev
```

启动 Storybook 文档预览：

```bash
npm run storybook
```

打包组件库：

```bash
npm run build
```

构建 Storybook 静态站点：

```bash
npm run build-storybook
```

### 项目特性

- **Vue 3 + Vite**：快速开发与构建体验。
- **Storybook 集成**：通过 `Button` / `Tag` 等组件的 stories，进行文档化预览、交互测试与 UI 对比。
- **测试集成**：使用 Vitest 及 `@storybook/addon-vitest`，支持对 stories 进行测试（见 `vite.config.js` 中的 `storybookTest` 配置）。

你可以在 `src/lib` 中编写/扩展组件，在 `src/stories` 中为组件补充或完善 Storybook 文档和用例。

# Vue 3 + Vite

This template should help get you started developing with Vue 3 in Vite. The template uses Vue 3 `<script setup>` SFCs, check out the [script setup docs](https://v3.vuejs.org/api/sfc-script-setup.html#sfc-script-setup) to learn more.

Learn more about IDE Support for Vue in the [Vue Docs Scaling up Guide](https://vuejs.org/guide/scaling-up/tooling.html#ide-support).
