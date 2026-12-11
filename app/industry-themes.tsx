'use client'

import { Select, applyDarkTheme, applyTheme, createTheme } from '@arkite-ui/core'
import { useEffect, useState, useSyncExternalStore } from 'react'

const themes = {
  finance: {
    label: 'Financial operations',
    primary: '#542985',
    accent: '#633A8E',
    radius: '0',
    light: { background: '245 20% 99%', muted: '248 18% 96%', border: '248 14% 88%' },
    dark: { background: '248 15% 10%', muted: '248 17% 18%', border: '248 12% 28%' },
  },
  commerce: {
    label: 'E-commerce',
    primary: '#2455A6',
    accent: '#AC590A',
    radius: '18px',
    light: { background: '42 34% 97%', muted: '43 53% 93%', border: '41 25% 86%' },
    dark: { background: '37 23% 13%', muted: '37 25% 21%', border: '37 19% 31%' },
  },
  crm: {
    label: 'B2B CRM',
    primary: '#154E98',
    accent: '#38629A',
    radius: '6px',
    light: { background: '213 28% 96%', muted: '213 28% 93%', border: '213 20% 86%' },
    dark: { background: '219 29% 14%', muted: '216 22% 21%', border: '215 24% 32%' },
  },
} as const

type ThemeId = keyof typeof themes

const storageKey = 'arkite-starter-industry-theme'

function isTheme(value: string | null): value is ThemeId {
  return value !== null && Object.hasOwn(themes, value)
}

function readTheme(): ThemeId | '' {
  const requested = new URLSearchParams(window.location.search).get('theme')
  if (isTheme(requested)) return requested
  try {
    const stored = window.localStorage.getItem(storageKey)
    return isTheme(stored) ? stored : ''
  } catch {
    return ''
  }
}

function subscribeToTheme(listener: () => void) {
  window.addEventListener('storage', listener)
  return () => window.removeEventListener('storage', listener)
}

const serverTheme = () => '' as const

export function IndustryThemeSelect() {
  const initial = useSyncExternalStore(subscribeToTheme, readTheme, serverTheme)
  const [override, setOverride] = useState<ThemeId>()
  const selected = override ?? initial

  useEffect(() => {
    const root = document.documentElement
    if (!selected) return

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    const { label, light, dark, ...options } = themes[selected]
    const baseTheme = createTheme({ name: label, ...options })
    const theme = {
      ...baseTheme,
      light: { ...baseTheme.light, ...light },
      dark: { ...baseTheme.dark, ...dark },
    }
    function paint() {
      root.dataset.starterTheme = selected
      if (mediaQuery.matches) applyDarkTheme(theme, root)
      else applyTheme(theme, root)
    }
    paint()
    mediaQuery.addEventListener('change', paint)
    try {
      window.localStorage.setItem(storageKey, selected)
    } catch {
      // The applied theme remains active for the current session.
    }
    return () => mediaQuery.removeEventListener('change', paint)
  }, [selected])

  return (
    <Select
      aria-label="Industry theme"
      className="starter-theme-select"
      size="sm"
      value={selected}
      onChange={(event) => {
        const choice = event.target.value
        if (isTheme(choice)) {
          const url = new URL(window.location.href)
          if (url.searchParams.has('theme')) {
            url.searchParams.set('theme', choice)
            window.history.replaceState(null, '', url)
          }
          setOverride(choice)
        }
      }}
    >
      <option value="" disabled>
        Theme
      </option>
      {Object.entries(themes).map(([id, { label }]) => (
        <option key={id} value={id}>
          {label}
        </option>
      ))}
    </Select>
  )
}
