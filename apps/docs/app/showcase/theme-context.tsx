'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'

export type ThemeNameT =
  | 'default'
  | 'default-dark'
  | 'accessible'
  | 'accessible-dark'

export type ThemeContextValueT = {
  theme: ThemeNameT
  setTheme: (next: ThemeNameT) => void
  toggleDarkVariant: () => void
  uiScalePercent: number
  increaseScale: () => void
  decreaseScale: () => void
}

const MINIMUM_SCALE_PERCENT = 80
const MAXIMUM_SCALE_PERCENT = 130
const SCALE_STEP_PERCENT = 10
const DEFAULT_SCALE_PERCENT = 100
const DEFAULT_THEME: ThemeNameT = 'default'

const ThemeContext = createContext<ThemeContextValueT | null>(null)

const darkCounterpartByTheme: Record<ThemeNameT, ThemeNameT> = {
  default: 'default-dark',
  'default-dark': 'default',
  accessible: 'accessible-dark',
  'accessible-dark': 'accessible',
}

export const ThemeProvider = (props: { children: ReactNode }) => {
  const [theme, setThemeState] = useState<ThemeNameT>(DEFAULT_THEME)
  const [uiScalePercent, setUiScalePercent] = useState<number>(
    DEFAULT_SCALE_PERCENT,
  )

  useEffect(() => {
    const rootElement = document.documentElement
    rootElement.setAttribute('data-theme', theme)
  }, [theme])

  useEffect(() => {
    const rootElement = document.documentElement
    const scaleRatio = uiScalePercent / 100
    rootElement.style.setProperty('--ui-scale', String(scaleRatio))
  }, [uiScalePercent])

  const setTheme = (next: ThemeNameT) => {
    setThemeState(next)
  }

  const toggleDarkVariant = () => {
    const counterpart = darkCounterpartByTheme[theme]
    setThemeState(counterpart)
  }

  const increaseScale = () => {
    const nextScale = uiScalePercent + SCALE_STEP_PERCENT
    if (nextScale > MAXIMUM_SCALE_PERCENT) {
      return
    }
    setUiScalePercent(nextScale)
  }

  const decreaseScale = () => {
    const nextScale = uiScalePercent - SCALE_STEP_PERCENT
    if (nextScale < MINIMUM_SCALE_PERCENT) {
      return
    }
    setUiScalePercent(nextScale)
  }

  const contextValue: ThemeContextValueT = {
    theme,
    setTheme,
    toggleDarkVariant,
    uiScalePercent,
    increaseScale,
    decreaseScale,
  }

  return (
    <ThemeContext.Provider value={contextValue}>
      {props.children}
    </ThemeContext.Provider>
  )
}

export const useTheme = (): ThemeContextValueT => {
  const contextValue = useContext(ThemeContext)
  if (!contextValue) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return contextValue
}

export const themeOptionList: { value: ThemeNameT; label: string }[] = [
  { value: 'default', label: 'Default' },
  { value: 'default-dark', label: 'Default Dark' },
  { value: 'accessible', label: 'Accessible' },
  { value: 'accessible-dark', label: 'Accessible Dark' },
]

export const scaleBoundaries = {
  minimum: MINIMUM_SCALE_PERCENT,
  maximum: MAXIMUM_SCALE_PERCENT,
}
