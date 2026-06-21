import { describe, expect, it } from 'vitest'
import { crafts, getTutorialById, regions, tutorials } from './siteContent'

describe('siteContent', () => {
  it('covers 6 regions and 18 crafts', () => {
    expect(regions).toHaveLength(6)
    expect(crafts).toHaveLength(18)
  })

  it('provides 3 complete tutorials', () => {
    expect(tutorials).toHaveLength(3)
  })

  it('contains Yunnan tie-dye tutorial as a highlighted demo route', () => {
    const tutorial = getTutorialById('yunnan-zharan-rumen')

    expect(tutorial?.title).toContain('云南扎染')
    expect(tutorial?.steps.length).toBeGreaterThanOrEqual(5)
  })
})
