import { useEffect, useReducer, useRef, useState, type FormEvent } from 'react'
import {
  createRosterState, findStaff, formatRosterTime, rosterReducer, rosterStaff, rosterWeek, shiftWarning, visibleRosterShifts,
  type RosterDay,
} from './rostarooRoster'

function AssignmentForm({ onAssign }: { onAssign: (form: HTMLFormElement) => void }) {
  const [employee, setEmployee] = useState<string>(rosterStaff[0].id)
  const [day, setDay] = useState<RosterDay>(rosterWeek.days[0].id)
  const staff = findStaff(employee)
  const available = staff?.availability[day]
  const availability = staff?.timeOff.includes(day)
    ? 'Approved time off'
    : available ? `${formatRosterTime(available[0])}–${formatRosterTime(available[1])}` : 'Unavailable'

  function assign(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    onAssign(event.currentTarget)
  }

  return (
    <form className="roster-assignment" onSubmit={assign} noValidate>
      <h5>Assign a draft shift</h5>
      <div className="roster-fields">
        <label>Staff member
          <select name="employee" value={employee} onChange={event => setEmployee(event.target.value)}>
            {rosterStaff.map(person => <option key={person.id} value={person.id}>{person.name} · {person.role}</option>)}
          </select>
        </label>
        <label>Shift day
          <select name="day" value={day} onChange={event => setDay(event.target.value as RosterDay)}>
            {rosterWeek.days.map(date => <option key={date.id} value={date.id}>{date.label}</option>)}
          </select>
        </label>
        <label>Start time<input name="start" required maxLength={5} placeholder="HH:MM" defaultValue="10:00" /></label>
        <label>End time<input name="end" required maxLength={5} placeholder="HH:MM" defaultValue="12:00" /></label>
      </div>
      <p className="status">Availability for this day · {availability}. Enter 24-hour Adelaide time. Use 24:00 for midnight at the end of a shift.</p>
      <button type="submit" className="button">Add draft shift</button>
    </form>
  )
}

function focusDemoHeading(heading: HTMLHeadingElement | null) {
  heading?.focus({ preventScroll: true })
  heading?.scrollIntoView?.({ block: 'start' })
}

export function RostarooRosterDemo() {
  const [state, dispatch] = useReducer(rosterReducer, undefined, createRosterState)
  const [formVersion, setFormVersion] = useState(0)
  const heading = useRef<HTMLHeadingElement>(null)
  const manager = state.role === 'manager'
  const draft = state.status === 'draft'
  const shifts = visibleRosterShifts(state)
  const warnings = manager && draft ? shifts.filter(shiftWarning).length : 0
  const daysWithShifts = rosterWeek.days.filter(day => shifts.some(shift => shift.day === day.id))
  const summary = state.feedback?.text ?? (draft ? 'Draft · Manager preview only' : 'Published · Employee shifts visible')

  useEffect(() => { focusDemoHeading(heading.current) }, [])

  function addShift(form: HTMLFormElement) {
    const data = new FormData(form)
    dispatch({
      type: 'add', employee: String(data.get('employee')), day: String(data.get('day')),
      start: String(data.get('start')), end: String(data.get('end')),
    })
  }

  return (
    <section id="case-demo" className="window roster-demo" aria-labelledby="roster-demo-title">
      <div className="title-bar">
        <span className="window-icon" aria-hidden="true" />
        <h4 id="roster-demo-title" tabIndex={-1} ref={heading}>Rostaroo roster demo</h4>
      </div>
      <div className="roster-demo-body">
        <p className="status">Simplified browser demonstration with fictional staff and shifts. It covers drafting and first publication.</p>
        <p><strong>{rosterWeek.venue}</strong> · {rosterWeek.label} · Adelaide time</p>
        <div className="roster-controls">
          <div className="roster-controls" role="group" aria-label="Roster demo role">
            <button type="button" className="button" aria-pressed={manager} onClick={() => dispatch({ type: 'role', role: 'manager' })}>Manager preview</button>
            <button type="button" className="button" aria-pressed={!manager} onClick={() => dispatch({ type: 'role', role: 'employee' })}>Employee preview</button>
          </div>
          <button type="button" className="button" onClick={() => {
            dispatch({ type: 'reset' })
            setFormVersion(version => version + 1)
            focusDemoHeading(heading.current)
          }}>Reset demo</button>
        </div>
        <p className="roster-state"><strong>Roster status</strong> {draft ? 'Draft' : 'Published'}</p>

        {!manager && (
          <label className="roster-employee">View employee
            <select value={state.employee} onChange={event => dispatch({ type: 'employee', employee: event.target.value })}>
              {rosterStaff.map(person => <option key={person.id} value={person.id}>{person.name} · {person.role}</option>)}
            </select>
          </label>
        )}

        <div className="roster-week" role="group" aria-label={manager ? 'Weekly roster' : 'Employee schedule'}>
          <h5>{manager ? 'Weekly roster' : 'My shifts'}</h5>
          {shifts.length === 0 && (
            <p>{manager ? 'No shifts in this roster.' : draft ? 'Shifts appear here after the manager publishes the roster.' : 'No published shifts for this employee this week.'}</p>
          )}
          {daysWithShifts.map(day => (
            <div key={day.id} className="roster-day">
              <h6>{day.label}</h6>
              <ul>
                {shifts.filter(shift => shift.day === day.id).sort((a, b) => a.start - b.start).map(shift => {
                  const name = findStaff(shift.employee)?.name
                  const time = `${formatRosterTime(shift.start)}–${formatRosterTime(shift.end)}`
                  const warning = manager && draft ? shiftWarning(shift) : undefined
                  return (
                    <li key={shift.id}>
                      <span>{manager && <strong>{name} · </strong>}{time}</span>
                      {warning && <span className="roster-warning">Warning: {warning}</span>}
                      {manager && draft && (
                        <button className="button" type="button" aria-label={`Remove ${name} shift on ${day.label}, ${time}`} onClick={() => {
                          heading.current?.focus()
                          dispatch({ type: 'remove', id: shift.id })
                        }}>Remove</button>
                      )}
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
          {shifts.length > 0 && daysWithShifts.length < rosterWeek.days.length && <p className="status">No shifts on the remaining days.</p>}
        </div>

        {manager && draft && <AssignmentForm key={formVersion} onAssign={addShift} />}

        {manager && draft && warnings > 0 && (
          <label className="roster-ack">
            <input type="checkbox" checked={state.acknowledged} onChange={event => dispatch({ type: 'acknowledge', checked: event.target.checked })} />
            I acknowledge the availability warnings ({warnings}).
          </label>
        )}
        <p role="status" className={`roster-feedback ${state.feedback?.level ?? ''}`}>{summary}</p>
        {manager && draft && (
          <button type="button" className="button primary roster-publish" onClick={() => {
            if (shifts.length && (!warnings || state.acknowledged)) heading.current?.focus()
            dispatch({ type: 'publish' })
          }}>Publish roster</button>
        )}
        {manager && !draft && <p>This demo ends at first publication. Rostaroo handles later changes through recorded amendments.</p>}
      </div>
    </section>
  )
}
