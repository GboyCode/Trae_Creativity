# Full Site Images CapyAI Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 为老物件鉴学馆补齐并替换整站业务图片，复用已存在的 CapyAI 图片文件，只生成缺失图片，并把前端正式展示图全部切换为本地静态路径。

**Architecture:** 使用一份脚本侧图片清单管理需要生成的地区图、工艺图、教程成品图和步骤图。生成脚本按“文件存在即跳过”的规则逐张落盘到 `public/`，前端数据文件只保留本地图片路径作为正式展示来源，教程页同步改成只显示真实图片而不显示提示词文本。

**Tech Stack:** React 18、TypeScript、Vite、Vitest、Node.js ESM script、CapyAI Image2

## Global Constraints

- 固定覆盖 `6 张地区封面图 + 18 张工艺主图 + 3 张教程成品图 + 15 张教程步骤图`
- 刚才已经做过且当前目录存在的图片必须跳过，不能重复生成
- 地区封面图使用 `landscape_16_9`
- 工艺主图使用 `portrait_4_3`
- 教程成品图使用 `landscape_4_3`
- 教程步骤图使用 `square`，当前项目里如缺失则按 `square / quality=standard / clarity=base / num_images=1` 补齐
- 页面上不显示提示词文字，正式展示图全部使用本地静态路径
- 验证命令固定为 `npm run test`、`npm run check`、`npm run build`

---

## File Structure

- Create: `c:\Users\gan\Desktop\trae_creativity\老物件鉴学馆\scripts\site-image-manifest.mjs`
  - 负责维护整站图片生成清单，提供 `kind`、`id`、`filePath`、`prompt`、`imageSize`
- Create: `c:\Users\gan\Desktop\trae_creativity\老物件鉴学馆\scripts\generate-site-images.mjs`
  - 负责读取 API Key、扫描文件、跳过已存在图片、调用 CapyAI、写入结果索引
- Create: `c:\Users\gan\Desktop\trae_creativity\老物件鉴学馆\public\regions\`
  - 地区封面图输出目录
- Create: `c:\Users\gan\Desktop\trae_creativity\老物件鉴学馆\public\crafts\`
  - 工艺主图输出目录
- Create: `c:\Users\gan\Desktop\trae_creativity\老物件鉴学馆\public\tutorial-results\`
  - 教程成品图输出目录
- Create: `c:\Users\gan\Desktop\trae_creativity\老物件鉴学馆\public\tutorial-steps\`
  - 教程步骤图输出目录
- Modify: `c:\Users\gan\Desktop\trae_creativity\老物件鉴学馆\package.json`
  - 增加图片生成命令
- Modify: `c:\Users\gan\Desktop\trae_creativity\老物件鉴学馆\src\data\siteContent.ts`
  - 移除正式展示对 `createImageUrl(...)` 的依赖，改用本地图片路径；教程步骤新增 `image`
- Modify: `c:\Users\gan\Desktop\trae_creativity\老物件鉴学馆\src\data\siteContent.test.ts`
  - 校验整站业务图片字段已本地化、教程步骤已具备图片路径
- Modify: `c:\Users\gan\Desktop\trae_creativity\老物件鉴学馆\src\components\site\TutorialBlocks.tsx`
  - 教程步骤卡右侧改为真实图片
- Modify: `c:\Users\gan\Desktop\trae_creativity\老物件鉴学馆\src\pages\TutorialDetailPage.tsx`
  - 移除页面上的提示词说明块
- Modify: `c:\Users\gan\Desktop\trae_creativity\老物件鉴学馆\src\pages\TutorialDetailPage.test.tsx`
  - 校验教程详情页显示步骤图且不再显示提示词说明

### Task 1: 锁定前端图片契约

**Files:**
- Modify: `c:\Users\gan\Desktop\trae_creativity\老物件鉴学馆\src\data\siteContent.test.ts`
- Test: `c:\Users\gan\Desktop\trae_creativity\老物件鉴学馆\src\pages\TutorialDetailPage.test.tsx`

**Interfaces:**
- Consumes: `regions: Region[]`, `crafts: Craft[]`, `tutorials: Tutorial[]`
- Produces: `TutorialStep.image: string`, 本地路径规则 `^/(regions|crafts|tutorial-results|tutorial-steps)/`

- [ ] **Step 1: 写出数据层失败测试**

```ts
import { describe, expect, it } from 'vitest'
import { crafts, getTutorialById, regions, tutorials } from './siteContent'

const localImagePattern = /^\/(regions|crafts|tutorial-results|tutorial-steps)\//

describe('siteContent', () => {
  it('stores region and craft hero images as local asset paths', () => {
    expect(regions.every((region) => localImagePattern.test(region.heroImage))).toBe(true)
    expect(crafts.every((craft) => localImagePattern.test(craft.heroImage))).toBe(true)
  })

  it('stores tutorial result and step images as local asset paths', () => {
    expect(tutorials.every((tutorial) => localImagePattern.test(tutorial.resultImage))).toBe(true)
    expect(
      tutorials.every((tutorial) =>
        tutorial.steps.every((step) => 'image' in step && localImagePattern.test(step.image)),
      ),
    ).toBe(true)
  })

  it('keeps Yunnan tie-dye tutorial fully populated for the highlighted demo route', () => {
    const tutorial = getTutorialById('yunnan-zharan-rumen')

    expect(tutorial?.steps.length).toBeGreaterThanOrEqual(5)
    expect(tutorial?.steps.every((step) => localImagePattern.test(step.image))).toBe(true)
  })
})
```

- [ ] **Step 2: 运行测试并确认失败**

Run: `npm run test -- src/data/siteContent.test.ts`

Expected: FAIL，原因包含 `Property 'image' does not exist on type 'TutorialStep'` 或图片字段仍是在线图链

- [ ] **Step 3: 写出页面层失败测试**

```ts
import { render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import App from '@/App'

describe('tutorial detail page', () => {
  beforeEach(() => {
    window.history.pushState({}, '', '/tutorials/yunnan-zharan-rumen')
  })

  it('renders structured steps with real images and no prompt copy', () => {
    render(<App />)

    expect(screen.getByText('云南扎染入门：做一块蓝白纹样手帕')).toBeInTheDocument()
    expect(screen.getByText('步骤 1')).toBeInTheDocument()
    expect(screen.getByAltText('步骤 1 配图')).toBeInTheDocument()
    expect(screen.queryByText('AI 配图思路')).not.toBeInTheDocument()
    expect(screen.getByText('避坑提醒')).toBeInTheDocument()
  })
})
```

- [ ] **Step 4: 运行页面测试并确认失败**

Run: `npm run test -- src/pages/TutorialDetailPage.test.tsx`

Expected: FAIL，原因包含 `Unable to find an element with the alt text: 步骤 1 配图` 或页面仍出现 `AI 配图思路`

- [ ] **Step 5: 提交测试基线**

```bash
git add c:\Users\gan\Desktop\trae_creativity\老物件鉴学馆\src\data\siteContent.test.ts c:\Users\gan\Desktop\trae_creativity\老物件鉴学馆\src\pages\TutorialDetailPage.test.tsx
git commit -m "test: define local image contract"
```

### Task 2: 建立整站图片清单与生成脚本

**Files:**
- Create: `c:\Users\gan\Desktop\trae_creativity\老物件鉴学馆\scripts\site-image-manifest.mjs`
- Create: `c:\Users\gan\Desktop\trae_creativity\老物件鉴学馆\scripts\generate-site-images.mjs`
- Modify: `c:\Users\gan\Desktop\trae_creativity\老物件鉴学馆\package.json`

**Interfaces:**
- Consumes: `CAPYAI_API_KEY` 或 `C:/Users/gan/.capyai-image2/capyai-image2.env`
- Produces: `manifest: Array<{ kind: string, id: string, filePath: string, prompt: string, imageSize: string }>`
- Produces: `public/site-image-results.json`

- [ ] **Step 1: 新建图片清单文件**

```js
export const siteImageManifest = [
  {
    kind: 'region',
    id: 'shandong',
    filePath: 'public/regions/shandong-cover.png',
    imageSize: 'landscape_16_9',
    prompt:
      'Shandong traditional folk handicrafts exhibition scene, paper cutting, dough figurine, straw weaving, warm natural museum lighting, realistic editorial photography, tactile handmade details',
  },
  {
    kind: 'craft',
    id: 'shandong-jianzhi',
    filePath: 'public/crafts/shandong-jianzhi.png',
    imageSize: 'portrait_4_3',
    prompt:
      'Chinese Shandong paper cutting artwork on window, vivid red paper, floral symmetry, realistic handcrafted texture, clean product photography, soft sunlight',
  },
]
```

清单必须完整列出这 `42` 个目标文件，并按下面顺序书写：

- `regions`: `shandong`、`henan`、`jiangsu`、`zhejiang`、`sichuan`、`yunnan`
- `crafts`: `shandong-jianzhi`、`shandong-miansu`、`shandong-caobian`、`henan-nisu`、`henan-mubannianhua`、`henan-buyi`、`jiangsu-suxiu`、`jiangsu-dengcai`、`jiangsu-mudiao`、`zhejiang-zhubian`、`zhejiang-lanyinhuabu`、`zhejiang-mudiao`、`sichuan-shuxiu`、`sichuan-zhubian`、`sichuan-tanghua`、`yunnan-zharan`、`yunnan-cixiu`、`yunnan-yinshi`
- `tutorial-results`: `yunnan-zharan-rumen`、`sichuan-zhubian-rumen`、`jiangsu-suxiu-rumen`
- `tutorial-steps`: `yunnan-zharan-rumen/step-01..05`、`sichuan-zhubian-rumen/step-01..05`、`jiangsu-suxiu-rumen/step-01..05`

步骤图条目也必须出现在清单里；如果对应文件已存在，执行时由脚本自动标记为 `skipped`。

- [ ] **Step 2: 新建生成脚本骨架**

```js
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { siteImageManifest } from './site-image-manifest.mjs'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const projectRoot = path.resolve(__dirname, '..')

const apiUrl = 'https://image2.capyai.cc/api/v1/images/generate'

const resolveProjectPath = (relativePath) => path.join(projectRoot, relativePath)

const ensureDirectory = async (filePath) => {
  await fs.mkdir(path.dirname(filePath), { recursive: true })
}
```

- [ ] **Step 3: 补齐读取 key、跳过已存在文件、写结果索引**

```js
const readApiKey = async () => {
  if (process.env.CAPYAI_API_KEY) return process.env.CAPYAI_API_KEY

  const envFile = 'C:/Users/gan/.capyai-image2/capyai-image2.env'
  const content = await fs.readFile(envFile, 'utf8')
  const match = content.match(/CAPYAI_API_KEY=(.+)/)

  if (!match) {
    throw new Error('CAPYAI_API_KEY not found')
  }

  return match[1].trim()
}

const createOne = async (apiKey, item) => {
  const absoluteFile = resolveProjectPath(item.filePath)

  try {
    await fs.access(absoluteFile)
    return { ...item, status: 'skipped' }
  } catch {}

  await ensureDirectory(absoluteFile)

  const response = await fetch(apiUrl, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      prompt: item.prompt,
      image_size: item.imageSize,
      num_images: 1,
      quality: 'standard',
      clarity: 'base',
    }),
  })

  if (!response.ok) {
    throw new Error(`generate failed: ${response.status}`)
  }

  const payload = await response.json()
  const imageUrl = payload?.data?.[0]?.url
  const imageRes = await fetch(imageUrl)
  const arrayBuffer = await imageRes.arrayBuffer()

  await fs.writeFile(absoluteFile, Buffer.from(arrayBuffer))
  return { ...item, status: 'generated' }
}
```

- [ ] **Step 4: 完成主流程并添加 npm 脚本**

```js
const main = async () => {
  const apiKey = await readApiKey()
  const results = []

  for (const item of siteImageManifest) {
    try {
      results.push(await createOne(apiKey, item))
    } catch (error) {
      results.push({ ...item, status: 'failed', error: String(error) })
    }
  }

  await fs.writeFile(
    resolveProjectPath('public/site-image-results.json'),
    JSON.stringify(results, null, 2),
  )
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
```

```json
{
  "scripts": {
    "images:generate": "node ./scripts/generate-site-images.mjs"
  }
}
```

- [ ] **Step 5: 跑一次生成脚本并确认结果文件生成**

Run: `npm run images:generate`

Expected: 终端输出无未捕获异常，`c:\Users\gan\Desktop\trae_creativity\老物件鉴学馆\public\site-image-results.json` 存在，且每项状态为 `generated`、`skipped` 或 `failed`

- [ ] **Step 6: 提交脚本与清单**

```bash
git add c:\Users\gan\Desktop\trae_creativity\老物件鉴学馆\scripts\site-image-manifest.mjs c:\Users\gan\Desktop\trae_creativity\老物件鉴学馆\scripts\generate-site-images.mjs c:\Users\gan\Desktop\trae_creativity\老物件鉴学馆\package.json
git commit -m "feat: add full-site image generator"
```

### Task 3: 切换前端数据到本地图片

**Files:**
- Modify: `c:\Users\gan\Desktop\trae_creativity\老物件鉴学馆\src\data\siteContent.ts`

**Interfaces:**
- Consumes: `public/regions/*.png`, `public/crafts/*.png`, `public/tutorial-results/*.png`, `public/tutorial-steps/**/step-*.png`
- Produces: `type TutorialStep = { title: string; detail: string; aiVisualPrompt: string; tip: string; image: string }`

- [ ] **Step 1: 扩展步骤类型并停止正式图链生成**

```ts
export type TutorialStep = {
  title: string
  detail: string
  aiVisualPrompt: string
  tip: string
  image: string
}
```

删除：

```ts
const imageBase = 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image'

const createImageUrl = (prompt: string, imageSize: ImageSize) =>
  `${imageBase}?prompt=${encodeURIComponent(prompt)}&image_size=${imageSize}`
```

- [ ] **Step 2: 把地区图和工艺图切到本地路径**

```ts
heroImage: '/regions/shandong-cover.png'
```

```ts
heroImage: '/crafts/shandong-jianzhi.png'
```

把 `6` 个地区条目全部改成 `/regions/<region-id>-cover.png`，把 `18` 个工艺条目全部改成 `/crafts/<craft-id>.png`。

- [ ] **Step 3: 把教程成品图和步骤图切到本地路径**

```ts
steps: [
  {
    title: '浸湿素布',
    detail: '先把棉布洗净并充分浸湿，去掉浮尘和浆料，让染液更均匀进入纤维。',
    aiVisualPrompt:
      'Top view of hands rinsing a white cotton handkerchief in a ceramic basin before tie dye, soft natural light, indigo craft studio',
    tip: '布料太干时容易导致染色不均，正式下染缸前保持湿润最稳妥。',
    image: '/tutorial-steps/yunnan-zharan-rumen/step-01.png',
  },
]

resultImage: '/tutorial-results/yunnan-zharan-rumen.png'
```

把 `3` 个教程成品图全部改成 `/tutorial-results/<tutorial-id>.png`，并把 `15` 个步骤图片全部改成 `/tutorial-steps/<tutorial-id>/step-0X.png`。

- [ ] **Step 4: 运行数据测试并确认通过**

Run: `npm run test -- src/data/siteContent.test.ts`

Expected: PASS，断言全部业务图片字段已匹配本地路径规则

- [ ] **Step 5: 提交数据切换**

```bash
git add c:\Users\gan\Desktop\trae_creativity\老物件鉴学馆\src\data\siteContent.ts c:\Users\gan\Desktop\trae_creativity\老物件鉴学馆\public
git commit -m "feat: switch site content to local images"
```

### Task 4: 替换教程页图片展示并完成验证

**Files:**
- Modify: `c:\Users\gan\Desktop\trae_creativity\老物件鉴学馆\src\components\site\TutorialBlocks.tsx`
- Modify: `c:\Users\gan\Desktop\trae_creativity\老物件鉴学馆\src\pages\TutorialDetailPage.tsx`
- Test: `c:\Users\gan\Desktop\trae_creativity\老物件鉴学馆\src\pages\TutorialDetailPage.test.tsx`

**Interfaces:**
- Consumes: `tutorial.steps[index].image: string`
- Produces: `<img src={step.image} alt={\`步骤 ${index + 1} 配图\`} />`

- [ ] **Step 1: 用最小代码把步骤卡右侧替换成图片**

```tsx
<div className="overflow-hidden rounded-[1.5rem] border border-emerald-900/10 bg-stone-100">
  <img
    src={step.image}
    alt={`步骤 ${index + 1} 配图`}
    className="h-full min-h-64 w-full object-cover"
  />
</div>
```

- [ ] **Step 2: 删除教程页顶部提示词说明块**

删除：

```tsx
<div className="mb-6 rounded-[1.5rem] border border-emerald-900/10 bg-emerald-950 px-6 py-4 text-[#f5efdf] shadow-sm">
  <p className="text-xs uppercase tracking-[0.3em] text-emerald-200">AI 配图思路</p>
  <p className="mt-2 text-sm leading-7 text-emerald-50">
    每个步骤右侧都会展示一段 AI 图示提示，用来说明这一步最适合被画成什么样的辅助示意图。
  </p>
</div>
```

并把说明文案改成：

```tsx
description="教程页重点展示统一结构的步骤拆解，并配合真实步骤图帮助新手更快看懂每一步。"
```

- [ ] **Step 3: 运行页面测试并确认通过**

Run: `npm run test -- src/pages/TutorialDetailPage.test.tsx`

Expected: PASS，存在 `步骤 1 配图` 图片，且页面中找不到 `AI 配图思路`

- [ ] **Step 4: 运行完整验证**

Run: `npm run test`

Expected: PASS

Run: `npm run check`

Expected: PASS

Run: `npm run build`

Expected: PASS，输出 Vite build 成功信息

- [ ] **Step 5: 提交页面替换与验证**

```bash
git add c:\Users\gan\Desktop\trae_creativity\老物件鉴学馆\src\components\site\TutorialBlocks.tsx c:\Users\gan\Desktop\trae_creativity\老物件鉴学馆\src\pages\TutorialDetailPage.tsx c:\Users\gan\Desktop\trae_creativity\老物件鉴学馆\src\pages\TutorialDetailPage.test.tsx
git commit -m "feat: render tutorial steps with local images"
```
