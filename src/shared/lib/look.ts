import type { CSSProperties } from 'react'

/** Only plain hex colours from the editor are used. */
const colour = (v: unknown): string => (typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v) ? v : '')

/** A text size chosen in the editor, as a percentage of the original. */
const scale = (v: unknown): number => {
  const n = Number(v)
  return n >= 60 && n <= 180 && n !== 100 ? n / 100 : 0
}

/**
 * Turns colour and size choices into class names and CSS variables. Anything not chosen keeps the original design.
 * `names` maps a setting to its short name, for example { background: 'bg' } gives the class "sx-bg" and "--sx-bg".
 */
export function lookProps(look: unknown, prefix: string, names: Record<string, string>): { className: string; style: CSSProperties } {
  const values = (look && typeof look === 'object' ? look : {}) as Record<string, unknown>
  const classes: string[] = []
  const style: Record<string, string | number> = {}
  for (const [key, short] of Object.entries(names)) {
    const value = key.endsWith('Size') ? scale(values[key]) : colour(values[key])
    if (!value) continue
    classes.push(`${prefix}-${short}`)
    style[`--${prefix}-${short}`] = value
  }
  return { className: classes.join(' '), style: style as CSSProperties }
}

export const SECTION_LOOK = { background: 'bg', text: 'fg', button: 'btn', buttonText: 'btnfg', headingSize: 'hs', textSize: 'ts' }
export const FOOTER_LOOK = { background: 'bg', text: 'fg', bandBackground: 'band', bandText: 'bandfg', button: 'btn', buttonText: 'btnfg' }
