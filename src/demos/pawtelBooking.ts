export const bookingFixture = {
  listing: 'Wattle Lane Garden Stay',
  location: 'Adelaide',
  pet: 'Biscuit, a dog',
  owner: 'Sam',
  host: 'Alex',
  nightlyCents: 5205,
} as const

const millisecondsPerDay = 86_400_000

type Stay = { checkIn: string; checkOut: string }
type DateField = keyof Stay
type Role = 'owner' | 'host'
type BookingStatus = 'REQUESTED' | 'AWAITING_PAYMENT' | 'DECLINED'

type Quote = Stay & {
  nights: number
  subtotalCents: number
  feeCents: number
  totalCents: number
}

type Review = { quote: Quote } | { field: DateField; message: string }
type Booking = { status: BookingStatus; quote: Quote }

export type DemoState = { today: string; role: Role } & (
  | { stage: 'draft'; dates: Stay; attempted: boolean }
  | { stage: 'submitted'; booking: Booking }
)

export type DemoAction =
  | { type: 'role'; role: Role }
  | { type: 'edit'; field: DateField; value: string }
  | { type: 'submit' }
  | { type: 'respond'; decision: 'accept' | 'decline' }
  | { type: 'reset'; today: string }

export function createDemoState(today: string): DemoState {
  return { today, role: 'owner', stage: 'draft', dates: { checkIn: '', checkOut: '' }, attempted: false }
}

function utcDay(value: string): number | undefined {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || value.startsWith('0000')) return
  const date = new Date(`${value}T00:00:00Z`)
  if (!Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value) {
    return date.getTime() / millisecondsPerDay
  }
}

export function reviewStay(dates: Stay, today: string): Review {
  const start = utcDay(dates.checkIn)
  const end = utcDay(dates.checkOut)
  if (start === undefined) return { field: 'checkIn', message: 'Enter a valid check-in date.' }
  if (dates.checkIn < today) return { field: 'checkIn', message: 'Check-in must be today (UTC) or later.' }
  if (end === undefined) return { field: 'checkOut', message: 'Enter a valid check-out date.' }
  if (end <= start) return { field: 'checkOut', message: 'Check-out must be after check-in.' }

  const nights = end - start
  const subtotalCents = nights * bookingFixture.nightlyCents
  // PAWTEL charges 10% and rounds half up to the nearest cent.
  const feeCents = Math.floor((subtotalCents + 5) / 10)
  return { quote: { ...dates, nights, subtotalCents, feeCents, totalCents: subtotalCents + feeCents } }
}

export function bookingReducer(state: DemoState, action: DemoAction): DemoState {
  switch (action.type) {
    case 'reset':
      return createDemoState(action.today)
    case 'role':
      return { ...state, role: action.role }
    case 'edit':
      if (state.stage !== 'draft' || state.role !== 'owner') return state
      return { ...state, dates: { ...state.dates, [action.field]: action.value } }
    case 'submit': {
      if (state.stage !== 'draft' || state.role !== 'owner') return state
      const review = reviewStay(state.dates, state.today)
      if ('field' in review) return { ...state, attempted: true }
      return { today: state.today, role: state.role, stage: 'submitted', booking: { status: 'REQUESTED', quote: review.quote } }
    }
    case 'respond':
      if (state.stage !== 'submitted' || state.role !== 'host' || state.booking.status !== 'REQUESTED') return state
      return {
        ...state,
        booking: { ...state.booking, status: action.decision === 'accept' ? 'AWAITING_PAYMENT' : 'DECLINED' },
      }
  }
}
