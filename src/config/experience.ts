export interface ExperienceEntry {
  period: string
  role: string
  company: string
  context: string
  domain: string
  highlights: string[]
}

export const experience: ExperienceEntry[] = [
  {
    period: 'May 2025 — Present',
    role: 'Senior Software Engineer',
    company: 'Tata Consultancy Services',
    context: 'Client: Allianz',
    domain: 'Insurance',
    highlights: [
      'Reduced incomplete accident claims by introducing dynamic eNOL flows for third-party vehicle capture.',
      'Cut manual data entry during claim submission by integrating the VRM API to fetch vehicle details.',
      'Improved claim data accuracy with backend-driven conditional journeys and strict field-level validations.',
      'Designed secure REST APIs with Spring Boot, JWT authentication, and role-based access control (RBAC).',
    ],
  },
  {
    period: 'Mar 2023 — Apr 2025',
    role: 'Senior Software Engineer',
    company: 'Infinite Computer Solutions',
    context: 'Product: Zyter TruCare',
    domain: 'Healthcare',
    highlights: [
      'Containerized backend services and deployed applications on AWS EKS using Docker, ECR, and Helm.',
      'Built Jenkins CI/CD pipelines to automate deployments and improve release consistency.',
      'Improved service throughput through Kubernetes deployment optimization and database query tuning.',
      'Worked on backend microservices and REST API integrations supporting healthcare workflows.',
    ],
  },
  {
    period: 'Mar 2021 — Mar 2023',
    role: 'Software Engineer',
    company: 'LTIMindtree',
    context: 'Client: Citigroup',
    domain: 'Banking',
    highlights: [
      'Built high-volume transaction microservices with strong data consistency guarantees.',
      'Developed REST APIs for transaction validation and workflow management.',
      'Optimized SQL queries and implemented Redis caching to improve API performance.',
      'Implemented idempotency to prevent duplicate transaction processing in distributed systems.',
    ],
  },
  {
    period: 'Mar 2019 — Mar 2021',
    role: 'Systems Engineer',
    company: 'TeamLease',
    context: 'Deputed to Schneider Electric',
    domain: 'Distributed IoT systems',
    highlights: [
      'Developed automated test frameworks for distributed IoT systems, reducing manual testing effort.',
      'Improved release reliability through systematic test automation and continuous integration.',
    ],
  },
]
