export const rosterWeek = {
  venue: 'Paperbark Corner Café',
  label: '7–13 December 2026',
  days: [
    { id: 'mon', label: 'Mon 7 Dec' },
    { id: 'tue', label: 'Tue 8 Dec' },
    { id: 'wed', label: 'Wed 9 Dec' },
    { id: 'thu', label: 'Thu 10 Dec' },
    { id: 'fri', label: 'Fri 11 Dec' },
    { id: 'sat', label: 'Sat 12 Dec' },
    { id: 'sun', label: 'Sun 13 Dec' },
  ],
} as const

export type RosterDay = typeof rosterWeek.days[number]['id']
type Hours = readonly [start: number, end: number]

type Employee = {
  id: string
  name: string
  role: string
  availability: Readonly<Partial<Record<RosterDay, Hours>>>
  timeOff: readonly RosterDay[]
}

const morning = [480, 720] as const
const midday = [600, 900] as const

export const rosterStaff = [
  { id: 'ada', name: 'Ada', role: 'Barista', availability: { mon: morning, tue: morning, wed: morning, fri: morning }, timeOff: ['wed'] },
  { id: 'leo', name: 'Leo', role: 'Floor', availability: { mon: midday, wed: midday, thu: midday, sat: midday }, timeOff: [] },
  { id: 'nia', name: 'Nia', role: 'Kitchen', availability: { tue: morning, fri: morning, sat: morning, sun: morning }, timeOff: [] },
] as const satisfies readonly Employee[]

type StaffId = typeof rosterStaff[number]['id']
type Shift = Readonly<{ id: number; employee: StaffId; day: RosterDay; start: number; end: number }>

const initialShifts: readonly Shift[] = [
  { id: 1, employee: 'ada', day: 'mon', start: 480, end: 600 },
  { id: 2, employee: 'leo', day: 'mon', start: 600, end: 720 },
  { id: 3, employee: 'nia', day: 'tue', start: 540, end: 660 },
]

type Feedback = { level: 'error' | 'warning' | 'success'; text: string }
type Role = 'manager' | 'employee'

export type RosterState = {
  role: Role
  employee: StaffId
  shifts: readonly Shift[]
  feedback?: Feedback
} & (
  | { status: 'draft'; nextId: number; acknowledged: boolean }
  | { status: 'published' }
)

export type RosterAction =
  | { type: 'role'; role: Role }
  | { type: 'employee'; employee: string }
  | { type: 'add'; employee: string; day: string; start: string; end: string }
  | { type: 'remove'; id: number }
  | { type: 'acknowledge'; checked: boolean }
  | { type: 'publish' }
  | { type: 'reset' }

export const createRosterState = (): RosterState => ({
  role: 'manager', employee: 'ada', status: 'draft', shifts: initialShifts, nextId: 4, acknowledged: false,
})

export function findStaff(id: string): (Employee & { id: StaffId }) | undefined {
  return rosterStaff.find(employee => employee.id === id)
}

export function findDay(id: string) {
  return rosterWeek.days.find(day => day.id === id)
}

export function formatRosterTime(minutes: number) {
  return `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`
}

function parseTime(value: string, end = false) {
  if (end && value === '24:00') return 1440
  if (!/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value)) return undefined
  const [hours, minutes] = value.split(':').map(Number)
  return hours * 60 + minutes
}

export function shiftWarning(shift: Shift): string | undefined {
  const employee = findStaff(shift.employee)
  const available = employee?.availability[shift.day]
  if (!available) return 'Unavailable on this day.'
  if (shift.start < available[0] || shift.end > available[1]) return 'Outside available hours.'
}

export function visibleRosterShifts(state: RosterState) {
  if (state.role === 'manager') return state.shifts
  if (state.status === 'draft') return []
  return state.shifts.filter(shift => shift.employee === state.employee)
}

function reportError(state: RosterState, text: string): RosterState {
  return { ...state, feedback: { level: 'error', text } }
}

export function rosterReducer(state: RosterState, action: RosterAction): RosterState {
  switch (action.type) {
    case 'reset':
      return createRosterState()
    case 'role':
      return { ...state, role: action.role, feedback: undefined }
    case 'employee': {
      const employee = findStaff(action.employee)
      return employee ? { ...state, employee: employee.id } : state
    }
  }

  // This example stops at initial publication. Rostaroo uses a separate amendment workflow.
  if (state.role !== 'manager' || state.status !== 'draft') return state

  switch (action.type) {
    case 'add': {
      const employee = findStaff(action.employee)
      const day = findDay(action.day)
      if (!employee || !day) return reportError(state, 'Choose a staff member and a day in the example week.')

      const start = parseTime(action.start)
      const end = parseTime(action.end, true)
      if (start === undefined || end === undefined || end <= start) {
        return reportError(state, 'Enter Adelaide times in HH:MM with an end after the start.')
      }
      if (employee.timeOff.includes(day.id)) return reportError(state, `${employee.name} has approved time off on ${day.label}.`)
      if (state.shifts.some(shift =>
        shift.employee === employee.id && shift.day === day.id && start < shift.end && shift.start < end,
      )) return reportError(state, `${employee.name} already has an overlapping shift on ${day.label}.`)

      const shift: Shift = { id: state.nextId, employee: employee.id, day: day.id, start, end }
      const warning = shiftWarning(shift)
      return {
        ...state, shifts: [...state.shifts, shift], nextId: state.nextId + 1, acknowledged: false,
        feedback: warning
          ? { level: 'warning', text: `Draft shift added for ${employee.name}. Warning: ${warning}` }
          : { level: 'success', text: `Draft shift added for ${employee.name}.` },
      }
    }
    case 'remove':
      if (!state.shifts.some(shift => shift.id === action.id)) return state
      return {
        ...state, shifts: state.shifts.filter(shift => shift.id !== action.id), acknowledged: false,
        feedback: { level: 'success', text: 'Draft shift removed.' },
      }
    case 'acknowledge':
      return { ...state, acknowledged: action.checked, feedback: undefined }
    case 'publish':
      if (!state.shifts.length) return reportError(state, 'Add at least one shift before publishing.')
      if (!state.acknowledged && state.shifts.some(shiftWarning)) {
        return reportError(state, 'Review and acknowledge the availability warnings before publishing.')
      }
      return {
        status: 'published', shifts: state.shifts, role: state.role, employee: state.employee,
        feedback: { level: 'success', text: 'Roster published. Employees can now see their own shifts.' },
      }
  }
}
