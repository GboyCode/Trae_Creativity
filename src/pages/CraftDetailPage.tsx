import { Link, useParams } from 'react-router-dom'
import { getCraftById, getRegionById, getTutorialByCraftId } from '@/data/siteContent'
import { MaterialChecklist } from '@/components/site/TutorialBlocks'
import { PageHero, SectionHeading, TextBadge } from '@/components/site/SiteFrame'
import NotFoundPage from '@/pages/NotFoundPage'

export default function CraftDetailPage() {
  const { craftSlug } = useParams()
  const craft = craftSlug ? getCraftById(craftSlug) : undefined

  if (!craft) {
    return <NotFoundPage />
  }

  const region = getRegionById(craft.regionId)
  const tutorial = getTutorialByCraftId(craft.id)

  return (
    <div className="space-y-10">
      <PageHero
        eyebrow="工艺详情"
        title={craft.name}
        description={craft.summary}
        tags={[region?.name ?? '未知地区', craft.category, craft.difficulty]}
        aside={
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.3em] text-stone-300">一句话价值</p>
            <p className="text-sm leading-7 text-stone-200">{craft.value}</p>
            {tutorial && (
              <Link
                to={`/tutorials/${tutorial.id}`}
                className="inline-flex rounded-full bg-[#f6ead5] px-5 py-3 text-sm font-semibold text-stone-900 transition hover:-translate-y-0.5"
              >
                进入对应教程
              </Link>
            )}
          </div>
        }
      />

      <section className="container grid gap-6 px-4 lg:grid-cols-[1fr_1fr]">
        <img src={craft.heroImage} alt={craft.name} className="h-full rounded-[2rem] object-cover shadow-[0_20px_44px_rgba(41,37,36,0.15)]" />
        <div className="rounded-[2rem] border border-stone-300 bg-white/85 p-7 shadow-sm">
          <SectionHeading
            eyebrow="背景与意义"
            title="先知道它是什么，再决定想不想学"
            description="工艺详情页承担的是“认知层”任务，帮助用户在进入教程前建立清晰理解。"
          />
          <p className="text-sm leading-8 text-stone-700">{craft.history}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {craft.productHighlights.map((item) => (
              <TextBadge key={item}>{item}</TextBadge>
            ))}
          </div>
          <div className="mt-5 rounded-2xl bg-stone-100/90 p-5">
            <p className="text-sm font-semibold text-stone-900">适合人群</p>
            <p className="mt-2 text-sm leading-7 text-stone-700">{craft.audience}</p>
          </div>
        </div>
      </section>

      <section className="container grid gap-6 px-4 md:grid-cols-2">
        <MaterialChecklist title="材料与耗材" items={craft.materials} />
        <MaterialChecklist title="工具准备" items={craft.tools} />
      </section>
    </div>
  )
}
