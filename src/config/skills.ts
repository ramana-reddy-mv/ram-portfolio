import type { LucideIcon } from 'lucide-react'
import { Cloud, Code2, Database, LockKeyhole, Server, Wrench } from 'lucide-react'

export interface SkillGroup {
  title: string
  icon: LucideIcon
  items: string[]
}

export const skills: SkillGroup[] = [
  {
    title: 'Languages',
    icon: Code2,
    items: ['Java', 'Python', 'SQL', 'JavaScript (ES6+)'],
  },
  {
    title: 'Java & frameworks',
    icon: Server,
    items: [
      'Java 8 / 11 / 17',
      'Collections & Streams',
      'Multithreading & concurrency',
      'Exception handling',
      'Generics',
      'Lambda expressions',
      'Spring Boot',
      'Spring MVC',
      'Spring Cloud',
      'Spring Security',
      'Spring Data',
      'Hibernate & JPA',
    ],
  },
  {
    title: 'Architecture & APIs',
    icon: Code2,
    items: [
      'Microservices',
      'Event-driven architecture',
      'REST APIs',
      'API Gateway',
      'Circuit breaker',
      'Distributed systems',
      'HLD / LLD',
      'Scalability',
    ],
  },
  {
    title: 'Data & caching',
    icon: Database,
    items: [
      'MySQL',
      'PostgreSQL',
      'Oracle',
      'SQL Server',
      'Redis',
      'Database optimization',
      'Caching',
    ],
  },
  {
    title: 'Cloud & DevOps',
    icon: Cloud,
    items: [
      'AWS (EKS, ECR, EFS, EC2)',
      'Docker',
      'Kubernetes',
      'Helm',
      'Jenkins',
      'CI/CD',
      'Maven',
      'Gradle',
    ],
  },
  {
    title: 'Security',
    icon: LockKeyhole,
    items: ['JWT', 'OAuth2', 'Spring Security', 'RBAC'],
  },
  {
    title: 'Frontend',
    icon: Code2,
    items: ['React.js (basics)', 'HTML5', 'CSS3'],
  },
  {
    title: 'Tools & testing',
    icon: Wrench,
    items: [
      'Git',
      'Postman',
      'Swagger / OpenAPI',
      'JIRA',
      'IntelliJ IDEA',
      'JSON / XML',
      'Log4j / SLF4J',
      'JUnit',
      'Mockito',
    ],
  },
]
