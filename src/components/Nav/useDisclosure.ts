import { useEffect, useRef, useState } from 'react'
import type { FocusEvent, KeyboardEvent, MouseEvent } from 'react'

/**
 * Open/close behavior for a button that shows and hides a list of links. Shared by NavGroup and
 * NavBar's small-screen menu. The list sits right after its button in the page, so Tab order
 * needs no managing. This only handles closing:
 *
 * - Escape, which returns focus to the button
 * - choosing a link, which also returns focus to the button (the link is about to be hidden)
 * - clicking or tabbing outside
 */
export function useDisclosure<Root extends HTMLElement>() {
  const [isOpen, setIsOpen] = useState(false)
  const rootRef = useRef<Root>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isOpen) return
    function handlePointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setIsOpen(false)
    }
    document.addEventListener('pointerdown', handlePointerDown)
    return () => document.removeEventListener('pointerdown', handlePointerDown)
  }, [isOpen])

  function handleBlur(event: FocusEvent) {
    // relatedTarget is null when the whole window loses focus, which shouldn't close anything.
    if (event.relatedTarget && !rootRef.current?.contains(event.relatedTarget)) setIsOpen(false)
  }

  function handleKeyDown(event: KeyboardEvent) {
    if (!isOpen || event.key !== 'Escape') return
    // One Escape closes one level, e.g. a NavGroup inside NavBar's small-screen menu.
    event.stopPropagation()
    setIsOpen(false)
    triggerRef.current?.focus()
  }

  function handleContentClick(event: MouseEvent<HTMLElement>) {
    if (!isOpen || !(event.target as Element).closest('a')) return
    setIsOpen(false)
    if (event.currentTarget.contains(document.activeElement)) triggerRef.current?.focus()
  }

  return {
    isOpen,
    toggle: () => setIsOpen((open) => !open),
    triggerRef,
    /** For the element wrapping both the button and the list. */
    rootProps: { ref: rootRef, onBlur: handleBlur, onKeyDown: handleKeyDown },
    /** For the list itself. */
    contentProps: { onClick: handleContentClick },
  }
}
