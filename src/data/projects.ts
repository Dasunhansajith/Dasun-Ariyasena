import exvoPreview from '../assets/exvo-preview.jpg'
import xchangePreview from '../assets/xchange-preview.jpg'

export interface ProjectItem {
  id: string
  index: string
  folderName: string
  title: string
  subtitle: string
  badge: string
  meta: string
  featured?: boolean
  description: string
  features: readonly string[]
  technologies: readonly string[]
  contributions?: string
  liveUrl?: string
  liveLabel?: string
  previewImage?: string
  previewCaption?: string
}

export const PROJECTS: readonly ProjectItem[] = [
  {
    id: 'exvo',
    index: '01',
    folderName: '01_EXVO_Platform',
    title: 'EXVO – Event Discovery & Ticketing Platform',
    subtitle: 'Service-Oriented Microservices Platform',
    badge: 'Featured Project',
    meta: 'Team Project – 4 Members',
    featured: true,
    description:
      'A service-oriented event discovery and ticketing platform that enables users to explore events, book tickets, and receive QR-based entry passes.',
    features: [
      'Event discovery and management.',
      'Seat selection and general admission booking.',
      'QR-based ticket generation and validation.',
      'Organizer dashboard and event publishing.',
      'Protection against duplicate bookings and ticket scans.',
      'Microservices-based architecture.',
    ],
    technologies: [
      'React 19',
      'Vite',
      'Tailwind CSS',
      '.NET 8',
      'ASP.NET Core',
      'YARP',
      'Kafka',
      'MySQL',
      'Docker',
      'Azure',
      'GitHub Actions',
    ],
    contributions:
      'Event discovery, event creation and management, project coordination, QA, and CI/CD deployment.',
    liveUrl: 'https://www.exvo.tech/',
    liveLabel: 'exvo.tech',
    previewImage: exvoPreview,
    previewCaption: 'EXVO Live Platform UI — Upcoming Events, Categories & Organizer Hub',
  },
  {
    id: 'multi-vendor',
    index: '02',
    folderName: '02_XCHANGE_Digexa',
    title: 'XCHANGE – Multi-Vendor Marketplace Platform',
    subtitle: 'Unified Multi-Seller E-Commerce System',
    badge: 'Developed at Digexa (Pvt) Ltd',
    meta: 'Industry Experience',
    description:
      'A multi-vendor e-commerce platform developed to support multiple sellers and provide a unified online shopping experience.',
    features: [
      'Vendor registration and management.',
      'Product listing and categorization.',
      'Secure authentication and authorization.',
      'Shopping cart and order management.',
      'RESTful API integration.',
      'Scalable backend architecture.',
    ],
    technologies: ['React', 'Tailwind CSS', 'Java', 'Spring Boot', 'MongoDB'],
    previewImage: xchangePreview,
    previewCaption: 'XCHANGE Marketplace UI — Hero, Category Discovery, Promotions & Contact',
  },
  {
    id: 'genzsport',
    index: '03',
    folderName: '03_GenZsport_Store',
    title: 'GenZsport – E-Commerce Platform',
    subtitle: 'Full-Stack E-Commerce Application',
    badge: 'Full-Stack Development Project',
    meta: 'JWT · RBAC · Admin CRUD',
    description:
      'A full-stack e-commerce application designed to provide a seamless online shopping experience with secure user authentication and product management.',
    features: [
      'Product catalog with search and filters.',
      'Product categories and management.',
      'Admin dashboard with CRUD operations.',
      'Secure JWT authentication.',
      'Role-based access control.',
      'Shopping cart and checkout workflow.',
    ],
    technologies: ['React', 'Tailwind CSS', 'Spring Boot', 'MySQL', 'JWT'],
  },
] as const
