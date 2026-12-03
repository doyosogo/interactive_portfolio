// @vitest-environment jsdom

import { cleanup, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { App } from './App'

describe('portfolio projects', () => {
  // jsdom has no modal lifecycle. Chrome checks focus and Escape separately.
  beforeEach(() => {
    HTMLDialogElement.prototype.showModal = function () { this.open = true }
    HTMLDialogElement.prototype.close = function () { this.open = false }
    window.history.replaceState(null, '', '/interactive_portfolio/')
  })

  afterEach(cleanup)

  it('opens a case study and returns to the previous section on Close', async () => {
    window.history.replaceState(null, '', '#projects')
    const user = userEvent.setup()
    render(<App />)

    const trigger = screen.getByRole('link', { name: 'Explore PAWTEL' })
    await user.click(trigger)
    const dialog = screen.getByRole('dialog', { name: 'PAWTEL' })
    expect(window.location.hash).toBe('#project-pawtel')
    expect(within(dialog).getByRole('heading', { name: 'Engineering' })).toBeTruthy()
    expect(within(dialog).getByRole('link', { name: 'PAWTEL on GitHub' }).getAttribute('href')).toBe('https://github.com/doyosogo/Pawtel')

    await user.click(within(dialog).getByRole('button', { name: 'Close' }))
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    expect(window.location.hash).toBe('#projects')
  })

  it('filters projects to implementation evidence and restores all projects', async () => {
    const user = userEvent.setup()
    render(<App />)

    const javascript = screen.getByRole('button', { name: 'JavaScript' })
    await user.click(javascript)
    expect(javascript.getAttribute('aria-pressed')).toBe('true')
    expect(screen.getByRole('link', { name: 'PAWTEL case study' })).toBeTruthy()
    expect(screen.getByText(/Node.js runner coordinates/)).toBeTruthy()
    expect(screen.queryByRole('link', { name: 'Explore Rostaroo' })).toBeNull()

    const all = screen.getByRole('button', { name: 'All projects' })
    await user.click(all)
    expect(all.getAttribute('aria-pressed')).toBe('true')
    expect(javascript.getAttribute('aria-pressed')).toBe('false')
    expect(screen.getByRole('link', { name: 'Explore Rostaroo' })).toBeTruthy()
    expect(screen.queryByRole('heading', { name: 'JavaScript in practice' })).toBeNull()
  })

  it('opens a direct hash and closes within the portfolio', async () => {
    window.history.replaceState(null, '', '#project-rostaroo')
    const user = userEvent.setup()
    render(<App />)

    const dialog = screen.getByRole('dialog', { name: 'Rostaroo' })
    expect(within(dialog).getByRole('heading', { name: 'Gallery' })).toBeTruthy()
    await user.click(within(dialog).getByRole('button', { name: 'Close' }))
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(window.location.pathname).toBe('/interactive_portfolio/')
    expect(window.location.hash).toBe('#projects')
  })

  it('keeps the case study and ordinary section navigation in sync on Back and Forward', async () => {
    window.history.replaceState(null, '', '#about')
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('link', { name: 'Explore Rostaroo' }))
    expect(screen.getByRole('dialog', { name: 'Rostaroo' })).toBeTruthy()

    window.history.back()
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    expect(window.location.hash).toBe('#about')

    window.history.forward()
    await waitFor(() => expect(screen.getByRole('dialog', { name: 'Rostaroo' })).toBeTruthy())
    expect(window.location.hash).toBe('#project-rostaroo')
  })
})
