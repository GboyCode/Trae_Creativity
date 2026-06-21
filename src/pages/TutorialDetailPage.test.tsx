import { render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import App from '@/App'

describe('tutorial detail page', () => {
  beforeEach(() => {
    window.history.pushState({}, '', '/tutorials/yunnan-zharan-rumen')
  })

  it('renders structured steps with real images and no prompt copy', () => {
    render(<App />)

    expect(screen.getByText('云南扎染入门：做一块蓝白纹样手帕')).toBeInTheDocument()
    expect(screen.getByText('步骤 1')).toBeInTheDocument()
    expect(screen.getByAltText('步骤 1 配图')).toBeInTheDocument()
    expect(screen.queryByText('AI 配图思路')).not.toBeInTheDocument()
    expect(screen.getByText('避坑提醒')).toBeInTheDocument()
  })
})
