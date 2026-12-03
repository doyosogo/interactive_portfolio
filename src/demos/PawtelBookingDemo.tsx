import { useEffect, useReducer, useRef } from 'react'
import { bookingFixture, bookingReducer, createDemoState, reviewStay } from './pawtelBooking'

const utcToday = () => new Date().toISOString().slice(0, 10)
const aud = new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD' })
const money = (cents: number) => aud.format(cents / 100)

const statusMessage = {
  REQUESTED: 'Request submitted. Waiting for the host to respond.',
  AWAITING_PAYMENT: 'Host accepted. Awaiting payment. The booking is not confirmed.',
  DECLINED: 'The host declined the request.',
}

const dateFields = [
  ['checkIn', 'Check-in'],
  ['checkOut', 'Check-out'],
] as const

export function PawtelBookingDemo({ today = utcToday }: { today?: () => string }) {
  const [state, dispatch] = useReducer(bookingReducer, today, clock => createDemoState(clock()))
  const heading = useRef<HTMLHeadingElement>(null)
  const status = useRef<HTMLParagraphElement>(null)
  const booking = state.stage === 'submitted' ? state.booking : undefined
  const bookingStatus = booking?.status
  const review = state.stage === 'draft' && state.role === 'owner' ? reviewStay(state.dates, state.today) : undefined
  const quote = booking?.quote ?? (review && 'quote' in review ? review.quote : undefined)
  const error = state.stage === 'draft' && state.attempted && review && 'field' in review ? review : undefined

  useEffect(() => { heading.current?.focus() }, [])

  useEffect(() => {
    if (bookingStatus) status.current?.focus()
  }, [bookingStatus])

  return (
    <section id="case-demo" className="window booking-demo" aria-labelledby="booking-demo-title">
      <div className="title-bar">
        <span className="window-icon" aria-hidden="true" />
        <h4 id="booking-demo-title" tabIndex={-1} ref={heading}>PAWTEL booking demo</h4>
      </div>
      <div className="booking-demo-body">
        <p className="status">Browser simulation with fictional data. No accounts, payments or real reservations.</p>
        <div className="booking-listing">
          <p><strong>{bookingFixture.listing}</strong> · {bookingFixture.location} · {money(bookingFixture.nightlyCents)} AUD per night</p>
          <p>{bookingFixture.owner} is requesting a stay for {bookingFixture.pet}. {bookingFixture.host} is the host.</p>
        </div>
        <div className="booking-controls">
          <div role="group" aria-label="Demo role" className="booking-controls">
            <button type="button" className="button" aria-pressed={state.role === 'owner'} onClick={() => dispatch({ type: 'role', role: 'owner' })}>Owner preview</button>
            <button type="button" className="button" aria-pressed={state.role === 'host'} onClick={() => dispatch({ type: 'role', role: 'host' })}>Host preview</button>
          </div>
          <button type="button" className="button" onClick={() => {
            dispatch({ type: 'reset', today: today() })
            heading.current?.focus()
          }}>Reset demo</button>
        </div>

        <form noValidate onSubmit={event => {
          event.preventDefault()
          dispatch({ type: 'submit' })
          if (review && 'field' in review) {
            const input = event.currentTarget.elements.namedItem(review.field)
            if (input instanceof HTMLInputElement) input.focus()
          }
        }}>
          {state.stage === 'draft' && state.role === 'owner' && (
            <div className="booking-dates">
              {dateFields.map(([field, label]) => (
                <div key={field}>
                  <label htmlFor={`booking-${field}`}>{label}</label>
                  <input
                    id={`booking-${field}`}
                    name={field}
                    type="date"
                    min={state.today}
                    value={state.dates[field]}
                    required
                    aria-invalid={error?.field === field || undefined}
                    aria-describedby={error?.field === field ? 'booking-date-error' : undefined}
                    onChange={event => dispatch({ type: 'edit', field, value: event.target.value })}
                  />
                  {error?.field === field && <p id="booking-date-error" className="booking-error" role="alert">{error.message}</p>}
                </div>
              ))}
            </div>
          )}

          {quote && (
            <div className="booking-review" aria-label={booking ? 'Submitted request' : 'Request review'} role="group">
              <h5>{booking ? 'Submitted request' : 'Request review'}</h5>
              <p><time dateTime={quote.checkIn}>{quote.checkIn}</time> to <time dateTime={quote.checkOut}>{quote.checkOut}</time> · {quote.nights} {quote.nights === 1 ? 'night' : 'nights'}</p>
              <dl>
                <dt>Stay subtotal</dt><dd>{money(quote.subtotalCents)}</dd>
                <dt>Service fee (10%)</dt><dd>{money(quote.feeCents)}</dd>
                <dt><strong>Total (AUD)</strong></dt><dd><strong>{money(quote.totalCents)}</strong></dd>
              </dl>
            </div>
          )}

          {state.stage === 'draft' && state.role === 'owner' && <button className="button primary" type="submit">Submit request</button>}
        </form>

        <p className="booking-status" role="status" tabIndex={-1} ref={status}>
          <strong>Booking status</strong> {bookingStatus ? statusMessage[bookingStatus] : 'No request submitted.'}
        </p>
        {state.role === 'host' && (
          bookingStatus === 'REQUESTED'
            ? <div className="booking-controls">
                <button type="button" className="button primary" onClick={() => dispatch({ type: 'respond', decision: 'accept' })}>Accept request</button>
                <button type="button" className="button" onClick={() => dispatch({ type: 'respond', decision: 'decline' })}>Decline request</button>
              </div>
            : !bookingStatus && <p>Switch to Owner preview to submit a request for the host to review.</p>
        )}
      </div>
    </section>
  )
}
