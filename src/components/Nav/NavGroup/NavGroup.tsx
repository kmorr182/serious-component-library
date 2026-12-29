import { Children, useId } from 'react'
import type { ReactNode } from 'react'
import { Icon } from '../../Icon'
import linkStyles from '../NavLink/NavLink.module.css'
import { useDisclosure } from '../useDisclosure'
import styles from './NavGroup.module.css'

export interface NavGroupProps {
  /** Text of the button that opens the list. */
  label: string
  /** The links to show, usually `NavLink`s. Each direct child becomes one list item, so pass them
   * directly rather than wrapped in a fragment. */
  children: ReactNode
  /** Which edge of the button the list lines up with. Use `end` near the right side of the
   * page, so the list doesn't run off it. @default 'start' */
  align?: 'start' | 'end'
  className?: string
}

/**
 * A button that shows and hides a list of links. It's a disclosure, not an ARIA `menu`: that role
 * is for lists of actions, and would stop screen readers from treating these as links. For a
 * panel of mixed content, use Popover instead.
 */
export function NavGroup({ label, children, align = 'start', className }: NavGroupProps) {
  const listId = useId()
  const { isOpen, toggle, triggerRef, rootProps, contentProps } = useDisclosure<HTMLDivElement>()

  return (
    <div {...rootProps} className={[styles.root, className].filter(Boolean).join(' ')}>
      <button
        ref={triggerRef}
        type="button"
        className={[linkStyles.link, styles.trigger].join(' ')}
        aria-expanded={isOpen}
        aria-controls={listId}
        onClick={toggle}
      >
        {label}
        <Icon name="chevron-down" size={14} className={styles.chevron} />
      </button>
      <ul
        {...contentProps}
        id={listId}
        // Safari drops list semantics from unstyled lists unless the role is explicit.
        role="list"
        hidden={!isOpen}
        className={[styles.list, align === 'end' ? styles.alignEnd : ''].filter(Boolean).join(' ')}
      >
        {Children.toArray(children).map((child, index) => (
          <li key={index}>{child}</li>
        ))}
      </ul>
    </div>
  )
}
