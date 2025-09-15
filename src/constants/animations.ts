/**
 * Animation Constants
 * Reusable animation configurations for consistent motion design
 */

export const TRANSITIONS = {
  // Common transitions
  smooth: { duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] },
  bounce: { duration: 0.5, ease: [0.68, -0.55, 0.265, 1.55] },
  spring: { type: 'spring', damping: 25, stiffness: 300 },
  
  // Page transitions
  page: { duration: 0.6, ease: 'easeInOut' },
  section: { duration: 0.8, ease: 'easeOut' },
  
  // Hover transitions
  hover: { duration: 0.2, ease: 'easeOut' },
  tap: { duration: 0.1, ease: 'easeInOut' },
} as const

export const VARIANTS = {
  // Fade animations
  fadeIn: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
  },
  fadeInUp: {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -30 },
  },
  fadeInDown: {
    initial: { opacity: 0, y: -30 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 30 },
  },
  fadeInLeft: {
    initial: { opacity: 0, x: -30 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: 30 },
  },
  fadeInRight: {
    initial: { opacity: 0, x: 30 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -30 },
  },

  // Scale animations
  scaleIn: {
    initial: { opacity: 0, scale: 0.8 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.8 },
  },
  scaleInUp: {
    initial: { opacity: 0, scale: 0.8, y: 30 },
    animate: { opacity: 1, scale: 1, y: 0 },
    exit: { opacity: 0, scale: 0.8, y: -30 },
  },

  // Slide animations
  slideInUp: {
    initial: { y: '100%' },
    animate: { y: 0 },
    exit: { y: '100%' },
  },
  slideInDown: {
    initial: { y: '-100%' },
    animate: { y: 0 },
    exit: { y: '-100%' },
  },
  slideInLeft: {
    initial: { x: '-100%' },
    animate: { x: 0 },
    exit: { x: '-100%' },
  },
  slideInRight: {
    initial: { x: '100%' },
    animate: { x: 0 },
    exit: { x: '100%' },
  },

  // Container animations
  staggerContainer: {
    animate: {
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  },
  staggerItem: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
  },

  // Hover effects
  hoverLift: {
    whileHover: { y: -5, scale: 1.02 },
    whileTap: { scale: 0.98 },
  },
  hoverScale: {
    whileHover: { scale: 1.05 },
    whileTap: { scale: 0.95 },
  },
  hoverGlow: {
    whileHover: { 
      boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
      transition: { duration: 0.2 }
    },
  },

  // Loading animations
  spin: {
    animate: { rotate: 360 },
    transition: { duration: 1, repeat: Infinity, ease: 'linear' },
  },
  pulse: {
    animate: { scale: [1, 1.05, 1] },
    transition: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
  },
  float: {
    animate: { y: [-10, 10, -10] },
    transition: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
  },

  // Navigation animations
  navItem: {
    initial: { opacity: 0, y: -10 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -10 },
    whileHover: { y: -2 },
  },
  
  // Button animations
  button: {
    whileHover: { scale: 1.05 },
    whileTap: { scale: 0.95 },
    transition: { duration: 0.2 },
  },
  
  // Card animations
  card: {
    initial: { opacity: 0, y: 50 },
    animate: { opacity: 1, y: 0 },
    whileHover: { y: -10 },
    transition: { duration: 0.3 },
  },
} as const

export const DELAYS = {
  // Stagger delays
  stagger: {
    fast: 0.05,
    normal: 0.1,
    slow: 0.2,
  },
  
  // Section delays
  hero: 0.2,
  services: 0.3,
  projects: 0.4,
  awards: 0.5,
  contact: 0.6,
} as const