/** A limited, brand-consistent palette. It is not an arbitrary CSS color. Components stay
 * visually consistent across apps instead of drifting off-brand one tile/chip at a time */
export type ThemeColor = 'emerald' | 'violet' | 'amber' | 'cobalt' | 'ruby' | 'forest' | 'wine' | 'slate' | 'magenta'

export const THEME_COLOR_VAR: Record<ThemeColor, string> = {
  emerald: 'var(--ruk-color-tile-emerald)',
  violet: 'var(--ruk-color-tile-violet)',
  amber: 'var(--ruk-color-tile-amber)',
  cobalt: 'var(--ruk-color-tile-cobalt)',
  ruby: 'var(--ruk-color-tile-ruby)',
  forest: 'var(--ruk-color-tile-forest)',
  wine: 'var(--ruk-color-tile-wine)',
  slate: 'var(--ruk-color-tile-slate)',
  magenta: 'var(--ruk-color-tile-magenta)',
}
