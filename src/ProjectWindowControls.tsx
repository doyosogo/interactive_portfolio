import { useState, type RefObject } from 'react'
import type { useWindowMovement } from './useWindowMovement'

export function ProjectWindowControls({ name, closeButton, minimiseButton, onClose, onMinimise, movement }: {
  name: string
  closeButton: RefObject<HTMLButtonElement | null>
  minimiseButton: RefObject<HTMLButtonElement | null>
  onClose: () => void
  onMinimise: () => void
  movement: ReturnType<typeof useWindowMovement>
}) {
  const [showMovement, setShowMovement] = useState(false)

  return (
    <>
      <div className="title-bar project-title-bar">
        <div className="window-drag-area" {...movement.pointer}>
          <span className="window-icon" aria-hidden="true" />
          <h2 id="case-study-title">{name}</h2>
        </div>
        <div className="window-actions">
          <button type="button" className="button window-move" data-window-movement aria-expanded={showMovement}
            aria-controls={showMovement ? 'window-movement' : undefined} onClick={() => setShowMovement(show => !show)}>Move</button>
          <button type="button" className="button" ref={minimiseButton} onClick={onMinimise}>Minimise</button>
          <button type="button" className="button dialog-close" ref={closeButton} onClick={onClose}>Close</button>
        </div>
      </div>
      {showMovement && (
        <div id="window-movement" className="window-movement" data-window-movement role="group" aria-label="Move project window">
          <button className="button" type="button" onClick={() => movement.nudge(-24, 0)}>Left</button>
          <button className="button" type="button" onClick={() => movement.nudge(24, 0)}>Right</button>
          <button className="button" type="button" onClick={() => movement.nudge(0, -24)}>Up</button>
          <button className="button" type="button" onClick={() => movement.nudge(0, 24)}>Down</button>
          <button className="button" type="button" onClick={movement.reset}>Reset position</button>
        </div>
      )}
    </>
  )
}
