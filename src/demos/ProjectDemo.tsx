import { useState } from 'react'
import { PawtelBookingDemo } from './PawtelBookingDemo'

const demos = { 'pawtel-booking': PawtelBookingDemo }
export type ProjectDemoId = keyof typeof demos

export function ProjectDemo({ id }: { id: ProjectDemoId }) {
  const [isOpen, setIsOpen] = useState(false)
  const Demo = demos[id]
  return (
    <>
      <button
        type="button"
        className="button primary booking-entry"
        aria-expanded={isOpen}
        aria-controls={isOpen ? 'case-demo' : undefined}
        onClick={() => setIsOpen(open => !open)}
      >{isOpen ? 'Hide booking demo' : 'Try booking demo'}</button>
      {isOpen && <Demo />}
    </>
  )
}
