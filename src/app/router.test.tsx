import { render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import App from '@/App'

describe('router shell', () => {
  beforeEach(() => {
    window.history.pushState({}, '', '/')
  })

  it('renders the top-level navigation', () => {
    render(<App />)

    expect(screen.getByRole('link', { name: '首页' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: '地区' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: '工艺' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: '教程' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: '专题' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: '关于' })).toBeInTheDocument()
  })
})
