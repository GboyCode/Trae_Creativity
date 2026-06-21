import { render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import App from '@/App'

describe('home page', () => {
  beforeEach(() => {
    window.history.pushState({}, '', '/')
  })

  it('shows the hero, region entry, and AI value section', () => {
    render(<App />)

    expect(screen.getByText('看见中国老手艺，也学会做一件老物件')).toBeInTheDocument()
    expect(screen.getByText('6 地区入口')).toBeInTheDocument()
    expect(screen.getByText('AI 如何帮助老手艺被看见')).toBeInTheDocument()
  })
})
