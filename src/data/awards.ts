/**
 * Awards Data
 * Professional recognition and achievements
 */

import type { Award } from '../types'

export const awards: Award[] = [
  {
    id: 'awwwards-designer-2024',
    title: '2024 Designer of the year nomination',
    organization: 'Awwwards',
    year: 2024,
    category: 'Web Design',
    description: 'Nominated for exceptional web design innovation and creative excellence throughout 2024.',
    url: 'https://awwwards.com',
  },
  {
    id: 'awwwards-sotd-korba',
    title: 'Site of the day - Korba',
    organization: 'Awwwards',
    year: 2024,
    category: 'Web Design',
    description: 'Korba e-commerce platform recognized for outstanding design and user experience.',
    url: 'https://awwwards.com',
  },
  {
    id: 'cssda-best-new-designer',
    title: 'Best new designer nomination',
    organization: 'CSS Design Awards',
    year: 2024,
    category: 'UI/UX Design',
    description: 'Recognition for emerging talent in digital design and user interface creation.',
    url: 'https://cssdesignawards.com',
  },
  {
    id: 'fwa-designer-2024',
    title: '2024 Designer of the year nomination',
    organization: 'FWA',
    year: 2024,
    category: 'Digital Design',
    description: 'Acknowledged for creative excellence and innovation in digital design solutions.',
    url: 'https://thefwa.com',
  },
  {
    id: 'dribbble-top-shot',
    title: 'Top Shot of the Week',
    organization: 'Dribbble',
    year: 2024,
    category: 'UI Design',
    description: 'Featured design work recognized by the Dribbble community for creativity and execution.',
    url: 'https://dribbble.com',
  },
  {
    id: 'behance-featured',
    title: 'Featured Project',
    organization: 'Behance',
    year: 2024,
    category: 'Web Design',
    description: 'Project featured on Behance homepage for exceptional design quality and innovation.',
    url: 'https://behance.net',
  },
]

export const getAwardsByYear = (year: number): Award[] => {
  return awards.filter(award => award.year === year)
}

export const getAwardsByCategory = (category: string): Award[] => {
  return awards.filter(award => award.category === category)
}

export const getRecentAwards = (limit: number = 4): Award[] => {
  return awards
    .sort((a, b) => b.year - a.year)
    .slice(0, limit)
}

export const getAwardById = (id: string): Award | undefined => {
  return awards.find(award => award.id === id)
}