import type { LucideIcon } from 'lucide-react'
import { HeartPulse } from 'lucide-react'

export interface Project {
  name: string
  domain: string
  problem: string
  technologies: string[]
  repositoryUrl: string
  icon: LucideIcon
  solutions: string[]
  reliability: string[]
}

export const projects: Project[] = [
  {
    name: 'TruCare',
    domain: 'Healthcare insurance claims platform',
    problem:
      'Support healthcare claims workflows spanning member and provider validation, documents, care, notifications, settlements, and payments.',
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
    solutions: [
      'Implemented service-to-service communication with Spring Cloud OpenFeign to validate member and provider information across services.',
      'Built a fraud-detection engine that cross-validates billed services against documents and flags duplicate charges and mismatches.',
      'Designed claim lifecycle workflows with state-based validation to prevent invalid status transitions.',
      'Integrated service discovery through Eureka and centralized routing through Spring Cloud API Gateway.',
    ],
    reliability: [
      'Implemented idempotent APIs using request fingerprints and database constraints to prevent duplicate claim and payment processing.',
      'Implemented settlement and payment workflows with persistent transaction records, audit history, and concurrency controls.',
      'Added retry, circuit-breaker, and durable callback-delivery mechanisms to handle downstream service failures.',
    ],
  },
]
