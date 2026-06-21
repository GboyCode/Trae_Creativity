import { TutorialCard } from '@/components/site/Cards'
import { PageHero, SectionHeading } from '@/components/site/SiteFrame'
import { crafts, tutorials } from '@/data/siteContent'

export default function TutorialsPage() {
  return (
    <div className="space-y-10">
      <PageHero
        eyebrow="教程总览"
        title="首版深做 3 个完整教程页"
        description="教程页是这个项目最能体现产品感的地方。结构化步骤、材料清单、时间预估和 AI 配图思路，会让传统工艺从‘难懂’变成‘能跟着做’。"
        tags={['云南扎染', '四川竹编', '江苏苏绣']}
      />

      <section className="container px-4">
        <SectionHeading
          eyebrow="教程目录"
          title="每一门都能单独拿出来讲"
          description="为了避免范围失控，首版只深做 3 个完整教程，但每一个都足够支撑比赛 demo 展示。"
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {tutorials.map((tutorial) => {
            const craft = crafts.find((item) => item.id === tutorial.craftId)

            return <TutorialCard key={tutorial.id} tutorial={tutorial} craftName={craft?.name ?? ''} />
          })}
        </div>
      </section>
    </div>
  )
}
