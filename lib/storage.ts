export const STORAGE_KEYS = {
  theme: 'forgeloop-theme',
  saved: 'forgeloop-saved',
  registrations: 'forgeloop-registrations',
} as const

export function readStorage<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback
  try {
    const value = window.localStorage.getItem(key)
    if (value === null) return fallback
    const parsed = JSON.parse(value) as T
    // Guard against malformed data whose shape no longer matches the fallback.
    if (Array.isArray(fallback) && !Array.isArray(parsed)) return fallback
    return parsed
  } catch {
    return fallback
  }
}

export function writeStorage<T>(key: string, value: T) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* storage can be unavailable (private mode / quota) — fail silently */
  }
}
