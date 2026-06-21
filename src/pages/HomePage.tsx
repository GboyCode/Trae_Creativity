import { Link } from 'react-router-dom'
import { CraftCard, InfoPanel, RegionCard, TutorialCard } from '@/components/site/Cards'
import { MetricPill, PageHero, SectionHeading } from '@/components/site/SiteFrame'
import {
  crafts,
  featuredCraftIds,
  featuredTutorialIds,
  getCraftById,
  getTutorialById,
  regions,
} from '@/data/siteContent'
import { siteStats } from '@/utils/site'

const featuredCrafts = featuredCraftIds
  .map((craftId) => getCraftById(craftId))
  .filter(Boolean)

const featuredTutorials = featuredTutorialIds
  .map((tutorialId) => getTutorialById(tutorialId))
  .filter(Boolean)

export default function HomePage() {
  return (
    <div className="space-y-10">
      <PageHero
        eyebrow="传统工艺 Demo"
        title="看见中国老手艺，也学会做一件老物件"
        description="从 6 个地区出发，先看见代表工艺，再走进教程页一步步上手。这个 demo 把文化展示、结构化内容和 AI 辅助表达放到同一个网站里。"
        tags={['6 地区', '18 工艺', '3 教程', '展示 + 教程双主线']}
        aside={
          <div className="space-y-5">
            <p className="text-xs uppercase tracking-[0.32em] text-stone-300">首页主张</p>
            <p className="text-3xl font-semibold leading-tight text-[#f6ead5]">
              先看见地方风格，再学会一门手艺
            </p>
            <p className="text-sm leading-7 text-stone-300">
              首页承担品牌建立、整体概览和 demo 导览三重任务，让评委在最短时间看懂项目价值。
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/regions"
                className="rounded-full bg-[#f6ead5] px-5 py-3 text-sm font-semibold text-stone-900 transition hover:-translate-y-0.5"
              >
                先逛地区
              </Link>
              <Link
                to="/tutorials/yunnan-zharan-rumen"
                className="rounded-full border border-stone-400 px-5 py-3 text-sm font-semibold text-[#f6ead5] transition hover:border-[#f6ead5]"
              >
                直达扎染教程
              </Link>
            </div>
          </div>
        }
      />

      <section className="container grid gap-4 px-4 md:grid-cols-4">
        {siteStats.map((item) => (
          <MetricPill key={item.label} label={item.label} value={item.value} />
        ))}
      </section>

      <section className="container px-4">
        <SectionHeading
          eyebrow="6 地区入口"
          title="从地方风格进入这座手工艺数字馆"
          description="先从地区建立第一印象。每个地区都带着不同材料、颜色、纹样和生活场景，让用户直观感受到中国手工艺的多样性。"
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {regions.map((region) => (
            <RegionCard key={region.id} region={region} />
          ))}
        </div>
      </section>

      <section className="container px-4">
        <SectionHeading
          eyebrow="精选工艺"
          title="挑几门最适合比赛展示的工艺先看"
          description="这里优先放视觉辨识度和叙事性都强的条目，让首页一打开就有产品感，而不是普通资料堆叠。"
        />
        <div className="grid gap-6 lg:grid-cols-4">
          {featuredCrafts.map((craft) => (
            <CraftCard key={craft.id} craft={craft} />
          ))}
        </div>
      </section>

      <section className="container px-4">
        <SectionHeading
          eyebrow="跟着做教程"
          title="不仅能看懂，还能真的上手"
          description="首版深做 3 个完整教程页，用户可以直接进入具体步骤，看到材料、工具、AI 配图思路和避坑提醒。"
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {featuredTutorials.map((tutorial) => {
            const craft = crafts.find((item) => item.id === tutorial.craftId)

            return <TutorialCard key={tutorial.id} tutorial={tutorial} craftName={craft?.name ?? ''} />
          })}
        </div>
      </section>

      <section className="container px-4">
        <SectionHeading
          eyebrow="AI 如何帮助老手艺被看见"
          title="不是做聊天机器人，而是把资料整理成好看、好学、好讲的内容"
          description="AI 在这里承担的是内容整理助手和教程表达增强器的角色，核心价值是把零散资料转换成统一结构。"
        />
        <div className="grid gap-5 md:grid-cols-3">
          <InfoPanel
            icon="spark"
            title="整理零散资料"
            description="把地区、工艺、材料、难度和背景信息统一整理，避免页面像拼贴资料卡。"
          />
          <InfoPanel
            icon="place"
            title="拆解入门步骤"
            description="把专业描述转成普通用户能读懂的 1、2、3 步，让教程页更适合 demo 演示。"
          />
          <InfoPanel
            icon="spark"
            title="补充步骤示意"
            description="为每个关键步骤提供 AI 配图思路，帮助解释“为什么这样做、做出来会长什么样”。"
          />
        </div>
      </section>

      <section className="container px-4">
        <div className="rounded-[2rem] border border-stone-300 bg-stone-900 px-8 py-10 text-[#f5efdf] shadow-[0_24px_60px_rgba(41,37,36,0.16)]">
          <SectionHeading
            eyebrow="项目愿景"
            title="先把 6 个地区做好，再继续向全国扩展"
            description="当前 demo 先聚焦山东、河南、江苏、浙江、四川、云南。只要这条体验链路成立，后续就能扩展更多地区、更多工艺和更多教程深度。"
          />
          <div className="flex flex-wrap gap-3">
            <Link
              to="/topics"
              className="rounded-full bg-[#f6ead5] px-5 py-3 text-sm font-semibold text-stone-900 transition hover:-translate-y-0.5"
            >
              看专题合集
            </Link>
            <Link
              to="/about"
              className="rounded-full border border-stone-500 px-5 py-3 text-sm font-semibold text-[#f6ead5] transition hover:border-[#f6ead5]"
            >
              了解项目缘起
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
