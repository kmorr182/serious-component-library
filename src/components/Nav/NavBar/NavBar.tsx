import { Children, forwardRef, useId } from 'react'
import type { ReactNode } from 'react'
import { Icon } from '../../Icon'
import { useDisclosure } from '../useDisclosure'
import styles from './NavBar.module.css'

export interface NavBarProps {
  /** Site name or logo, usually a link to the home page. */
  brand: ReactNode
  /** The main links: `NavLink`s and `NavGroup`s. Each direct child becomes one list item, so pass
   * them directly rather than wrapped in a fragment. */
  children: ReactNode
  /** Extra controls shown at the far right on every screen size, e.g. a settings button. */
  actions?: ReactNode
  /** Accessible name of the navigation landmark. @default 'Primary' */
  label?: string
  /** Keeps the bar at the top of the screen while the page scrolls. */
  sticky?: boolean
  className?: string
}

/**
 * The site header: brand, main links, and actions. On small screens the links move behind a menu
 * button. The ref points at the `<header>`, e.g. for measuring its height.
 */
export const NavBar = forwardRef<HTMLElement, NavBarProps>(
  ({ brand, children, actions, label = 'Primary', sticky = false, className }, ref) => {
    const listId = useId()
    const { isOpen, toggle, triggerRef, rootProps, contentProps } = useDisclosure<HTMLElement>()

    return (
      <header ref={ref} className={[styles.bar, sticky ? styles.sticky : '', className].filter(Boolean).join(' ')}>
        <div className={styles.inner}>
          <div className={styles.brand}>{brand}</div>
          <nav {...rootProps} className={styles.nav} aria-label={label}>
            <button
              ref={triggerRef}
              type="button"
              className={styles.menuButton}
              aria-label="Menu"
              aria-expanded={isOpen}
              aria-controls={listId}
              onClick={toggle}
            >
              <Icon name={isOpen ? 'close' : 'menu'} size={20} />
            </button>
            <ul
              {...contentProps}
              id={listId}
              // Safari drops list semantics from unstyled lists unless the role is explicit.
              role="list"
              className={[styles.links, isOpen ? styles.linksOpen : ''].filter(Boolean).join(' ')}
            >
              {Children.toArray(children).map((child, index) => (
                <li key={index}>{child}</li>
              ))}
            </ul>
          </nav>
          {actions && <div className={styles.actions}>{actions}</div>}
        </div>
      </header>
    )
  },
)

NavBar.displayName = 'NavBar'
