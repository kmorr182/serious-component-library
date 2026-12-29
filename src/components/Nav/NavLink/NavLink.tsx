import type { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react'
import styles from './NavLink.module.css'

interface NavLinkOwnProps<E extends ElementType> {
  /** What to render. Pass your router's own link (e.g. React Router's `NavLink`) to get
   * client-side navigation. @default 'a' */
  as?: E
  /** Marks this as the page you're on. Not needed with a router link that already sets
   * `aria-current="page"` itself, like React Router's `NavLink`. */
  current?: boolean
  className?: string
  children?: ReactNode
}

export type NavLinkProps<E extends ElementType = 'a'> = NavLinkOwnProps<E> &
  Omit<ComponentPropsWithoutRef<E>, keyof NavLinkOwnProps<E>>

/**
 * A navigation link, for use in a NavBar or NavGroup. The library doesn't depend on a router, so
 * `as` lets each app supply its own. The current page is styled from `aria-current`, so what's
 * shown always matches what screen readers announce.
 */
export function NavLink<E extends ElementType = 'a'>({ as, current, className, children, ...rest }: NavLinkProps<E>) {
  const Component: ElementType = as ?? 'a'

  return (
    <Component
      className={[styles.link, className].filter(Boolean).join(' ')}
      {...(current ? { 'aria-current': 'page' } : {})}
      {...rest}
    >
      {children}
    </Component>
  )
}
