import type { LucideIcon } from 'lucide-react'
import { HeartPulse } from 'lucide-react'

export interface Project {
  name: string
  domain: string
  description: string
  technologies: string[]
  repositoryUrl: string
  icon: LucideIcon
  highlights: string[]
}

export const projects: Project[] = [
  {
    name: 'TruCare',
    domain: 'Healthcare insurance claims platform',
    description:
      'A microservices-based healthcare claims platform spanning authentication, claims, members, providers, documents, care, notifications, settlements, and payments.',
    technologies: [
      'Java',
      'Spring Boot',
      'Spring Cloud',
      'OpenFeign',
      'Eureka',
      'API Gateway',
      'JWT',
      'PostgreSQL',
      'AWS S3',
      'Docker',
      'Kubernetes',
    ],
    repositoryUrl: 'https://github.com/ramana-reddy-mv/trucare',
    icon: HeartPulse,
    highlights: [
      'Implemented service-to-service communication with Spring Cloud OpenFeign to validate member and provider information across services.',
      'Built a fraud-detection engine that cross-validates billed services against documents and flags duplicate charges and mismatches.',
      'Implemented idempotent APIs using request fingerprints and database constraints to prevent duplicate claim and payment processing.',
      'Designed claim lifecycle workflows with state-based validation to prevent invalid status transitions.',
      'Implemented settlement and payment workflows with persistent transaction records, audit history, and concurrency controls.',
      'Added retry, circuit-breaker, and durable callback-delivery mechanisms to handle downstream service failures.',
      'Integrated service discovery through Eureka and centralized routing through Spring Cloud API Gateway.',
    ],
  },
]
