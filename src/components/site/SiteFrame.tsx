import { ArrowRight, Compass, Sparkles } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { cn } from '@/lib/utils'
import { navItems } from '@/utils/site'
import type { ReactNode } from 'react'

type SiteShellProps = {
  children: ReactNode
}

type PageHeroProps = {
  eyebrow: string
  title: string
  description: string
  tags?: string[]
  aside?: ReactNode
}

type SectionHeadingProps = {
  eyebrow: string
  title: string
  description: string
}

export function SiteShell({ children }: SiteShellProps) {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(20,83,45,0.12),_transparent_35%),linear-gradient(180deg,_#f8f2e8_0%,_#f1e5d1_46%,_#efe2cb_100%)] text-stone-900">
      <div className="fixed inset-0 -z-10 bg-[linear-gradient(rgba(120,53,15,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(120,53,15,0.03)_1px,transparent_1px)] bg-[size:36px_36px]" />
      <SiteHeader />
      <main className="pb-16">{children}</main>
      <SiteFooter />
    </div>
  )
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-stone-300/70 bg-[#f7efdf]/90 backdrop-blur">
      <div className="container flex items-center justify-between gap-6 px-4 py-4">
        <NavLink to="/" className="flex items-center gap-3 text-sm font-semibold tracking-[0.28em] text-stone-900">
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-stone-700 bg-stone-900 text-[#f6ead5]">
            物
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-stone-500">Demo Museum</p>
            <p className="text-base tracking-[0.24em]">老物件鉴学馆</p>
          </div>
        </NavLink>
        <nav className="hidden items-center gap-2 lg:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  'rounded-full px-4 py-2 text-sm font-medium transition',
                  isActive
                    ? 'bg-stone-900 text-[#f6ead5] shadow-[0_12px_24px_rgba(41,37,36,0.15)]'
                    : 'text-stone-700 hover:bg-stone-200/80',
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <NavLink
          to="/tutorials/yunnan-zharan-rumen"
          className="hidden items-center gap-2 rounded-full border border-stone-900 px-4 py-2 text-sm font-semibold text-stone-900 transition hover:-translate-y-0.5 hover:bg-stone-900 hover:text-[#f6ead5] md:flex"
        >
          直接看 Demo
          <ArrowRight className="h-4 w-4" />
        </NavLink>
      </div>
    </header>
  )
}

export function SiteFooter() {
  return (
    <footer className="border-t border-stone-300 bg-[#ede1cb]">
      <div className="container grid gap-8 px-4 py-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.36em] text-stone-500">老物件鉴学馆</p>
          <p className="max-w-xl text-sm leading-7 text-stone-700">
            用地区、工艺与教程三层结构，把分散的传统工艺资料整理成可浏览、可学习、可演示的比赛 demo。
          </p>
        </div>
        <div>
          <p className="mb-3 text-sm font-semibold text-stone-900">看什么</p>
          <div className="space-y-2 text-sm text-stone-700">
            <p>6 个地区</p>
            <p>18 个工艺条目</p>
            <p>3 个完整教程页</p>
          </div>
        </div>
        <div>
          <p className="mb-3 text-sm font-semibold text-stone-900">为什么有 AI</p>
          <div className="space-y-2 text-sm text-stone-700">
            <p>统一整理零散资料</p>
            <p>拆解复杂教程步骤</p>
            <p>生成更容易理解的示意图</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export function PageHero({ eyebrow, title, description, tags = [], aside }: PageHeroProps) {
  return (
    <section className="container grid gap-8 px-4 pb-6 pt-10 lg:grid-cols-[1.3fr_0.8fr] lg:items-start">
      <div className="space-y-6 rounded-[2rem] border border-stone-300 bg-[linear-gradient(135deg,rgba(251,245,235,0.95),rgba(234,221,200,0.95))] p-8 shadow-[0_24px_60px_rgba(120,53,15,0.12)]">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-900/20 bg-emerald-950/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-emerald-900">
          <Sparkles className="h-3.5 w-3.5" />
          {eyebrow}
        </div>
        <div className="space-y-4">
          <h1 className="max-w-3xl text-4xl font-semibold leading-tight text-stone-950 md:text-6xl">{title}</h1>
          <p className="max-w-2xl text-base leading-8 text-stone-700 md:text-lg">{description}</p>
        </div>
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-3">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-stone-300 bg-white/70 px-4 py-2 text-sm text-stone-700"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
      <div className="rounded-[2rem] border border-stone-300 bg-stone-900 p-7 text-[#f7eedf] shadow-[0_24px_60px_rgba(41,37,36,0.18)]">
        {aside ?? (
          <div className="space-y-5">
            <div className="flex items-center gap-3 text-sm uppercase tracking-[0.24em] text-stone-300">
              <Compass className="h-4 w-4" />
              浏览路径
            </div>
            <div className="space-y-3 text-sm leading-7 text-stone-200">
              <p>首页建立认知</p>
              <p>地区页理解地方风格</p>
              <p>工艺页看懂材料和价值</p>
              <p>教程页跟着步骤真正上手</p>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.36em] text-amber-800">{eyebrow}</p>
        <h2 className="text-3xl font-semibold text-stone-950">{title}</h2>
      </div>
      <p className="max-w-2xl text-sm leading-7 text-stone-600">{description}</p>
    </div>
  )
}

export function MetricPill({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[1.5rem] border border-stone-300 bg-white/80 p-4 shadow-sm">
      <p className="text-sm text-stone-500">{label}</p>
      <p className="mt-2 text-2xl font-semibold text-stone-950">{value}</p>
    </div>
  )
}

export function TextBadge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex rounded-full border border-stone-300 bg-stone-100/90 px-3 py-1 text-xs font-medium text-stone-700">
      {children}
    </span>
  )
}
