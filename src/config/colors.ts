/**
 * Design System - Color Palette
 * Centralized color configuration for consistent theming
 */

export const colors = {
  // Primary brand colors
  primary: {
    50: '#f0f9ff',
    100: '#e0f2fe',
    200: '#bae6fd',
    300: '#7dd3fc',
    400: '#38bdf8',
    500: '#0ea5e9',
    600: '#0284c7',
    700: '#0369a1',
    800: '#075985',
    900: '#0c4a6e',
    950: '#082f49',
  },

  // Secondary colors
  secondary: {
    50: '#fdf4ff',
    100: '#fae8ff',
    200: '#f5d0fe',
    300: '#f0abfc',
    400: '#e879f9',
    500: '#d946ef',
    600: '#c026d3',
    700: '#a21caf',
    800: '#86198f',
    900: '#701a75',
    950: '#4a044e',
  },

  // Accent colors
  accent: {
    purple: {
      light: '#8b5cf6',
      DEFAULT: '#7c3aed',
      dark: '#6d28d9',
    },
    pink: {
      light: '#ec4899',
      DEFAULT: '#db2777',
      dark: '#be185d',
    },
    orange: {
      light: '#fb923c',
      DEFAULT: '#ea580c',
      dark: '#c2410c',
    },
    blue: {
      light: '#60a5fa',
      DEFAULT: '#3b82f6',
      dark: '#1d4ed8',
    },
  },

  // Neutral colors
  neutral: {
    50: '#fafafa',
    100: '#f5f5f5',
    200: '#e5e5e5',
    300: '#d4d4d4',
    400: '#a3a3a3',
    500: '#737373',
    600: '#525252',
    700: '#404040',
    800: '#262626',
    900: '#171717',
    950: '#0a0a0a',
  },

  // Dark theme specific colors
  dark: {
    bg: {
      primary: '#0a0a0a',
      secondary: '#1a1a1a',
      tertiary: '#2a2a2a',
    },
    surface: {
      primary: '#1a1a1a',
      secondary: '#2a2a2a',
      tertiary: '#3a3a3a',
    },
    border: {
      primary: '#333333',
      secondary: '#404040',
      tertiary: '#525252',
    },
    text: {
      primary: '#ffffff',
      secondary: '#e5e5e5',
      tertiary: '#a3a3a3',
    },
  },

  // Gradient definitions
  gradients: {
    primary: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    purple: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
    pink: 'linear-gradient(135deg, #ec4899 0%, #db2777 100%)',
    orange: 'linear-gradient(135deg, #fb923c 0%, #ea580c 100%)',
    rainbow: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
    sunset: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    ocean: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  },

  // Status colors
  status: {
    success: {
      light: '#34d399',
      DEFAULT: '#10b981',
      dark: '#047857',
    },
    warning: {
      light: '#fbbf24',
      DEFAULT: '#f59e0b',
      dark: '#d97706',
    },
    error: {
      light: '#f87171',
      DEFAULT: '#ef4444',
      dark: '#dc2626',
    },
    info: {
      light: '#60a5fa',
      DEFAULT: '#3b82f6',
      dark: '#1d4ed8',
    },
  },
} as const

export type ColorPalette = typeof colors