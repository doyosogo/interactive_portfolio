import { useLayoutEffect, useRef, type PointerEvent, type RefObject } from 'react'

const desktop = '(min-width: 960px) and (min-height: 560px)'
const inset = 8
type Position = { x: number; y: number }
const centre = { x: 0, y: 0 }

function withinBounds(value: number, start: number, end: number, limit: number) {
  return Math.min(Math.floor(limit - inset - end), Math.max(Math.ceil(inset - start), Math.round(value)))
}

export function useWindowMovement(dialog: RefObject<HTMLDialogElement | null>, session: string | undefined, open: boolean) {
  const position = useRef<Position>(centre)
  const drag = useRef<{ id: number; handle: HTMLElement; origin: Position; pointer: Position } | null>(null)

  function apply(next: Position) {
    const modal = dialog.current
    if (!modal) return
    position.current = next
    modal.style.setProperty('--window-x', `${next.x}px`)
    modal.style.setProperty('--window-y', `${next.y}px`)
  }

  function moveTo(next: Position) {
    const modal = dialog.current
    if (!modal?.open || !window.matchMedia?.(desktop).matches) return
    const rect = modal.getBoundingClientRect()
    const { x, y } = position.current
    apply({
      x: withinBounds(next.x, rect.left - x, rect.right - x, document.documentElement.clientWidth),
      y: withinBounds(next.y, rect.top - y, rect.bottom - y, document.documentElement.clientHeight),
    })
  }

  function stopDrag() {
    const current = drag.current
    drag.current = null
    if (current?.handle.hasPointerCapture(current.id)) current.handle.releasePointerCapture(current.id)
  }

  useLayoutEffect(() => {
    position.current = centre
    dialog.current?.style.removeProperty('--window-x')
    dialog.current?.style.removeProperty('--window-y')
  }, [dialog, session])

  useLayoutEffect(() => {
    const modal = dialog.current
    const media = window.matchMedia?.(desktop)
    if (!modal || !open || !media) return

    function constrain() {
      stopDrag()
      if (media?.matches) {
        moveTo(position.current)
      } else {
        apply(centre)
        const focused = document.activeElement
        if (!modal?.contains(focused) || focused?.closest('[data-window-movement]')) {
          modal?.querySelector<HTMLButtonElement>('.dialog-close')?.focus({ preventScroll: true })
        }
      }
    }

    constrain()
    window.addEventListener('resize', constrain)
    media.addEventListener('change', constrain)
    const observer = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(constrain)
    observer?.observe(modal)
    return () => {
      stopDrag()
      window.removeEventListener('resize', constrain)
      media.removeEventListener('change', constrain)
      observer?.disconnect()
    }
  }, [dialog, open, session])

  return {
    nudge(x: number, y: number) { moveTo({ x: position.current.x + x, y: position.current.y + y }) },
    reset() { apply(centre) },
    pointer: {
      onPointerDown(event: PointerEvent<HTMLElement>) {
        if (event.button !== 0 || !event.isPrimary || event.pointerType === 'touch'
          || !window.matchMedia?.(`${desktop} and (pointer: fine)`).matches) return
        event.preventDefault()
        const handle = event.currentTarget
        handle.setPointerCapture(event.pointerId)
        drag.current = { id: event.pointerId, handle, origin: position.current, pointer: { x: event.clientX, y: event.clientY } }
      },
      onPointerMove(event: PointerEvent<HTMLElement>) {
        const current = drag.current
        if (current?.id !== event.pointerId) return
        moveTo({ x: current.origin.x + event.clientX - current.pointer.x, y: current.origin.y + event.clientY - current.pointer.y })
      },
      onPointerUp(event: PointerEvent<HTMLElement>) { if (drag.current?.id === event.pointerId) stopDrag() },
      onPointerCancel(event: PointerEvent<HTMLElement>) { if (drag.current?.id === event.pointerId) stopDrag() },
      onLostPointerCapture(event: PointerEvent<HTMLElement>) { if (drag.current?.id === event.pointerId) stopDrag() },
    },
  }
}
