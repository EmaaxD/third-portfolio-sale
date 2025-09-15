/**
 * Services Data
 * Configuration for services/skills offered
 */

import type { Service } from '../types'

export const services: Service[] = [
  {
    id: 'development',
    title: 'Development',
    description: 'I create modern and responsive web applications using the latest technologies like React, Next.js, and TypeScript.',
    icon: 'HiCode',
    gradient: 'from-purple-500 via-pink-500 to-purple-600',
    bgGradient: 'from-purple-500/10 to-pink-500/10',
    features: [
      {
        id: 'frontend',
        title: 'Frontend Development',
        description: 'Modern React applications with TypeScript',
      },
      {
        id: 'backend',
        title: 'Backend Integration',
        description: 'API integration and server-side solutions',
      },
      {
        id: 'performance',
        title: 'Performance Optimization',
        description: 'Fast loading and optimized user experiences',
      },
      {
        id: 'responsive',
        title: 'Mobile Responsive',
        description: 'Perfect experience across all devices',
      },
    ],
    href: '#projects',
  },
  {
    id: 'art-direction',
    title: 'Art direction',
    description: 'I design beautiful and intuitive user interfaces that provide exceptional user experiences and brand consistency.',
    icon: 'HiColorSwatch',
    gradient: 'from-pink-500 via-rose-500 to-orange-500',
    bgGradient: 'from-pink-500/10 to-orange-500/10',
    features: [
      {
        id: 'ui-ux',
        title: 'UI/UX Design',
        description: 'User-centered design and interface creation',
      },
      {
        id: 'brand',
        title: 'Brand Identity',
        description: 'Cohesive visual identity and branding',
      },
      {
        id: 'strategy',
        title: 'Visual Strategy',
        description: 'Strategic approach to visual communication',
      },
      {
        id: 'systems',
        title: 'Design Systems',
        description: 'Scalable and consistent design frameworks',
      },
    ],
    href: '#projects',
  },
]

export const getServiceById = (id: string): Service | undefined => {
  return services.find(service => service.id === id)
}

export const getServicesByCategory = (featured: boolean = false): Service[] => {
  return featured ? services.slice(0, 2) : services
}