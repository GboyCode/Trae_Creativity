import { CraftCard } from '@/components/site/Cards'
import { PageHero, SectionHeading } from '@/components/site/SiteFrame'
import { crafts } from '@/data/siteContent'
import { useDirectoryStore } from '@/store/useDirectoryStore'
import { categoryOptions, createFilterLabel, difficultyOptions, getRegionName, regionOptions } from '@/utils/site'

function FilterGroup({
  label,
  options,
  value,
  onChange,
}: {
  label: string
  options: string[]
  value: string
  onChange: (value: string) => void
}) {
  return (
    <div className="space-y-3">
      <p className="text-sm font-semibold text-stone-900">{label}</p>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            className={`rounded-full px-4 py-2 text-sm transition ${
              value === option
                ? 'bg-stone-900 text-[#f6ead5]'
                : 'border border-stone-300 bg-white/85 text-stone-700 hover:bg-stone-100'
            }`}
          >
            {label === '地区'
              ? createFilterLabel(option === 'all' ? option : getRegionName(option), '全部地区')
              : createFilterLabel(option, label === '类别' ? '全部类别' : '全部难度')}
          </button>
        ))}
      </div>
    </div>
  )
}

export default function CraftsPage() {
  const { regionId, category, difficulty, reset, setCategory, setDifficulty, setRegionId } = useDirectoryStore()

  const filteredCrafts = crafts.filter((craft) => {
    const matchesRegion = regionId === 'all' || craft.regionId === regionId
    const matchesCategory = category === 'all' || craft.category === category
    const matchesDifficulty = difficulty === 'all' || craft.difficulty === difficulty

    return matchesRegion && matchesCategory && matchesDifficulty
  })

  return (
    <div className="space-y-10">
      <PageHero
        eyebrow="工艺总览"
        title="18 个工艺条目，按地区、类别、难度自由浏览"
        description="工艺页承担“看懂是什么”的角色。用户在这里可以快速筛选到感兴趣的工艺，再进入详情页查看材料、背景和适合人群。"
        tags={['可筛选', '18 条内容', '地区 -> 工艺 -> 教程']}
      />

      <section className="container px-4">
        <SectionHeading
          eyebrow="筛选面板"
          title="按你的兴趣快速缩小范围"
          description="比赛 demo 里不需要复杂搜索，但保留简单筛选能更像一个完整产品。"
        />
        <div className="space-y-5 rounded-[1.8rem] border border-stone-300 bg-white/85 p-6 shadow-sm">
          <FilterGroup label="地区" options={regionOptions} value={regionId} onChange={setRegionId} />
          <FilterGroup label="类别" options={categoryOptions} value={category} onChange={setCategory} />
          <FilterGroup label="难度" options={difficultyOptions} value={difficulty} onChange={setDifficulty} />
          <button
            type="button"
            onClick={reset}
            className="rounded-full border border-stone-900 px-4 py-2 text-sm font-semibold text-stone-900 transition hover:bg-stone-900 hover:text-[#f6ead5]"
          >
            清空筛选
          </button>
        </div>
      </section>

      <section className="container px-4">
        <SectionHeading
          eyebrow="工艺列表"
          title={`当前展示 ${filteredCrafts.length} 个工艺条目`}
          description="所有工艺都使用统一卡片结构，便于持续扩展更多地区和更多内容。"
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {filteredCrafts.map((craft) => (
            <CraftCard key={craft.id} craft={craft} />
          ))}
        </div>
      </section>
    </div>
  )
}
