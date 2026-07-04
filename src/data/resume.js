// Single source of truth for all portfolio content.
// Phone number is intentionally omitted from this public site.

export const profile = {
  name: 'Bodda Sai Prakash',
  title: 'Software Engineer — Backend',
  location: 'Bengaluru, India',
  email: 'saiprakashbodda@gmail.com',
  linkedin: 'https://www.linkedin.com/in/bodda-sai-prakash',
  linkedinLabel: 'linkedin.com/in/bodda-sai-prakash',
  github: 'https://github.com/saiprakashbodda',
  githubLabel: 'github.com/saiprakashbodda',
  tagline:
    'I build scalable backend services, RESTful APIs, and production fraud-detection systems — with a strong focus on performance, reliability, and AI-assisted engineering.',
  summary:
    'Backend engineer with 2+ years building scalable services and RESTful APIs in Java, Spring Boot, and Python. Delivered production fraud-detection and risk systems at Visa across cloud migration, event-driven architecture, and observability. Strong focus on performance, reliability, and AI-assisted engineering workflows.',
}

export const stats = [
  { value: '2+', label: 'Years building backend systems' },
  { value: '200+', label: 'Release tickets automated per cycle' },
  { value: '8.34', label: 'CGPA at NIT Calicut' },
]

export const experience = [
  {
    role: 'Software Engineer',
    company: 'Visa Inc.',
    period: 'Jun 2024 – Present',
    bullets: [
      "Migrated Falcon EWS applications from legacy VMs to Visa's CloudView platform, containerizing services with Docker and automating deployment pipelines to improve reliability and scalability.",
      'Designed and built RESTful APIs, business rules, and backend integrations across the Falcon EWS and VIVA IWS platforms, enabling new fraud-detection and transaction-processing capabilities.',
      'Developed Python-based Risk Reporting services integrating Falcon, RSM, and PRS data sources, adding caching to optimize report generation.',
      'Performed stress testing, performance benchmarking, and JVM tuning to improve throughput and production stability.',
      'Built CI/CD pipelines and integrated Prometheus and Grafana monitoring for improved observability.',
    ],
  },
  {
    role: 'Software Development Engineer, Intern',
    company: 'Visa Inc.',
    period: 'Jan 2024 – Jun 2024',
    bullets: [
      'Built a configurable Generic Rule Engine that evaluates business rules at runtime, enabling reusable rule-based decisioning across applications.',
      'Contributed to migrating a monolith to microservices using Kafka for event-driven communication, with Prometheus/Grafana observability.',
    ],
  },
  {
    role: 'Software Development Engineer, Intern',
    company: 'Visa Inc.',
    period: 'May 2023 – Jul 2023',
    bullets: [
      'Built a Release Assistant web application in Python/Flask to streamline release validation and deployment.',
      'Integrated Jira APIs to validate and track 200+ tickets per release, automating pre-release checks and reducing manual effort for release managers.',
    ],
  },
]

export const aiTools = [
  'Use AI coding assistants (GitHub Copilot, Claude Code) for faster feature development, refactoring, and unit-test generation across backend services.',
  'Apply LLM-based tooling for code review, debugging, and documentation to improve delivery speed and code quality.',
  'Integrated internal AI/MCP tooling into engineering workflows to automate routine tasks and accelerate development.',
]

export const skills = [
  { category: 'Languages', items: ['Java', 'Python', 'C/C++', 'SQL'] },
  {
    category: 'Backend & Frameworks',
    items: ['Spring', 'Spring Boot', 'FastAPI', 'Flask', 'RESTful APIs', 'Microservices', 'Kafka'],
  },
  { category: 'Cloud & DevOps', items: ['Docker', 'CI/CD Pipelines', 'CloudView', 'Prometheus', 'Grafana'] },
  { category: 'Databases', items: ['Oracle', 'MS SQL Server'] },
  { category: 'Frontend', items: ['React.js', 'HTML', 'CSS'] },
  {
    category: 'Practices',
    items: ['Data Structures & Algorithms', 'Performance Tuning', 'Agile', 'Scrum', 'Production Support'],
  },
]

export const education = [
  {
    school: 'National Institute of Technology, Calicut',
    degree: 'B.Tech — Electrical, Electronics & Communications Engineering',
    detail: 'CGPA 8.34 / 10',
  },
]

export const interests = ['Volleyball — NIT Calicut team (Inter-NIT tournament)', 'Badminton']
