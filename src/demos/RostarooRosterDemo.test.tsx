// @vitest-environment jsdom

import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, expect, it } from 'vitest'
import { RostarooRosterDemo } from './RostarooRosterDemo'
import { createRosterState, rosterReducer, type RosterAction } from './rostarooRoster'

afterEach(cleanup)

const button = (name: string) => screen.getByRole('button', { name })
const roster = () => within(screen.getByRole('group', { name: 'Weekly roster' }))
const schedule = () => within(screen.getByRole('group', { name: 'Employee schedule' }))

it('adds an adjacent draft shift, publishes it and lets each employee see only their own published shifts', async () => {
  const user = userEvent.setup()
  render(<RostarooRosterDemo />)
  await user.click(button('Employee preview'))
  expect(schedule().getByText(/after the manager publishes/)).toBeTruthy()
  expect(schedule().queryAllByRole('listitem')).toHaveLength(0)
  await user.click(button('Manager preview'))

  await user.click(button('Add draft shift'))
  expect(screen.getByRole('status').textContent).toContain('Draft shift added for Ada')
  expect(roster().getByRole('button', { name: /Remove Ada shift on Mon 7 Dec, 10:00–12:00/ })).toBeTruthy()
  await user.click(button('Employee preview'))
  expect(schedule().queryAllByRole('listitem')).toHaveLength(0)
  await user.click(button('Manager preview'))
  await user.click(button('Publish roster'))
  expect(screen.getByRole('status').textContent).toContain('Roster published')
  expect(screen.queryByRole('button', { name: 'Add draft shift' })).toBeNull()
  expect(roster().queryByRole('button', { name: /Remove/ })).toBeNull()

  await user.click(button('Employee preview'))
  expect(schedule().getAllByRole('listitem').map(item => item.textContent)).toEqual(['08:00–10:00', '10:00–12:00'])
  await user.selectOptions(screen.getByLabelText('View employee'), 'nia')
  expect(schedule().getAllByRole('listitem').map(item => item.textContent)).toEqual(['09:00–11:00'])

  await user.click(button('Reset demo'))
  expect(button('Manager preview').getAttribute('aria-pressed')).toBe('true')
  expect(screen.getByRole('status').textContent).toContain('Draft')
  expect(roster().getAllByRole('listitem')).toHaveLength(3)
  expect(roster().queryByRole('button', { name: /Remove Ada shift on Mon 7 Dec, 10:00–12:00/ })).toBeNull()
  expect(screen.getByLabelText<HTMLInputElement>('Start time').value).toBe('10:00')
  expect(document.activeElement).toBe(screen.getByRole('heading', { name: 'Rostaroo roster demo' }))
  await user.click(button('Employee preview'))
  expect(screen.getByLabelText<HTMLSelectElement>('View employee').value).toBe('ada')
})

it('blocks backwards times, overlaps and approved time off while preserving the original draft', async () => {
  const user = userEvent.setup()
  render(<RostarooRosterDemo />)
  const start = screen.getByLabelText('Start time')
  const end = screen.getByLabelText('End time')
  await user.clear(end)
  await user.type(end, '09:00')
  await user.click(button('Add draft shift'))
  expect(screen.getByRole('status').textContent).toContain('end after the start')

  await user.clear(start)
  await user.type(start, '08:30')
  await user.click(button('Add draft shift'))
  expect(screen.getByRole('status').textContent).toContain('overlapping shift')

  await user.selectOptions(screen.getByLabelText('Shift day'), 'wed')
  await user.click(button('Add draft shift'))
  expect(screen.getByRole('status').textContent).toContain('approved time off')
  expect(roster().getAllByRole('listitem')).toHaveLength(3)
})

it('keeps availability warnings advisory, requires acknowledgement and invalidates it when the draft changes', async () => {
  const user = userEvent.setup()
  render(<RostarooRosterDemo />)
  const day = screen.getByLabelText('Shift day')
  await user.selectOptions(day, 'thu')
  await user.click(button('Add draft shift'))
  expect(screen.getByRole('status').textContent).toContain('Warning: Unavailable')
  expect(roster().getByText('Warning: Unavailable on this day.')).toBeTruthy()
  await user.click(button('Publish roster'))
  expect(screen.getByRole('status').textContent).toContain('acknowledge the availability warnings')

  const checkbox = screen.getByRole<HTMLInputElement>('checkbox', { name: /acknowledge/ })
  await user.click(checkbox)
  expect(checkbox.checked).toBe(true)
  await user.selectOptions(day, 'fri')
  await user.click(button('Add draft shift'))
  expect(checkbox.checked).toBe(false)
  await user.click(button('Publish roster'))
  expect(screen.getByRole('status').textContent).toContain('acknowledge')
  await user.click(checkbox)
  await user.click(button('Publish roster'))
  expect(screen.getByRole('status').textContent).toContain('Roster published')
})

it('rejects empty publication and keeps the published example stable against draft actions', () => {
  const initial = createRosterState()
  const removals: RosterAction[] = initial.shifts.map(shift => ({ type: 'remove', id: shift.id }))
  const empty = removals.reduce(rosterReducer, initial)
  expect(rosterReducer(empty, { type: 'publish' })).toMatchObject({ status: 'draft', feedback: { text: 'Add at least one shift before publishing.' } })
  const published = rosterReducer(initial, { type: 'publish' })
  expect(rosterReducer(published, { type: 'remove', id: 1 })).toBe(published)
  expect(rosterReducer(published, { type: 'publish' })).toBe(published)
  expect(rosterReducer(published, { type: 'reset' })).toEqual(initial)
})
