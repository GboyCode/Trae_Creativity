import { useParams } from 'react-router-dom'
import { MaterialChecklist, TutorialTimeline } from '@/components/site/TutorialBlocks'
import { PageHero, SectionHeading, TextBadge } from '@/components/site/SiteFrame'
import { crafts, getTutorialById, getCraftById, getRegionById } from '@/data/siteContent'
import NotFoundPage from '@/pages/NotFoundPage'

export default function TutorialDetailPage() {
  const { tutorialSlug } = useParams()
  const tutorial = tutorialSlug ? getTutorialById(tutorialSlug) : undefined

  if (!tutorial) {
    return <NotFoundPage />
  }

  const craft = getCraftById(tutorial.craftId)

  if (!craft) {
    return <NotFoundPage />
  }

  const region = getRegionById(craft.regionId)
  const relatedCrafts = crafts.filter((item) => item.regionId === craft.regionId && item.id !== craft.id)

  return (
    <div className="space-y-10">
      <PageHero
        eyebrow="教程详情"
        title={tutorial.title}
        description={tutorial.intro}
        tags={[region?.name ?? '未知地区', craft.name, tutorial.level, tutorial.duration]}
        aside={
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.3em] text-stone-300">教学目标</p>
            <p className="text-sm leading-7 text-stone-200">{tutorial.audience}</p>
            <div className="flex flex-wrap gap-2">
              {relatedCrafts.slice(0, 2).map((item) => (
                <TextBadge key={item.id}>{item.name}</TextBadge>
              ))}
            </div>
          </div>
        }
      />

      <section className="container grid gap-6 px-4 lg:grid-cols-[1.1fr_0.9fr]">
        <img
          src={tutorial.resultImage}
          alt={tutorial.title}
          className="h-full rounded-[2rem] object-cover shadow-[0_24px_48px_rgba(41,37,36,0.16)]"
        />
        <div className="grid gap-6">
          <MaterialChecklist title="材料清单" items={tutorial.materials} />
          <MaterialChecklist title="工具清单" items={tutorial.tools} />
        </div>
      </section>

      <section className="container px-4">
        <SectionHeading
          eyebrow="结构化步骤"
          title="一步一步做，不靠猜"
          description="教程页重点展示统一结构的步骤拆解，同时把 AI 配图思路并排放出，方便比赛讲解“AI 到底做了什么”。"
        />
        <div className="mb-6 rounded-[1.5rem] border border-emerald-900/10 bg-emerald-950 px-6 py-4 text-[#f5efdf] shadow-sm">
          <p className="text-xs uppercase tracking-[0.3em] text-emerald-200">AI 配图思路</p>
          <p className="mt-2 text-sm leading-7 text-emerald-50">
            每个步骤右侧都会展示一段 AI 图示提示，用来说明这一步最适合被画成什么样的辅助示意图。
          </p>
        </div>
        <TutorialTimeline tutorial={tutorial} />
      </section>

      <section className="container grid gap-6 px-4 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[1.8rem] border border-stone-300 bg-white/85 p-6 shadow-sm">
          <SectionHeading
            eyebrow="避坑提醒"
            title="新手最容易踩的几个点"
            description="把常见问题单独列出来，可以明显提升教程页的完成度和可信度。"
          />
          <ul className="space-y-4">
            {tutorial.pitfalls.map((item) => (
              <li key={item} className="rounded-2xl bg-amber-50 p-4 text-sm leading-7 text-amber-950">
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-[1.8rem] border border-stone-300 bg-stone-900 p-6 text-[#f5efdf] shadow-sm">
          <SectionHeading
            eyebrow="AI 价值说明"
            title="为什么这页最能说明 AI 的存在"
            description="AI 把零散资料整理成统一格式，并补出每一步的视觉提示，降低理解门槛。"
          />
          <div className="space-y-4 text-sm leading-7 text-stone-200">
            <p>统一整理工艺简介、材料、工具和步骤，避免教程信息东一块西一块。</p>
            <p>把专业描述改写成新手也能照着做的短步骤，提升可读性。</p>
            <p>用 AI 配图思路帮助解释“这一步应该看到什么变化”。</p>
          </div>
        </div>
      </section>
    </div>
  )
}
