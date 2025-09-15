/**
 * Global Type Definitions
 * Centralized TypeScript types for the entire application
 */

import { ReactNode } from 'react'

// Common utility types
export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>
export type RequiredBy<T, K extends keyof T> = T & Required<Pick<T, K>>

// Theme types
export type Theme = 'light' | 'dark'

export interface ThemeConfig {
  theme: Theme
  toggleTheme: () => void
  setTheme: (theme: Theme) => void
}

// Navigation types
export interface NavigationItem {
  href: string
  label: string
  isExternal?: boolean
}

// Service types
export interface ServiceFeature {
  id: string
  title: string
  description?: string
}

export interface Service {
  id: string
  title: string
  description: string
  icon: string
  gradient: string
  bgGradient: string
  features: ServiceFeature[]
  href?: string
}

// Project types
export interface ProjectTechnology {
  name: string
  category: 'frontend' | 'backend' | 'design' | 'other'
}

export interface ProjectImage {
  src: string
  alt: string
  width?: number
  height?: number
}

export interface Project {
  id: string
  title: string
  subtitle?: string
  description: string
  longDescription?: string
  image: ProjectImage
  technologies: ProjectTechnology[]
  gradient: string
  bgGradient: string
  liveUrl?: string
  githubUrl?: string
  category: 'web' | 'mobile' | 'design' | 'other'
  featured: boolean
  year: number
  client?: string
}

// Award types
export interface Award {
  id: string
  title: string
  organization: string
  year: number
  category: string
  description?: string
  icon?: ReactNode
  url?: string
}

// Contact types
export interface ContactMethod {
  type: 'email' | 'phone' | 'social'
  label: string
  value: string
  href: string
  icon: ReactNode
}

// Form types
export interface ContactFormData {
  name: string
  email: string
  subject: string
  message: string
}

export interface FormErrors {
  [key: string]: string | undefined
}

// Animation types
export interface AnimationConfig {
  initial?: object
  animate?: object
  exit?: object
  transition?: object
  whileHover?: object
  whileTap?: object
  whileInView?: object
}

// Layout types
export interface LayoutProps {
  children: ReactNode
  className?: string
}

export interface SectionProps {
  id?: string
  className?: string
  children: ReactNode
}

// Component props types
export interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  loading?: boolean
  children: ReactNode
  onClick?: () => void
  href?: string
  className?: string
}

export interface CardProps {
  title?: string
  description?: string
  image?: ProjectImage
  gradient?: string
  className?: string
  children?: ReactNode
  onClick?: () => void
  href?: string
}

// API types
export interface APIResponse<T = any> {
  data: T
  success: boolean
  message?: string
  error?: string
}

// SEO types
export interface SEOConfig {
  title: string
  description: string
  keywords?: string[]
  image?: string
  url?: string
  type?: 'website' | 'article'
  author?: string
}

// Error types
export interface AppError {
  message: string
  code?: string | number
  details?: any
}

// Loading states
export interface LoadingState {
  isLoading: boolean
  error?: AppError | null
}

// Generic component types
export interface WithClassName {
  className?: string
}

export interface WithChildren {
  children: ReactNode
}

export interface WithID {
  id: string
}

// Event handler types
export type ClickHandler = () => void
export type ChangeHandler<T = string> = (value: T) => void
export type SubmitHandler<T = any> = (data: T) => void | Promise<void>