# 老物件鉴学馆 Demo Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 基于既有设计文档实现一个可演示的传统手工艺展示与教程网站，覆盖全部规划页面与核心内容。

**Architecture:** 采用 React + TypeScript + Vite 的纯前端架构，所有内容使用本地静态数据驱动，确保页面切换流畅、部署简单、比赛展示稳定。通过统一布局、卡片系统和教程时间线组件构建完整的信息展示闭环。

**Tech Stack:** React 18、TypeScript、Vite、Tailwind CSS、react-router-dom、zustand、Vitest、Testing Library

## Global Constraints

- 固定覆盖 `山东、河南、江苏、浙江、四川、云南` 6 个地区
- 每个地区固定展示 3 个代表工艺，共 18 个工艺条目
- 至少实现 3 个完整教程页
- 页面全部使用中文
- 不实现登录、评论、收藏、后台、电商功能
- 必须突出 AI 在资料整理、步骤拆解、步骤配图中的价值表达

---

### Task 1: 初始化项目与测试基线

**Files:**
- Create: `package.json` 及 vite 模板默认文件
- Create: `src/`
- Test: `src/test/setup.ts`

**Interfaces:**
- Consumes: 无
- Produces: React + TypeScript 前端项目、可运行的 Vitest 测试环境

- [ ] 使用 `react-ts` 模板初始化项目
- [ ] 安装项目依赖
- [ ] 配置路由、Tailwind、Vitest 与测试入口
- [ ] 运行基础测试与检查命令，确认工程可正常开发

### Task 2: 先写失败测试，再定义内容数据

**Files:**
- Create: `src/data/siteContent.ts`
- Create: `src/data/siteContent.test.ts`

**Interfaces:**
- Consumes: Task 1 生成的测试环境
- Produces: 6 地区、18 工艺、3 教程、本地查询辅助函数

- [ ] 编写失败测试，断言地区数量、工艺数量、教程数量与云南扎染教程存在
- [ ] 运行测试并确认失败
- [ ] 编写最小内容数据与查询函数实现
- [ ] 再次运行测试并确认通过

### Task 3: 先写失败测试，再实现站点框架和导航

**Files:**
- Create: `src/components/layout/SiteShell.tsx`
- Create: `src/components/layout/SiteHeader.tsx`
- Create: `src/components/layout/SiteFooter.tsx`
- Create: `src/app/router.tsx`
- Create: `src/pages/*.tsx`
- Test: `src/app/router.test.tsx`

**Interfaces:**
- Consumes: Task 2 的内容数据
- Produces: 全站路由与统一布局

- [ ] 编写失败测试，断言首页与导航菜单可渲染
- [ ] 运行测试并确认失败
- [ ] 实现站点布局、导航、页脚和路由骨架
- [ ] 运行测试并确认通过

### Task 4: 先写失败测试，再实现首页与总览页

**Files:**
- Create: `src/components/cards/*.tsx`
- Create: `src/components/sections/*.tsx`
- Modify: `src/pages/HomePage.tsx`
- Modify: `src/pages/RegionsPage.tsx`
- Modify: `src/pages/CraftsPage.tsx`
- Modify: `src/pages/TutorialsPage.tsx`
- Test: `src/pages/HomePage.test.tsx`

**Interfaces:**
- Consumes: Task 2 数据、Task 3 路由与布局
- Produces: 首页、地区总览、工艺总览、教程总览

- [ ] 编写失败测试，断言首页存在品牌标题、6 地区入口与 AI 说明区
- [ ] 运行测试并确认失败
- [ ] 实现首页与三类总览页内容
- [ ] 运行测试并确认通过

### Task 5: 先写失败测试，再实现详情页和专题页

**Files:**
- Modify: `src/pages/RegionDetailPage.tsx`
- Modify: `src/pages/CraftDetailPage.tsx`
- Modify: `src/pages/TutorialDetailPage.tsx`
- Modify: `src/pages/TopicsPage.tsx`
- Modify: `src/pages/AboutPage.tsx`
- Create: `src/components/tutorial/*.tsx`
- Test: `src/pages/TutorialDetailPage.test.tsx`

**Interfaces:**
- Consumes: Task 2 数据、Task 3 路由、Task 4 卡片组件
- Produces: 所有详情页、专题页、关于页

- [ ] 编写失败测试，断言教程详情页包含步骤、AI 配图提示和避坑提醒
- [ ] 运行测试并确认失败
- [ ] 实现地区详情、工艺详情、教程详情、专题页、关于页
- [ ] 运行测试并确认通过

### Task 6: 视觉强化、检查与演示验证

**Files:**
- Modify: `src/index.css`
- Modify: `src/pages/**/*.tsx`

**Interfaces:**
- Consumes: 前面所有任务成果
- Produces: 高质量 demo 视觉表现与验证结果

- [ ] 统一主题色、排版、纹理背景、卡片状态与响应式细节
- [ ] 执行 `npm run test`
- [ ] 执行 `npm run check`
- [ ] 启动开发服务器并进行页面联调验证
