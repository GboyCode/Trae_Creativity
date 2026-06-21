import { RegionCard } from '@/components/site/Cards'
import { PageHero, SectionHeading } from '@/components/site/SiteFrame'
import { regions } from '@/data/siteContent'

export default function RegionsPage() {
  return (
    <div className="space-y-10">
      <PageHero
        eyebrow="地区总览"
        title="先从地方进入，再看懂工艺的来源"
        description="地区页负责建立文化氛围和风格差异，让用户先认识地方，再理解为什么会长出这样的手工艺。"
        tags={['山东', '河南', '江苏', '浙江', '四川', '云南']}
      />

      <section className="container px-4">
        <SectionHeading
          eyebrow="地区馆"
          title="六个入口，六种风格"
          description="首版固定展示 6 个地区，每个地区下承接 3 个代表工艺，并提供一个推荐教程入口。"
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {regions.map((region) => (
            <RegionCard key={region.id} region={region} />
          ))}
        </div>
      </section>
    </div>
  )
}
