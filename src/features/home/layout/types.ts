/** One block of the home page. Its settings depend on the type; the admin editor knows the fields. */
export interface HomeSection {
  id: string
  type: string
  visible: boolean
  settings: Record<string, unknown>
}

export interface HomeLayout {
  sections: HomeSection[]
}

type Settings = Record<string, unknown>

export const str = (s: Settings, key: string): string => (typeof s[key] === 'string' ? (s[key] as string) : '')

export const num = (s: Settings, key: string, fallback: number): number => {
  const n = Number(s[key])
  return Number.isFinite(n) && n > 0 ? n : fallback
}

export const list = (s: Settings, key: string): Settings[] =>
  Array.isArray(s[key]) ? (s[key] as unknown[]).filter((x): x is Settings => !!x && typeof x === 'object') : []
