/**
 * Professional Theme Provider
 * Unified dark/light mode management with next-themes
 */

import { ThemeProvider as NextThemeProvider } from 'next-themes'
import { ReactNode } from 'react'

interface CustomThemeProviderProps {
  children: ReactNode
}

export function ThemeProvider({ children }: CustomThemeProviderProps) {
  return (
    <NextThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={true}
      disableTransitionOnChange={false}
      themes={['light', 'dark', 'system']}
    >
      {children}
    </NextThemeProvider>
  )
}

export { useTheme } from 'next-themes'