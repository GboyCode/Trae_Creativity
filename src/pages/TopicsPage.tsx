import { TopicCard } from '@/components/site/Cards'
import { PageHero, SectionHeading } from '@/components/site/SiteFrame'
import { topics } from '@/data/siteContent'

export default function TopicsPage() {
  return (
    <div className="space-y-10">
      <PageHero
        eyebrow="专题页"
        title="用专题方式把工艺重新组织起来"
        description="专题页不是重复列表，而是换一个角度讲内容，比如新手友好、地方代表、工艺合集，能让 demo 看起来更像完整产品。"
        tags={['新手入门', '地方代表', '工艺合集']}
      />

      <section className="container px-4">
        <SectionHeading
          eyebrow="专题合集"
          title="同一批内容，也能讲出不同故事"
          description="专题页增强首页之外的产品层次感，也更适合比赛现场快速切换不同讲述角度。"
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {topics.map((topic) => (
            <TopicCard key={topic.id} topic={topic} />
          ))}
        </div>
      </section>
    </div>
  )
}
