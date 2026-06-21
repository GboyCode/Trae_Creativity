import { describe, expect, it } from 'vitest'
import { crafts, getTutorialById, regions, tutorials } from './siteContent'

const localImagePattern = /^\/(regions|crafts|tutorial-results|tutorial-steps)\//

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

  it('stores region and craft hero images as local asset paths', () => {
    expect(regions.every((region) => localImagePattern.test(region.heroImage))).toBe(true)
    expect(crafts.every((craft) => localImagePattern.test(craft.heroImage))).toBe(true)
  })

  it('stores tutorial result and step images as local asset paths', () => {
    expect(tutorials.every((tutorial) => localImagePattern.test(tutorial.resultImage))).toBe(true)
    expect(
      tutorials.every((tutorial) =>
        tutorial.steps.every((step) => 'image' in step && localImagePattern.test(step.image)),
      ),
    ).toBe(true)
  })

  it('keeps Yunnan tie-dye tutorial fully populated for the highlighted demo route', () => {
    const tutorial = getTutorialById('yunnan-zharan-rumen')

    expect(tutorial?.steps.length).toBeGreaterThanOrEqual(5)
    expect(tutorial?.steps.every((step) => localImagePattern.test(step.image))).toBe(true)
  })
})
