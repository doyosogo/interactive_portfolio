import { useState } from 'react'
import { PawtelBookingDemo } from './PawtelBookingDemo'

import { RostarooRosterDemo } from './RostarooRosterDemo'

const demos = {
  'pawtel-booking': { Demo: PawtelBookingDemo, subject: 'booking' },
  'rostaroo-roster': { Demo: RostarooRosterDemo, subject: 'roster' },
}
export type ProjectDemoId = keyof typeof demos

export function ProjectDemo({ id }: { id: ProjectDemoId }) {
  const [isOpen, setIsOpen] = useState(false)
  const { Demo, subject } = demos[id]
  return (
    <>
      <button
        type="button"
        className="button primary demo-entry"
        aria-expanded={isOpen}
        aria-controls={isOpen ? 'case-demo' : undefined}
        onClick={() => setIsOpen(open => !open)}
      >{isOpen ? `Hide ${subject} demo` : `Try ${subject} demo`}</button>
      {isOpen && <Demo />}
    </>
  )
}
