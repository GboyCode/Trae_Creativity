import { ArrowRight, Clock3, MapPinned, Sparkles, Wrench } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Craft, Region, Topic, Tutorial } from '@/data/siteContent'
import { TextBadge } from '@/components/site/SiteFrame'
import { getRegionName, getTopicCrafts } from '@/utils/site'

export function RegionCard({ region }: { region: Region }) {
  return (
    <Link
      to={`/regions/${region.id}`}
      className="group overflow-hidden rounded-[1.75rem] border border-stone-300 bg-white/85 shadow-[0_12px_30px_rgba(120,53,15,0.08)] transition hover:-translate-y-1 hover:shadow-[0_18px_42px_rgba(120,53,15,0.14)]"
    >
      <img src={region.heroImage} alt={region.name} className="h-52 w-full object-cover transition group-hover:scale-[1.03]" />
      <div className="space-y-4 p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.32em] text-amber-800">地区馆</p>
            <h3 className="mt-2 text-2xl font-semibold text-stone-950">{region.name}</h3>
          </div>
          <TextBadge>{region.craftIds.length} 门工艺</TextBadge>
        </div>
        <p className="text-sm leading-7 text-stone-600">{region.intro}</p>
        <div className="flex flex-wrap gap-2">
          {region.tags.map((tag) => (
            <TextBadge key={tag}>{tag}</TextBadge>
          ))}
        </div>
      </div>
    </Link>
  )
}

export function CraftCard({ craft }: { craft: Craft }) {
  return (
    <article className="overflow-hidden rounded-[1.6rem] border border-stone-300 bg-white/85 shadow-sm transition hover:-translate-y-1 hover:shadow-[0_18px_42px_rgba(41,37,36,0.12)]">
      <img src={craft.heroImage} alt={craft.name} className="h-56 w-full object-cover" />
      <div className="space-y-4 p-5">
        <div className="flex flex-wrap items-center gap-2">
          <TextBadge>{getRegionName(craft.regionId)}</TextBadge>
          <TextBadge>{craft.category}</TextBadge>
          <TextBadge>{craft.difficulty}</TextBadge>
        </div>
        <div>
          <h3 className="text-xl font-semibold text-stone-950">{craft.name}</h3>
          <p className="mt-2 text-sm leading-7 text-stone-600">{craft.summary}</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-stone-500">
          <Wrench className="h-4 w-4" />
          {craft.materials.slice(0, 2).join(' / ')}
        </div>
        <Link
          to={`/crafts/${craft.id}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-amber-900 transition hover:gap-3"
        >
          查看工艺详情
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  )
}

export function TutorialCard({ tutorial, craftName }: { tutorial: Tutorial; craftName: string }) {
  return (
    <article className="overflow-hidden rounded-[1.6rem] border border-stone-300 bg-[#faf5ea] shadow-sm">
      <img src={tutorial.resultImage} alt={tutorial.title} className="h-56 w-full object-cover" />
      <div className="space-y-4 p-5">
        <div className="flex flex-wrap gap-2">
          <TextBadge>{tutorial.level}</TextBadge>
          <TextBadge>{tutorial.duration}</TextBadge>
          <TextBadge>{craftName}</TextBadge>
        </div>
        <div>
          <h3 className="text-xl font-semibold text-stone-950">{tutorial.title}</h3>
          <p className="mt-2 text-sm leading-7 text-stone-600">{tutorial.intro}</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-stone-500">
          <Clock3 className="h-4 w-4" />
          {tutorial.steps.length} 个步骤，适合用于比赛 demo 讲解
        </div>
        <Link
          to={`/tutorials/${tutorial.id}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-900 transition hover:gap-3"
        >
          跟着做教程
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  )
}

export function TopicCard({ topic }: { topic: Topic }) {
  const topicCrafts = getTopicCrafts(topic.craftIds)

  return (
    <article className="rounded-[1.6rem] border border-stone-300 bg-white/80 p-6 shadow-sm">
      <div className="flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-amber-800">
        <Sparkles className="h-4 w-4" />
        专题精选
      </div>
      <h3 className="mt-4 text-2xl font-semibold text-stone-950">{topic.title}</h3>
      <p className="mt-3 text-sm leading-7 text-stone-600">{topic.description}</p>
      <p className="mt-3 rounded-2xl bg-stone-100/90 p-4 text-sm leading-7 text-stone-700">{topic.reason}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {topicCrafts.map((craft) => (
          <Link
            key={craft.id}
            to={`/crafts/${craft.id}`}
            className="rounded-full border border-stone-300 px-3 py-1 text-sm text-stone-700 transition hover:bg-stone-900 hover:text-[#f6ead5]"
          >
            {craft.name}
          </Link>
        ))}
      </div>
    </article>
  )
}

export function InfoPanel({
  title,
  description,
  icon,
}: {
  title: string
  description: string
  icon: 'place' | 'spark'
}) {
  const Icon = icon === 'place' ? MapPinned : Sparkles

  return (
    <div className="rounded-[1.6rem] border border-stone-300 bg-white/80 p-5 shadow-sm">
      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-stone-900 text-[#f6ead5]">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="mt-4 text-lg font-semibold text-stone-950">{title}</h3>
      <p className="mt-2 text-sm leading-7 text-stone-600">{description}</p>
    </div>
  )
}
