export interface Profile {
  firstName: string
  fullName: string
  location: string
  title: string
  focus: string
  expertiseLine: string
  summary: string
  experience: string
  phone: string
  email: string
  githubUrl: string
  linkedinUrl?: string
  resumeUrl: string
  education: {
    degree: string
    institution: string
    dates: string
  }
}

export const profile: Profile = {
  firstName: 'Ramana',
  fullName: 'Ramana Reddy MV',
  location: 'Bengaluru, India',
  title: 'Senior Java Backend Engineer',
  focus: 'Java, Spring Boot, REST APIs, distributed systems, and cloud-native deployments',
  expertiseLine: 'Java · Spring Boot · Microservices',
  summary:
    'Strong expertise in Java, Spring Boot, REST APIs, distributed systems, and system design (HLD/LLD), with hands-on experience in service-to-service communication, idempotency, fault tolerance, caching, and cloud-native deployments.',
  experience: '7+ years of experience',
  phone: '+91 7799150283',
  email: 'ram.mvrr@gmail.com',
  githubUrl: 'https://github.com/ramana-reddy-mv',
  resumeUrl: '/resume.pdf',
  education: {
    degree: 'Bachelor of Technology — Computer Science Engineering',
    institution: 'Gates Institute of Technology, JNTU-Anantapur University',
    dates: '2013–2017',
  },
}
