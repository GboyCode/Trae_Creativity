import { Link, useParams } from 'react-router-dom'
import { CraftCard, TutorialCard } from '@/components/site/Cards'
import { PageHero, SectionHeading, TextBadge } from '@/components/site/SiteFrame'
import { getTutorialById, getCraftsByRegion, regions, crafts } from '@/data/siteContent'
import NotFoundPage from '@/pages/NotFoundPage'

export default function RegionDetailPage() {
  const { regionSlug } = useParams()
  const region = regions.find((item) => item.id === regionSlug)

  if (!region) {
    return <NotFoundPage />
  }

  const regionCrafts = getCraftsByRegion(region.id)
  const recommendedTutorial = region.recommendedTutorialId
    ? getTutorialById(region.recommendedTutorialId)
    : undefined
  const recommendedCraft = recommendedTutorial
    ? crafts.find((craft) => craft.id === recommendedTutorial.craftId)
    : undefined

  return (
    <div className="space-y-10">
      <PageHero
        eyebrow="地区详情"
        title={`${region.name} · ${region.style}`}
        description={region.intro}
        tags={region.tags}
        aside={
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.28em] text-stone-300">地区故事</p>
            <p className="text-sm leading-7 text-stone-200">{region.story}</p>
            {recommendedTutorial && (
              <Link
                to={`/tutorials/${recommendedTutorial.id}`}
                className="inline-flex rounded-full bg-[#f6ead5] px-5 py-3 text-sm font-semibold text-stone-900 transition hover:-translate-y-0.5"
              >
                先看推荐教程
              </Link>
            )}
          </div>
        }
      />

      <section className="container grid gap-6 px-4 lg:grid-cols-[1.2fr_0.8fr]">
        <img src={region.heroImage} alt={region.name} className="h-full rounded-[2rem] object-cover shadow-[0_18px_42px_rgba(41,37,36,0.14)]" />
        <div className="rounded-[2rem] border border-stone-300 bg-white/80 p-7 shadow-sm">
          <SectionHeading
            eyebrow="地方气质"
            title="这一带的工艺为什么好认"
            description="地区页不只是列工艺，更要帮用户理解这些工艺背后的材料条件、生活场景和审美语境。"
          />
          <p className="text-sm leading-8 text-stone-700">{region.story}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {region.tags.map((tag) => (
              <TextBadge key={tag}>{tag}</TextBadge>
            ))}
          </div>
        </div>
      </section>

      <section className="container px-4">
        <SectionHeading
          eyebrow="代表工艺"
          title={`${region.name} 的 3 个代表条目`}
          description="每个地区固定 3 个代表工艺，确保首页和地区页都能形成稳定、完整、可展示的内容规模。"
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {regionCrafts.map((craft) => (
            <CraftCard key={craft.id} craft={craft} />
          ))}
        </div>
      </section>

      {recommendedTutorial && recommendedCraft && (
        <section className="container px-4">
          <SectionHeading
            eyebrow="推荐入门教程"
            title="先从这一门开始上手"
            description="地区页承担承上启下的作用，所以会优先引导到最适合演示的一门教程。"
          />
          <TutorialCard tutorial={recommendedTutorial} craftName={recommendedCraft.name} />
        </section>
      )}
    </div>
  )
}
