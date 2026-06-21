import type { Tutorial } from '@/data/siteContent'

export function MaterialChecklist({
  title,
  items,
}: {
  title: string
  items: string[]
}) {
  return (
    <div className="rounded-[1.6rem] border border-stone-300 bg-white/85 p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-stone-950">{title}</h3>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-3 text-sm leading-7 text-stone-700">
            <span className="mt-2 h-2.5 w-2.5 rounded-full bg-emerald-800" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function TutorialTimeline({ tutorial }: { tutorial: Tutorial }) {
  return (
    <div className="space-y-5">
      {tutorial.steps.map((step, index) => (
        <article
          key={step.title}
          className="grid gap-5 rounded-[1.8rem] border border-stone-300 bg-white/85 p-6 shadow-sm lg:grid-cols-[90px_1fr_0.9fr]"
        >
          <div className="flex flex-col gap-2">
            <span className="inline-flex w-fit rounded-full bg-stone-900 px-3 py-1 text-xs font-semibold tracking-[0.24em] text-[#f6ead5]">
              步骤 {index + 1}
            </span>
            <p className="text-sm leading-7 text-stone-500">按顺序完成，就能从准备到展开形成完整闭环。</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-stone-950">{step.title}</h3>
            <p className="mt-3 text-sm leading-8 text-stone-700">{step.detail}</p>
            <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-7 text-amber-950">
              <p className="font-semibold">步骤提示</p>
              <p>{step.tip}</p>
            </div>
          </div>
          <div className="rounded-[1.5rem] border border-emerald-900/10 bg-emerald-950 p-5 text-[#f5efdf]">
            <p className="text-xs uppercase tracking-[0.3em] text-emerald-200">AI 图示提示</p>
            <p className="mt-4 text-sm leading-7 text-emerald-50">{step.aiVisualPrompt}</p>
          </div>
        </article>
      ))}
    </div>
  )
}
