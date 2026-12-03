// @vitest-environment jsdom

import { cleanup, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { App } from './App'
import { projectHash, projects } from './projects'

describe('portfolio projects', () => {
  // jsdom has no modal lifecycle. Chrome checks focus and Escape separately.
  beforeEach(() => {
    HTMLDialogElement.prototype.showModal = function () { this.open = true }
    HTMLDialogElement.prototype.close = function () { this.open = false }
    window.history.replaceState(null, '', '/interactive_portfolio/')
  })

  afterEach(cleanup)

  it.each(projects)('opens $name from its card and restores focus on Close', async project => {
    window.history.replaceState(null, '', '#projects')
    const user = userEvent.setup()
    render(<App />)

    const trigger = screen.getByRole('link', { name: `Explore ${project.name}` })
    await user.click(trigger)
    const dialog = screen.getByRole('dialog', { name: project.name })
    expect(window.location.hash).toBe(projectHash(project))
    expect(within(dialog).getByRole('heading', { name: 'Engineering' })).toBeTruthy()
    expect(within(dialog).getByRole('link', { name: `${project.name} on GitHub` }).getAttribute('href')).toBe(project.source)

    await user.click(within(dialog).getByRole('button', { name: 'Close' }))
    await waitFor(() => expect(document.activeElement).toBe(trigger))
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(window.location.hash).toBe('#projects')
  })

  it('opens the booking demo within PAWTEL and discards its state when the case study closes', async () => {
    const user = userEvent.setup()
    render(<App />)
    const card = screen.getByRole('link', { name: 'Explore PAWTEL' })
    await user.click(card)
    let dialog = screen.getByRole('dialog', { name: 'PAWTEL' })
    await user.click(within(dialog).getByRole('button', { name: 'Try booking demo' }))
    await user.click(within(dialog).getByRole('button', { name: 'Host preview' }))
    expect(within(dialog).getByRole('button', { name: 'Host preview' }).getAttribute('aria-pressed')).toBe('true')
    await user.click(within(dialog).getByRole('button', { name: 'Close' }))
    await waitFor(() => expect(document.activeElement).toBe(card))

    await user.click(card)
    dialog = screen.getByRole('dialog', { name: 'PAWTEL' })
    await user.click(within(dialog).getByRole('button', { name: 'Try booking demo' }))
    expect(within(dialog).getByRole('button', { name: 'Owner preview' }).getAttribute('aria-pressed')).toBe('true')
    expect(within(dialog).getByRole('status').textContent).toContain('No request submitted')
  })

  it('reopens the Rostaroo demo with a fresh draft after closing the case study', async () => {
    const user = userEvent.setup()
    render(<App />)
    const card = screen.getByRole('link', { name: 'Explore Rostaroo' })
    await user.click(card)
    let dialog = within(screen.getByRole('dialog', { name: 'Rostaroo' }))
    await user.click(dialog.getByRole('button', { name: 'Try roster demo' }))
    await user.click(dialog.getByRole('button', { name: 'Publish roster' }))
    expect(dialog.getByRole('status').textContent).toContain('Roster published')
    await user.click(dialog.getByRole('button', { name: 'Close' }))
    await waitFor(() => expect(document.activeElement).toBe(card))

    await user.click(card)
    dialog = within(screen.getByRole('dialog', { name: 'Rostaroo' }))
    await user.click(dialog.getByRole('button', { name: 'Try roster demo' }))
    expect(dialog.getByRole('status').textContent).toContain('Draft')
    expect(dialog.getByRole('button', { name: 'Add draft shift' })).toBeTruthy()
  })

  it('filters projects to implementation evidence and restores all projects', async () => {
    const user = userEvent.setup()
    render(<App />)

    const skills = within(screen.getByRole('region', { name: 'Skills' }))
    const javascript = skills.getByRole('button', { name: 'JavaScript' })
    await user.click(javascript)
    expect(javascript.getAttribute('aria-pressed')).toBe('true')
    expect(screen.getByRole('link', { name: 'PAWTEL case study' })).toBeTruthy()
    expect(screen.getByText(/Node.js runner coordinates/)).toBeTruthy()
    const additional = within(screen.getByRole('region', { name: 'Additional projects' }))
    expect(additional.getByRole('link', { name: 'Explore GymQuest' })).toBeTruthy()
    expect(additional.queryByRole('link', { name: 'Explore Anivue' })).toBeNull()
    const gymQuestLink = skills.getByRole('link', { name: 'GymQuest case study' })
    await user.click(gymQuestLink)
    const dialog = screen.getByRole('dialog', { name: 'GymQuest' })
    await user.click(within(dialog).getByRole('button', { name: 'Close' }))
    await waitFor(() => expect(document.activeElement).toBe(gymQuestLink))
    expect(screen.queryByRole('link', { name: 'Explore Rostaroo' })).toBeNull()

    const all = screen.getByRole('button', { name: 'All projects' })
    await user.click(all)
    expect(all.getAttribute('aria-pressed')).toBe('true')
    expect(javascript.getAttribute('aria-pressed')).toBe('false')
    expect(screen.getByRole('link', { name: 'Explore Rostaroo' })).toBeTruthy()
    expect(additional.getByRole('link', { name: 'Explore Anivue' })).toBeTruthy()
    expect(screen.queryByRole('heading', { name: 'JavaScript in practice' })).toBeNull()
  })

  it.each(projects)('opens a direct hash for $name and closes within the portfolio', async project => {
    window.history.replaceState(null, '', projectHash(project))
    const user = userEvent.setup()
    render(<App />)

    const dialog = screen.getByRole('dialog', { name: project.name })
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

describe('tools catalogue', () => {
  afterEach(cleanup)

  it('searches case-insensitively by name and by an alternate name', async () => {
    const user = userEvent.setup()
    render(<App />)
    const catalogue = within(screen.getByRole('region', { name: 'Tools' }))
    const search = catalogue.getByRole('searchbox', { name: 'Search tools' })

    await user.type(search, 'pOsTgReSqL')
    expect(catalogue.getByRole('button', { name: 'PostgreSQL' })).toBeTruthy()
    expect(catalogue.getByRole('status').textContent).toBe('1 tool')

    await user.clear(search)
    await user.type(search, 'React Query')
    expect(catalogue.getByRole('button', { name: 'TanStack Query' })).toBeTruthy()
    expect(catalogue.queryByRole('button', { name: 'PostgreSQL' })).toBeNull()
  })

  it('combines category and search, reports no matches and resets both filters', async () => {
    const user = userEvent.setup()
    render(<App />)
    const catalogue = within(screen.getByRole('region', { name: 'Tools' }))
    const search = catalogue.getByRole<HTMLInputElement>('searchbox', { name: 'Search tools' })
    const category = catalogue.getByRole<HTMLSelectElement>('combobox', { name: 'Category' })
    const originalCount = catalogue.getByRole('status').textContent

    await user.selectOptions(category, 'design')
    expect(catalogue.getByRole('heading', { name: 'Design and documentation' })).toBeTruthy()
    expect(catalogue.queryByRole('button', { name: 'Python 3' })).toBeNull()
    await user.type(search, 'Postgres')
    expect(catalogue.getByRole('status').textContent).toMatch(/0 tools found/)
    expect(catalogue.queryByRole('heading', { name: 'Design and documentation' })).toBeNull()

    await user.click(catalogue.getByRole('button', { name: 'Reset filters' }))
    expect(search.value).toBe('')
    expect(category.value).toBe('')
    expect(catalogue.getByRole('status').textContent).toBe(originalCount)
    expect(catalogue.getByRole('button', { name: 'Python 3' })).toBeTruthy()
    expect(document.activeElement).toBe(search)
  })

  it('reveals supported context and clears a selection hidden by filtering', async () => {
    const user = userEvent.setup()
    render(<App />)
    const catalogue = within(screen.getByRole('region', { name: 'Tools' }))
    const php = catalogue.getByRole('button', { name: 'PHP' })
    await user.click(php)
    expect(php.getAttribute('aria-pressed')).toBe('true')
    const detail = within(catalogue.getByRole('region', { name: 'PHP' }))
    expect(detail.getByText(/university WordPress hosting stack/)).toBeTruthy()
    expect(detail.queryByRole('link')).toBeNull()

    const category = catalogue.getByRole('combobox', { name: 'Category' })
    await user.selectOptions(category, 'languages')
    expect(catalogue.queryByRole('region', { name: 'PHP' })).toBeNull()
    await user.selectOptions(category, 'delivery')
    expect(catalogue.getByRole('button', { name: 'PHP' }).getAttribute('aria-pressed')).toBe('false')
  })

  it.each([
    ['React Router', 'PAWTEL', '#project-pawtel'],
    ['AniList API', 'Anivue', '#project-anivue'],
    ['Recharts', 'GymQuest', '#project-gymquest'],
  ])('opens %s project evidence and restores focus to the link', async (tool, name, hash) => {
    window.history.replaceState(null, '', '/interactive_portfolio/#tools')
    const user = userEvent.setup()
    render(<App />)
    const catalogue = within(screen.getByRole('region', { name: 'Tools' }))
    await user.click(catalogue.getByRole('button', { name: tool }))
    const link = catalogue.getByRole('link', { name: `${name} case study` })

    await user.click(link)
    const dialog = screen.getByRole('dialog', { name })
    expect(window.location.hash).toBe(hash)
    await user.click(within(dialog).getByRole('button', { name: 'Close' }))
    await waitFor(() => expect(document.activeElement).toBe(link))
    expect(window.location.hash).toBe('#tools')
    expect(screen.queryByRole('dialog')).toBeNull()
  })
})
