import { AkashProfile, ExperienceItem, Project, SkillCategory } from '../types';

export const akashProfile: AkashProfile = {
  name: 'Akash',
  role: 'Software Developer',
  age: 20,
  yearsOfExperience: 3,
  email: 'akash.c585868@gmail.com',
  location: 'Available Worldwide (Remote / Hybrid)',
  status: 'Open to Full-Stack & Software Engineering Opportunities',
  bioHeadline: '20-year-old software developer with 3 years of hands-on experience building performant web applications, resilient backend architectures, and modern digital tools.',
  fullBio: [
    'I started programming at age 17 driven by a deep fascination with how code turns logical ideas into real-world systems used by thousands of people. Over the past 3 years, I have engineered full-stack web applications, scalable REST & GraphQL APIs, distributed database workflows, and polished responsive interfaces.',
    'I pride myself on writing clean, maintainable TypeScript and JavaScript code, obsessing over snappy UI performance, strict type safety, and architecting systems with high reliability.',
    'When I am not shipping software, I explore new open-source technologies, optimize database queries, benchmark server runtimes, and contribute to developer tooling.'
  ],
  github: 'https://github.com',
  linkedin: 'https://linkedin.com',
  twitter: 'https://twitter.com',
  stats: [
    {
      label: '3+ Years',
      value: '3+',
      sublabel: 'Active Software Engineering Experience'
    },
    {
      label: '20 Y/O',
      value: '20',
      sublabel: 'Age • Young & Driven Developer'
    },
    {
      label: '28+ Projects',
      value: '28+',
      sublabel: 'Built, Deployed & Shipped'
    },
    {
      label: '100% Commitment',
      value: '100%',
      sublabel: 'Code Quality & Problem Solving'
    }
  ]
};

export const skillCategories: SkillCategory[] = [
  {
    name: 'Frontend & UI',
    iconName: 'Layout',
    skills: [
      { name: 'React', level: 95, years: 3, highlight: 'Hooks, Suspense, State Management, Custom Component Design', popular: true },
      { name: 'TypeScript', level: 92, years: 3, highlight: 'Strict Typing, Generics, Utility Types, Interface Design', popular: true },
      { name: 'Next.js', level: 88, years: 2, highlight: 'App Router, SSR, SSG, Server Actions & API Routes', popular: true },
      { name: 'Tailwind CSS', level: 96, years: 3, highlight: 'Responsive Design, Custom Themes, Design Systems', popular: true },
      { name: 'JavaScript (ES6+)', level: 96, years: 3, highlight: 'Async/Await, Closures, DOM APIs, Event Loops', popular: true },
      { name: 'HTML5 & Modern CSS', level: 98, years: 3, highlight: 'Semantic Elements, Flexbox, Grid, CSS Variables' },
      { name: 'Framer Motion', level: 85, years: 2, highlight: 'Micro-interactions, Page Transitions, Keyframe Animations' }
    ]
  },
  {
    name: 'Backend & APIs',
    iconName: 'Server',
    skills: [
      { name: 'Node.js', level: 92, years: 3, highlight: 'Event-driven I/O, Streams, Clustering, Middleware Design', popular: true },
      { name: 'Express.js', level: 94, years: 3, highlight: 'RESTful API Architecture, JWT Auth, Error Handlers', popular: true },
      { name: 'REST APIs', level: 96, years: 3, highlight: 'OpenAPI/Swagger, Versioning, Rate Limiting, Idempotency', popular: true },
      { name: 'GraphQL', level: 82, years: 2, highlight: 'Schema Definition, Resolvers, Query Optimization' },
      { name: 'Python', level: 80, years: 2, highlight: 'Data scripts, Automation, FastAPI & Microservices' },
      { name: 'WebSockets', level: 86, years: 2, highlight: 'Real-time bidirectional communication, Socket.io' }
    ]
  },
  {
    name: 'Databases & Storage',
    iconName: 'Database',
    skills: [
      { name: 'PostgreSQL', level: 88, years: 3, highlight: 'Schema Design, Complex Queries, Indexing, Transactions', popular: true },
      { name: 'MongoDB', level: 90, years: 3, highlight: 'Aggregation Pipelines, Mongoose Modeling, Document Indexing', popular: true },
      { name: 'Redis', level: 84, years: 2, highlight: 'In-memory Caching, Pub/Sub, Session Stores, TTL Rate Limits' },
      { name: 'Prisma / Drizzle ORM', level: 86, years: 2, highlight: 'Type-safe Database Access & Migration Management' },
      { name: 'Firebase / Firestore', level: 88, years: 2, highlight: 'Real-time Listeners, Security Rules, Cloud Functions' }
    ]
  },
  {
    name: 'DevOps, Cloud & Tools',
    iconName: 'Cloud',
    skills: [
      { name: 'Git & GitHub', level: 95, years: 3, highlight: 'Branching Strategy, Code Reviews, Git Hooks', popular: true },
      { name: 'Docker', level: 82, years: 2, highlight: 'Containerization, Multi-stage Builds, Docker Compose' },
      { name: 'CI/CD Pipelines', level: 84, years: 2, highlight: 'GitHub Actions, Automated Testing & Deployment' },
      { name: 'Vite & Build Tools', level: 92, years: 3, highlight: 'Module Bundling, Tree-shaking, Optimization' },
      { name: 'Linux & Bash', level: 85, years: 3, highlight: 'Shell Scripting, Server Admin, Process Monitoring' },
      { name: 'Postman & Testing', level: 90, years: 3, highlight: 'Unit Testing, Jest, Integration Tests, API Mocking' }
    ]
  }
];

export const projects: Project[] = [
  {
    id: 'cloudpulse-monitor',
    title: 'CloudPulse — Real-Time Infrastructure Monitoring',
    tagline: 'High-throughput system telemetry & distributed service dashboard',
    description: 'A full-stack monitoring system designed to aggregate server metrics, error rates, and API latency in real time. Features live charts, customizable alert webhooks, and automated health checks across microservices.',
    category: 'Full-Stack',
    featured: true,
    technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'Redis', 'WebSockets', 'Tailwind CSS'],
    features: [
      'Real-time sub-second metrics streaming with WebSocket channels',
      'Interactive time-series telemetry charts with customizable threshold triggers',
      'Automated incident detection and webhook notification dispatch',
      'Multi-tenant service isolation and API health heartbeat monitoring'
    ],
    metrics: [
      { label: 'Latency', value: '< 25ms' },
      { label: 'Events/Sec', value: '15,000+' },
      { label: 'Uptime', value: '99.98%' }
    ],
    architectureDetails: 'Built on a decoupled client-server architecture with an Express & WebSocket gateway backed by Redis Pub/Sub for distributed message distribution across running pods.',
    githubUrl: 'https://github.com',
    liveUrl: '#',
    codeSnippet: {
      filename: 'telemetryService.ts',
      language: 'typescript',
      code: `export class TelemetryService {
  private redisClient: Redis;
  private wsServer: WebSocketServer;

  constructor(redis: Redis, ws: WebSocketServer) {
    this.redisClient = redis;
    this.wsServer = ws;
  }

  async broadcastMetric(nodeId: string, metric: SystemMetric): Promise<void> {
    const payload = JSON.stringify({ nodeId, ...metric, timestamp: Date.now() });
    await this.redisClient.publish('telemetry:stream', payload);
    this.wsServer.clients.forEach(client => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(payload);
      }
    });
  }
}`
    }
  },
  {
    id: 'devflow-workspace',
    title: 'DevFlow — Collaborative Sprint & Code Workspace',
    tagline: 'Streamlined issue tracking & developer task orchestration tool',
    description: 'An agile productivity platform for engineering teams featuring Kanban boards, automated branch association, markdown documentation sync, and real-time multiplayer updates.',
    category: 'Full-Stack',
    featured: true,
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Prisma', 'REST API'],
    features: [
      'Drag-and-drop kanban boards with optimistic UI updates',
      'Markdown tech spec documentation editor with live preview',
      'Role-based permissions for engineers, reviewers, and team leads',
      'Instant search with keyboard shortcuts and tag filtering'
    ],
    metrics: [
      { label: 'Tasks Managed', value: '50k+' },
      { label: 'Render Speed', value: '60 FPS' },
      { label: 'Type Coverage', value: '100%' }
    ],
    architectureDetails: 'Utilizes optimistic UI rendering on the frontend and PostgreSQL transactions with strict foreign-key integrity to guarantee consistency during rapid state updates.',
    githubUrl: 'https://github.com',
    liveUrl: '#',
    codeSnippet: {
      filename: 'useOptimisticKanban.ts',
      language: 'typescript',
      code: `export function useOptimisticKanban(initialTasks: Task[]) {
  const [tasks, setTasks] = useState(initialTasks);

  const moveTask = async (taskId: string, newStatus: TaskStatus) => {
    // 1. Optimistically update local UI immediately
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status: newStatus } : t));
    
    try {
      await api.patch('/tasks/' + taskId, { status: newStatus });
    } catch (err) {
      // Revert if API fails
      setTasks(initialTasks);
      throw err;
    }
  };

  return { tasks, moveTask };
}`
    }
  },
  {
    id: 'omnipay-engine',
    title: 'OmniPay — High-Reliability Payment & Ledger Gateway',
    tagline: 'Idempotent transaction router with automatic reconciliation',
    description: 'A backend transaction pipeline supporting multi-gateway routing, cryptographically signed webhooks, and automatic retry queues with exponential backoff.',
    category: 'Backend & API',
    featured: true,
    technologies: ['Node.js', 'TypeScript', 'Express', 'PostgreSQL', 'Redis', 'Docker'],
    features: [
      'Strict idempotency key verification to eliminate duplicate charges',
      'Cryptographic HMAC SHA-256 signature verification for inbound webhooks',
      'Automated reconciliation ledger with audit trail logging',
      'Dead-letter queues (DLQ) for resilient handling of transient gateway outages'
    ],
    metrics: [
      { label: 'Throughput', value: '2,400 TPS' },
      { label: 'Error Rate', value: '< 0.01%' },
      { label: 'Ledger Accuracy', value: '100%' }
    ],
    architectureDetails: 'Engineered with double-entry accounting ledger tables in PostgreSQL and distributed locks in Redis to prevent race conditions during concurrent fund transfers.',
    githubUrl: 'https://github.com',
    liveUrl: '#',
    codeSnippet: {
      filename: 'idempotencyGuard.ts',
      language: 'typescript',
      code: `export async function verifyIdempotencyKey(key: string, reqHash: string) {
  const existing = await redis.get(\`idempotency:\${key}\`);
  if (existing) {
    const record = JSON.parse(existing);
    if (record.hash !== reqHash) {
      throw new Error('Idempotency key reused with mismatched request payload');
    }
    return { cached: true, response: record.response };
  }
  return { cached: false };
}`
    }
  },
  {
    id: 'syntaxforge-ui',
    title: 'SyntaxForge — Modern Accessible Design System',
    tagline: 'Polished, lightweight React UI component suite with zero-runtime CSS',
    description: 'An open-source library of 35+ accessible, responsive React components engineered with strict WAI-ARIA standards, customizable tokens, and keyboard navigation support.',
    category: 'Frontend',
    featured: false,
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Storybook'],
    features: [
      '35+ production-ready accessible components (Modals, Popovers, Tabs, Tables)',
      'WCAG 2.1 AA compliant color contrasts and full keyboard accessibility',
      'Zero dependency footprint with automated tree-shaking support',
      'Built-in light/dark theme tokens with smooth transitions'
    ],
    metrics: [
      { label: 'Bundle Size', value: '12.4 KB' },
      { label: 'Components', value: '35+' },
      { label: 'Accessibility', value: '100/100' }
    ],
    githubUrl: 'https://github.com',
    liveUrl: '#'
  },
  {
    id: 'vaultsync-api',
    title: 'VaultSync — End-to-End Encrypted File Relay',
    tagline: 'Zero-knowledge streaming file synchronization daemon',
    description: 'A lightweight distributed file relay service utilizing client-side AES-256-GCM chunked encryption and multi-part upload streaming directly to object storage.',
    category: 'Cloud & Systems',
    featured: false,
    technologies: ['Node.js', 'Express', 'TypeScript', 'Docker', 'AWS S3 / GCP Storage'],
    features: [
      'Client-side AES-256 chunked encryption stream pipeline',
      'Direct-to-storage signed URL multi-part streaming uploads',
      'Time-limited cryptographic access token expiration',
      'Configurable bandwidth throttling and progress tracking'
    ],
    metrics: [
      { label: 'Max File', value: '10 GB' },
      { label: 'Chunk Size', value: '5 MB' },
      { label: 'Encryption', value: 'AES-256-GCM' }
    ],
    githubUrl: 'https://github.com',
    liveUrl: '#'
  }
];

export const experienceData: ExperienceItem[] = [
  {
    id: 'exp-1',
    period: '2024 — Present',
    year: '3rd Year of Practice',
    role: 'Full-Stack Software Developer',
    company: 'Tech Solutions & Scalable Web Systems',
    location: 'Remote',
    type: 'Full-Time / Engineering',
    description: 'Architecting and shipping high-performance full-stack web applications, RESTful microservices, and modern user experiences using TypeScript, React, and Node.js.',
    keyAchievements: [
      'Engineered core client portals and REST APIs handling thousands of daily operations with 99.9% uptime.',
      'Refactored legacy single-page applications into modular TypeScript components, improving page load speeds by 48%.',
      'Implemented automated CI/CD deployment pipelines on GitHub Actions, cutting release deployment times from 40 minutes to 5 minutes.',
      'Authored comprehensive test suites and API documentation for seamless developer integration.'
    ],
    technologies: ['TypeScript', 'React', 'Node.js', 'Express', 'PostgreSQL', 'Tailwind CSS', 'Docker', 'Git']
  },
  {
    id: 'exp-2',
    period: '2023 — 2024',
    year: '2nd Year of Practice',
    role: 'Software Developer & Frontend Specialist',
    company: 'Digital Systems & Web Applications',
    location: 'Remote / Hybrid',
    type: 'Software Engineering',
    description: 'Built responsive user interfaces, integrated third-party REST APIs, and maintained state-driven application architectures.',
    keyAchievements: [
      'Developed 12+ customer-facing interactive web applications with custom design system components.',
      'Integrated authentication flows, real-time WebSocket notifications, and payment processing endpoints.',
      'Decreased bundle sizes by 35% through tree-shaking and dynamic code-splitting techniques.',
      'Collaborated closely with designers and product managers to translate Figma wireframes into pixel-perfect code.'
    ],
    technologies: ['React', 'JavaScript', 'Tailwind CSS', 'Node.js', 'REST APIs', 'MongoDB', 'Git']
  },
  {
    id: 'exp-3',
    period: '2022 — 2023',
    year: '1st Year of Practice',
    role: 'Junior Developer & Open Source Contributor',
    company: 'Independent Software Development',
    location: 'Remote',
    type: 'Foundation & Projects',
    description: 'Began professional software journey at age 17; built foundational full-stack projects, mastered modern JavaScript/TypeScript paradigms, and contributed to open-source developer repositories.',
    keyAchievements: [
      'Built and deployed over 15 full-stack web applications and utility developer tools.',
      'Deepened mastery in Data Structures, Algorithms, REST API design, and Relational Database normalization.',
      'Active contributor to open-source developer communities and technical documentation.'
    ],
    technologies: ['JavaScript', 'HTML5', 'CSS3', 'Node.js', 'Express', 'MongoDB', 'Git']
  }
];

export const terminalCommands: { command: string; description: string; output: string | (() => string) }[] = [
  {
    command: 'help',
    description: 'List all available terminal commands',
    output: `Available commands:
  • about       - Quick overview of Akash
  • skills      - Display core tech stack & competencies
  • projects    - View list of top featured projects
  • experience  - Summary of 3-year developer journey
  • contact     - Get Akash's direct contact details & email
  • email       - Print Akash's official email address
  • age         - Print Akash's age & experience milestone
  • resume      - Open interactive resume viewer
  • clear       - Clear the terminal screen
  • hire        - Why you should hire Akash
  • sudo        - Easter egg command`
  },
  {
    command: 'about',
    description: 'Learn about Akash',
    output: `Name: Akash
Age: 20 years old
Role: Software Developer
Experience: 3 Years
Bio: Passionate software engineer building clean, fast, and scalable full-stack applications with TypeScript, React, Node.js, and modern cloud technologies.
Email: akash.c585868@gmail.com
Status: Available for exciting opportunities.`
  },
  {
    command: 'skills',
    description: 'List technical skills',
    output: `[Frontend]  React, TypeScript, Next.js, Tailwind CSS, JavaScript (ES6+), HTML5, CSS3, Framer Motion
[Backend]   Node.js, Express.js, REST APIs, GraphQL, Python, WebSockets
[Databases] PostgreSQL, MongoDB, Redis, Prisma, Firestore
[DevOps]    Git, Docker, CI/CD, Vite, Linux/Bash, Unit & Integration Testing`
  },
  {
    command: 'projects',
    description: 'List featured projects',
    output: `1. CloudPulse  - Real-Time Infrastructure Monitoring (React, TypeScript, Node.js, Redis, WebSockets)
2. DevFlow     - Collaborative Sprint & Code Workspace (Next.js, Tailwind, PostgreSQL)
3. OmniPay     - High-Reliability Payment & Ledger Gateway (Node.js, Express, Redis, Docker)
4. SyntaxForge - Modern Accessible UI Component Suite (React, TypeScript, Tailwind)
5. VaultSync   - End-to-End Encrypted File Relay Service (Node.js, Express, S3)`
  },
  {
    command: 'experience',
    description: 'View 3-year career summary',
    output: `3 Years of Active Software Development:
• 2024 - Present: Full-Stack Software Developer (Scalable APIs, High-throughput web systems, 99.9% uptime)
• 2023 - 2024:    Software Developer & Frontend Specialist (12+ SPAs shipped, 35% bundle optimization)
• 2022 - 2023:    Junior Developer & Open Source Contributor (Foundation built at 17, 15+ full-stack apps)`
  },
  {
    command: 'contact',
    description: 'Show contact details',
    output: `📧 Email: akash.c585868@gmail.com
💼 Role: Software Developer (Open for remote & hybrid roles)
🌐 Portfolio: Interactive portfolio web app
📍 Availability: Immediate / Flexible notice`
  },
  {
    command: 'email',
    description: 'Print email address',
    output: `akash.c585868@gmail.com`
  },
  {
    command: 'age',
    description: 'Akash age & stats',
    output: `Age: 20 years old
Started Coding: Age 17
Experience: 3 years of hands-on software development`
  },
  {
    command: 'hire',
    description: 'Why hire Akash',
    output: `Why hire Akash:
✓ 3 solid years of real-world software engineering experience
✓ Deep proficiency in modern TypeScript, React, and Node.js ecosystems
✓ 20 years old with immense energy, fast learning curve, and disciplined work ethic
✓ Focus on clean, maintainable architecture, performance, and user satisfaction
✓ Direct communicator and reliable team player ready to make an immediate impact`
  },
  {
    command: 'sudo',
    description: 'Run with admin privileges',
    output: `[ACCESS GRANTED] You are now in Superuser Mode. Akash is ready to join your team! Type "email" or send a note to akash.c585868@gmail.com`
  }
];
