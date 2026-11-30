import { forwardRef } from 'react'
import type { ButtonHTMLAttributes, CSSProperties, ReactNode } from 'react'
import { THEME_COLOR_VAR } from '../../theme/colors'
import type { ThemeColor } from '../../theme/colors'
import styles from './Chip.module.css'

export interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Shows the picked/active state. A solid fill, from `color` if given. */
  selected?: boolean
  /** Tint the selected fill from the brand palette. Ignored while not `selected`. */
  color?: ThemeColor
  children?: ReactNode
}

/**
 * A small, pill-shaped selectable option for a set of choices shown side by side (a category
 * picker, a filter row, a tag list), not a single action. It is a `<button>` under the hood,
 * so it keeps normal keyboard and screen-reader button behavior for free. Unlike Button, it's
 * compact and unopinionated about color by default, meant to sit in a group of its own kind
 * rather than stand alone as a call to action.
 */
export const Chip = forwardRef<HTMLButtonElement, ChipProps>(
  ({ selected = false, color, className, type = 'button', style, children, ...rest }, ref) => {
    const classNames = [styles.chip, selected ? styles.selected : '', className].filter(Boolean).join(' ')

    // The tile palette (--chip-color) is deliberately the same dark/saturated value in every
    // theme, unlike --ruk-color-primary. --ruk-color-on-primary is paired specifically with
    // --ruk-color-primary and flips to near-black in dark mode, so it can't also be the text
    // color here — pairing it with a still-dark tile color would be unreadable. Pin a fixed
    // light text color alongside --chip-color instead.
    const chipStyle =
      selected && color ? ({ ...style, '--chip-color': THEME_COLOR_VAR[color], '--chip-on-color': '#ffffff' } as CSSProperties) : style

    return (
      <button ref={ref} type={type} className={classNames} style={chipStyle} aria-pressed={selected} {...rest}>
        {children}
      </button>
    )
  },
)

Chip.displayName = 'Chip'
