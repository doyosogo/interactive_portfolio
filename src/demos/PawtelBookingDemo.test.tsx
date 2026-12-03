// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, expect, it } from 'vitest'
import { PawtelBookingDemo } from './PawtelBookingDemo'
import { bookingReducer, createDemoState, reviewStay, type DemoAction } from './pawtelBooking'

const today = () => '2027-04-03'
const checkIn = '2027-04-03'
const checkOut = '2027-04-06'

afterEach(cleanup)

function setDates(start: string, end: string) {
  fireEvent.change(screen.getByLabelText('Check-in'), { target: { value: start } })
  fireEvent.change(screen.getByLabelText('Check-out'), { target: { value: end } })
}

it('reviews a single-pet fee rounded half up and updates the total when nights change', () => {
  render(<PawtelBookingDemo today={today} />)
  setDates(checkIn, checkOut)
  const review = within(screen.getByRole('group', { name: 'Request review' }))
  expect(review.getByText(/3 nights/)).toBeTruthy()
  expect(review.getByText('$156.15')).toBeTruthy()
  expect(review.getByText('$15.62')).toBeTruthy()
  expect(review.getByText('$171.77')).toBeTruthy()

  setDates(checkIn, '2027-04-04')
  expect(review.getByText(/1 night/)).toBeTruthy()
  expect(review.getByText('$5.21')).toBeTruthy()
  expect(review.getByText('$57.26')).toBeTruthy()
})

it('blocks missing, past and non-increasing dates and associates the feedback with the input', async () => {
  const user = userEvent.setup()
  render(<PawtelBookingDemo today={today} />)
  const submit = screen.getByRole('button', { name: 'Submit request' })
  await user.click(submit)
  expect(screen.getByRole('alert').textContent).toBe('Enter a valid check-in date.')
  expect(screen.getByLabelText('Check-in').getAttribute('aria-invalid')).toBe('true')

  setDates('2027-04-02', checkOut)
  await user.click(submit)
  expect(screen.getByRole('alert').textContent).toContain('today (UTC) or later')

  setDates(checkIn, '')
  await user.click(submit)
  expect(screen.getByRole('alert').textContent).toBe('Enter a valid check-out date.')

  for (const end of [checkIn, '2027-04-01']) {
    setDates(checkIn, end)
    await user.click(submit)
    expect(screen.getByRole('alert').textContent).toContain('after check-in')
  }
  expect(screen.getByRole('status').textContent).toContain('No request submitted')
  expect(screen.queryByRole('group', { name: 'Request review' })).toBeNull()
})

it('rejects impossible calendar dates even when bypassing the native control', () => {
  expect(reviewStay({ checkIn: '2027-04-31', checkOut: '2027-05-03' }, today())).toMatchObject({ field: 'checkIn' })
})

it.each([
  ['Accept', /Awaiting payment.*not confirmed/],
  ['Decline', /host declined/],
])('lets the host %s a submitted request and resets all demo state', async (action, result) => {
  const user = userEvent.setup()
  render(<PawtelBookingDemo today={today} />)
  const host = screen.getByRole('button', { name: 'Host preview' })
  const owner = screen.getByRole('button', { name: 'Owner preview' })
  setDates(checkIn, checkOut)
  await user.click(host)
  expect(screen.queryByRole('button', { name: 'Accept request' })).toBeNull()
  expect(screen.queryByRole('group', { name: 'Request review' })).toBeNull()

  await user.click(owner)
  await user.click(screen.getByRole('button', { name: 'Submit request' }))
  expect(screen.getByRole('status').textContent).toContain('Waiting for the host')
  expect(screen.queryByLabelText('Check-in')).toBeNull()
  await user.click(host)
  await user.click(screen.getByRole('button', { name: `${action} request` }))
  expect(screen.getByRole('status').textContent).toMatch(result)
  expect(screen.queryByRole('button', { name: 'Accept request' })).toBeNull()
  expect(screen.queryByRole('button', { name: 'Decline request' })).toBeNull()

  await user.click(owner)
  const snapshot = within(screen.getByRole('group', { name: 'Submitted request' }))
  expect(snapshot.getByText('$171.77')).toBeTruthy()
  expect(snapshot.getByText(checkIn)).toBeTruthy()
  expect(snapshot.getByText(checkOut)).toBeTruthy()

  await user.click(host)
  await user.click(screen.getByRole('button', { name: 'Reset demo' }))
  expect(owner.getAttribute('aria-pressed')).toBe('true')
  expect(screen.getByLabelText<HTMLInputElement>('Check-in').value).toBe('')
  expect(screen.getByLabelText<HTMLInputElement>('Check-out').value).toBe('')
  expect(screen.queryByRole('group', { name: 'Submitted request' })).toBeNull()
  expect(screen.getByRole('status').textContent).toContain('No request submitted')
  expect(document.activeElement).toBe(screen.getByRole('heading', { name: 'PAWTEL booking demo' }))
})

it('rejects wrong-role, duplicate and out-of-order transitions without changing the submitted quote', () => {
  const actions: DemoAction[] = [
    { type: 'edit', field: 'checkIn', value: checkIn },
    { type: 'edit', field: 'checkOut', value: checkOut },
    { type: 'submit' },
  ]
  const empty = createDemoState(today())
  const accept: DemoAction = { type: 'respond', decision: 'accept' }
  expect(bookingReducer(empty, accept)).toBe(empty)
  const requested = actions.reduce(bookingReducer, empty)
  expect(bookingReducer(requested, accept)).toBe(requested)
  expect(bookingReducer(requested, { type: 'submit' })).toBe(requested)
  expect(bookingReducer(requested, { type: 'edit', field: 'checkOut', value: '2027-04-09' })).toBe(requested)
  const host = bookingReducer(requested, { type: 'role', role: 'host' })
  const accepted = bookingReducer(host, accept)
  expect(accepted).toMatchObject({ booking: { status: 'AWAITING_PAYMENT', quote: { checkOut, totalCents: 17177 } } })
  expect(bookingReducer(accepted, accept)).toBe(accepted)
  expect(bookingReducer(accepted, { type: 'respond', decision: 'decline' })).toBe(accepted)
})
