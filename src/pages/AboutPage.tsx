import { InfoPanel } from '@/components/site/Cards'
import { PageHero, SectionHeading } from '@/components/site/SiteFrame'

export default function AboutPage() {
  return (
    <div className="space-y-10">
      <PageHero
        eyebrow="关于项目"
        title="一个把老手艺整理成数字教程的网站 demo"
        description="老物件鉴学馆不是学术数据库，也不是电商平台。它想做的是一个面向普通大众的展示与学习入口，让传统工艺更容易被看见、被理解、被尝试。"
        tags={['比赛 demo', '大众友好', '展示 + 教程']}
      />

      <section className="container px-4">
        <SectionHeading
          eyebrow="项目缘起"
          title="为什么选择这个方向"
          description="相比常见工具类应用，传统手工艺题材更有文化识别度，也更容易同时做出首页、地区页、工艺页、教程页的完整结构。"
        />
        <div className="grid gap-5 md:grid-cols-3">
          <InfoPanel icon="place" title="题材差异化" description="文化内容比纯工具更有记忆点，也更适合比赛展示场景。" />
          <InfoPanel icon="spark" title="产品结构完整" description="天然拥有首页、列表、详情和教程页面，能快速形成完整产品形态。" />
          <InfoPanel icon="spark" title="AI 价值明确" description="AI 直接服务于内容整理、步骤拆解和示意图表达，而不是强行塞聊天框。" />
        </div>
      </section>

      <section className="container grid gap-6 px-4 lg:grid-cols-2">
        <div className="rounded-[1.8rem] border border-stone-300 bg-white/85 p-6 shadow-sm">
          <SectionHeading
            eyebrow="AI 角色"
            title="AI 在这里做什么"
            description="AI 的角色是内容整理助手和教程表达增强器，而不是单独的对话产品。"
          />
          <ul className="space-y-3 text-sm leading-8 text-stone-700">
            <li>整理分散的传统工艺资料，统一成地区、工艺、教程三层结构。</li>
            <li>把复杂、口语化、专业化的描述改写为普通用户能读懂的短步骤。</li>
            <li>为教程步骤补充配图思路，帮助解释每一步会发生什么变化。</li>
          </ul>
        </div>
        <div className="rounded-[1.8rem] border border-stone-300 bg-stone-900 p-6 text-[#f5efdf] shadow-sm">
          <SectionHeading
            eyebrow="后续扩展"
            title="如果继续做下去"
            description="当前先固定 6 个地区，后续可以拓展到全国更多地区，并增加更多教程深度和专题组织方式。"
          />
          <ul className="space-y-3 text-sm leading-8 text-stone-200">
            <li>继续扩展省份与代表工艺，形成全国地图型入口。</li>
            <li>增加更多“适合新手”的完整教程页，形成系统化学习路径。</li>
            <li>逐步把内容管理与来源整理流程标准化，提升扩展效率。</li>
          </ul>
        </div>
      </section>
    </div>
  )
}
