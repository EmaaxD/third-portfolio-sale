/**
 * Text Constants
 * Centralized text content for easy maintenance and internationalization
 */

export const SITE_CONFIG = {
  name: 'Portfolio',
  title: 'Creative Web Designer & Developer',
  description: 'I create beautiful experiences through modern web design and development. Specializing in React, Next.js, and stunning user interfaces.',
  author: 'Your Name',
  url: 'https://yourportfolio.com',
  keywords: ['web design', 'web development', 'react', 'nextjs', 'typescript', 'tailwind css'],
} as const

export const NAVIGATION = {
  items: [
    { href: '#about', label: 'About' },
    { href: '#projects', label: 'Projects' },
    { href: '#awards', label: 'Awards' },
    { href: '#contact', label: 'Contact' },
  ],
} as const

export const HERO_CONTENT = {
  title: {
    primary: 'I create',
    highlight: 'beautiful',
    secondary: 'experiences',
  },
  subtitle: 'I am a web designer and developer who focuses on creating easy-to-use, modern, and stunning digital solutions.',
  cta: {
    primary: 'Explore My Work',
    secondary: 'Get In Touch',
  },
} as const

export const SERVICES_CONTENT = {
  title: 'What I Do',
  subtitle: 'I provide comprehensive digital solutions from concept to implementation',
  development: {
    title: 'Development',
    description: 'I create modern and responsive web applications using the latest technologies like React, Next.js, and TypeScript.',
    features: [
      'Frontend Development',
      'Backend Integration', 
      'Performance Optimization',
      'Mobile Responsive'
    ],
  },
  design: {
    title: 'Art direction',
    description: 'I design beautiful and intuitive user interfaces that provide exceptional user experiences and brand consistency.',
    features: [
      'UI/UX Design',
      'Brand Identity',
      'Visual Strategy', 
      'Design Systems'
    ],
  },
} as const

export const PROJECTS_CONTENT = {
  korba: {
    title: 'Korba',
    subtitle: 'E-commerce Platform',
    description: 'A modern e-commerce platform built with Next.js and Stripe integration. Features include real-time inventory management, advanced search functionality, and seamless checkout experience.',
    year: '2024',
    client: 'Korba Inc.',
    technologies: ['Next.js', 'TypeScript', 'Stripe', 'Prisma'],
  },
  trailhive: {
    title: 'TrailHive',
    subtitle: 'Adventure Discovery App',
    description: 'A comprehensive platform for outdoor enthusiasts to discover, plan, and share hiking trails. Features interactive maps, weather integration, and community reviews.',
    year: '2024',
    client: 'TrailHive Co.',
    technologies: ['React Native', 'Node.js', 'MongoDB', 'Mapbox'],
  },
} as const

export const AWARDS_CONTENT = {
  title: 'Awards & Recognition',
  subtitle: 'Acknowledgments for exceptional work and innovation',
  awards: [
    {
      title: '2024 Designer of the year nomination',
      organization: 'Awwwards',
      category: 'Web Design',
    },
    {
      title: 'Site of the day - Korba',
      organization: 'Awwwards',
      category: 'Web Design',
    },
    {
      title: 'Best new designer nomination',
      organization: 'CSS Design Awards',
      category: 'UI/UX Design',
    },
    {
      title: '2024 Designer of the year nomination',
      organization: 'FWA',
      category: 'Digital Design',
    },
  ],
} as const

export const CONTACT_CONTENT = {
  title: 'Interested in working together?',
  subtitle: "Let's create something amazing together. I'm always excited to work on new projects and bring creative ideas to life.",
  cta: {
    primary: "Let's work together",
    secondary: 'Download CV',
  },
  form: {
    placeholders: {
      name: 'Your Name',
      email: 'your.email@example.com',
      subject: 'Project Inquiry',
      message: 'Tell me about your project...',
    },
    labels: {
      name: 'Full Name',
      email: 'Email Address',
      subject: 'Subject',
      message: 'Message',
    },
    buttons: {
      submit: 'Send Message',
      submitting: 'Sending...',
    },
  },
  social: {
    email: 'hello@yourportfolio.com',
    phone: '+1 (555) 123-4567',
    linkedin: 'https://linkedin.com/in/yourprofile',
    github: 'https://github.com/yourusername',
    dribbble: 'https://dribbble.com/yourusername',
    twitter: 'https://twitter.com/yourusername',
  },
} as const

export const FOOTER_CONTENT = {
  copyright: `© ${new Date().getFullYear()} ${SITE_CONFIG.author}. All rights reserved.`,
  links: [
    { href: '/privacy', label: 'Privacy Policy' },
    { href: '/terms', label: 'Terms of Service' },
  ],
} as const

export const ANIMATIONS = {
  duration: {
    fast: 0.3,
    normal: 0.5,
    slow: 0.8,
  },
  easing: {
    smooth: [0.25, 0.46, 0.45, 0.94],
    bounce: [0.68, -0.55, 0.265, 1.55],
  },
  delays: {
    stagger: 0.1,
    section: 0.2,
  },
} as const

export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const