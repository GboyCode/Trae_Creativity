import { crafts, regions, topics, tutorials } from '@/data/siteContent'

export const navItems = [
  { to: '/', label: '首页' },
  { to: '/regions', label: '地区' },
  { to: '/crafts', label: '工艺' },
  { to: '/tutorials', label: '教程' },
  { to: '/topics', label: '专题' },
  { to: '/about', label: '关于' },
]

export const siteStats = [
  { label: '已整理地区', value: `${regions.length}` },
  { label: '精选工艺', value: `${crafts.length}` },
  { label: '完整教程', value: `${tutorials.length}` },
  { label: '专题集合', value: `${topics.length}` },
]

export const difficultyOptions = ['all', '入门', '进阶', '细作']

export const categoryOptions = ['all', ...new Set(crafts.map((craft) => craft.category))]

export const regionOptions = ['all', ...regions.map((region) => region.id)]

export const getRegionName = (regionId: string) =>
  regions.find((region) => region.id === regionId)?.name ?? '未知地区'

export const createFilterLabel = (value: string, fallback: string) =>
  value === 'all' ? fallback : value

export const getTopicCrafts = (craftIds: string[]) =>
  craftIds
    .map((craftId) => crafts.find((craft) => craft.id === craftId))
    .filter(Boolean)
