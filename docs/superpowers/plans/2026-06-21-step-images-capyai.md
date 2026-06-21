# Step Images CapyAI Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 为 3 套教程的 15 个步骤生成真实配图，并把教程页从提示词文字展示切换为图片展示。

**Architecture:** 使用 CapyAI Image2 统一生成步骤图片，输出到项目静态目录，再把教程步骤数据从纯提示词扩展为提示词加图片路径。前端继续使用现有步骤卡结构，只替换右侧区域内容，并移除页面中的提示词说明块。

**Tech Stack:** React 18、TypeScript、Vite、Vitest、CapyAI Image2 CLI script

## Global Constraints

- 固定覆盖 `云南扎染、四川竹编、江苏苏绣` 3 个完整教程
- 共生成 15 张步骤图
- 比例固定为 `1:1`
- 清晰度使用默认 `base`
- 质量使用默认 `standard`
- 每步只生成 `1` 张
- 页面上不显示提示词文字

---

### Task 1: 生成并登记步骤图片

**Files:**
- Create: `public/tutorial-steps/`
- Modify: `src/data/siteContent.ts`

**Interfaces:**
- Consumes: `tutorials[].steps[].aiVisualPrompt`
- Produces: `tutorials[].steps[].image`

- [ ] 检查并保存 CapyAI API Key
- [ ] 为 15 个步骤逐张生成 `1:1 / base / standard / 1 张` 图片
- [ ] 把生成结果保存到 `public/tutorial-steps/`
- [ ] 将步骤数据补充真实图片路径

### Task 2: 替换步骤卡 UI

**Files:**
- Modify: `src/components/site/TutorialBlocks.tsx`
- Modify: `src/pages/TutorialDetailPage.tsx`
- Test: `src/pages/TutorialDetailPage.test.tsx`

**Interfaces:**
- Consumes: `tutorials[].steps[].image`
- Produces: 步骤卡图片展示、移除提示词展示

- [ ] 先写失败测试，断言教程详情页显示步骤图且不再显示提示词标题
- [ ] 运行测试并确认失败
- [ ] 把步骤卡右侧替换为图片展示
- [ ] 删除页面顶部的提示词说明块
- [ ] 运行测试并确认通过

### Task 3: 验证三套教程页

**Files:**
- Modify: `src/pages/TutorialDetailPage.test.tsx`

**Interfaces:**
- Consumes: 前两项任务结果
- Produces: 可验证的三套教程配图结果

- [ ] 运行 `npm run test`
- [ ] 运行 `npm run check`
- [ ] 启动页面并验证三套教程页的图片加载
