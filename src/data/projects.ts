/**
 * Projects Data
 * Portfolio projects and case studies
 */

import type { Project } from '../types'

export const projects: Project[] = [
  {
    id: 'korba',
    title: 'Korba',
    subtitle: 'E-commerce Platform',
    description: 'A modern e-commerce platform built with Next.js and Stripe integration. Features include real-time inventory management, advanced search functionality, and seamless checkout experience.',
    longDescription: 'Korba represents the next generation of e-commerce platforms, combining cutting-edge technology with intuitive design. Built from the ground up with performance and user experience in mind, it features real-time inventory management, advanced search and filtering capabilities, and a streamlined checkout process that maximizes conversion rates.',
    image: {
      src: '/images/korba-preview.jpg',
      alt: 'Korba E-commerce Platform Preview',
      width: 800,
      height: 600,
    },
    technologies: [
      { name: 'Next.js', category: 'frontend' },
      { name: 'TypeScript', category: 'frontend' },
      { name: 'Stripe', category: 'backend' },
      { name: 'Prisma', category: 'backend' },
      { name: 'Tailwind CSS', category: 'design' },
      { name: 'Framer Motion', category: 'frontend' },
    ],
    gradient: 'from-purple-600 to-blue-600',
    bgGradient: 'from-purple-600/10 to-blue-600/10',
    liveUrl: 'https://korba.example.com',
    githubUrl: 'https://github.com/username/korba',
    category: 'web',
    featured: true,
    year: 2024,
    client: 'Korba Inc.',
  },
  {
    id: 'trailhive',
    title: 'TrailHive',
    subtitle: 'Adventure Discovery App',
    description: 'A comprehensive platform for outdoor enthusiasts to discover, plan, and share hiking trails. Features interactive maps, weather integration, and community reviews.',
    longDescription: 'TrailHive connects outdoor enthusiasts with nature through technology. The platform combines detailed trail information, real-time weather data, and community-driven content to create the ultimate hiking companion. Users can discover new trails, plan their adventures, and share experiences with a growing community of nature lovers.',
    image: {
      src: '/images/trailhive-preview.jpg',
      alt: 'TrailHive Adventure Discovery App Preview',
      width: 800,
      height: 600,
    },
    technologies: [
      { name: 'React Native', category: 'frontend' },
      { name: 'Node.js', category: 'backend' },
      { name: 'MongoDB', category: 'backend' },
      { name: 'Mapbox', category: 'other' },
      { name: 'Weather API', category: 'backend' },
      { name: 'Socket.io', category: 'backend' },
    ],
    gradient: 'from-green-600 to-teal-600',
    bgGradient: 'from-green-600/10 to-teal-600/10',
    liveUrl: 'https://trailhive.example.com',
    githubUrl: 'https://github.com/username/trailhive',
    category: 'mobile',
    featured: true,
    year: 2024,
    client: 'TrailHive Co.',
  },
  {
    id: 'portfolio-v2',
    title: 'Portfolio V2',
    subtitle: 'Personal Website Redesign',
    description: 'A complete redesign of my personal portfolio featuring modern animations, dark mode, and optimized performance.',
    longDescription: 'This portfolio represents a complete evolution in my design and development approach. Built with the latest technologies and best practices, it showcases my work through immersive animations, thoughtful typography, and a carefully crafted user experience that adapts beautifully to any device or lighting condition.',
    image: {
      src: '/images/portfolio-preview.jpg',
      alt: 'Portfolio V2 Website Preview',
      width: 800,
      height: 600,
    },
    technologies: [
      { name: 'Next.js', category: 'frontend' },
      { name: 'TypeScript', category: 'frontend' },
      { name: 'Tailwind CSS', category: 'design' },
      { name: 'Framer Motion', category: 'frontend' },
      { name: 'Vercel', category: 'other' },
    ],
    gradient: 'from-indigo-600 to-purple-600',
    bgGradient: 'from-indigo-600/10 to-purple-600/10',
    liveUrl: 'https://yourportfolio.com',
    githubUrl: 'https://github.com/username/portfolio-v2',
    category: 'web',
    featured: false,
    year: 2024,
    client: 'Personal Project',
  },
]

export const getFeaturedProjects = (): Project[] => {
  return projects.filter(project => project.featured)
}

export const getProjectById = (id: string): Project | undefined => {
  return projects.find(project => project.id === id)
}

export const getProjectsByCategory = (category: Project['category']): Project[] => {
  return projects.filter(project => project.category === category)
}

export const getProjectsByYear = (year: number): Project[] => {
  return projects.filter(project => project.year === year)
}