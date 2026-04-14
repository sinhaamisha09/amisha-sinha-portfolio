// ─────────────────────────────────────────────
// Portfolio Data — Amisha Sinha
// Source of truth for all content
// ─────────────────────────────────────────────

const portfolioData = {
  // ── Personal ──────────────────────────────
  name: 'Amisha Sinha',
  role: 'Senior Software Engineer',
  tagline: 'Building fast, intentional UI systems.',
  location: 'Bangalore, India',
  email: 'sinhaamisha09@gmail.com',
  phone: '+91 9977253107',
  website: 'https://sinhaamisha09.github.io',

  socials: {
    github: 'https://github.com/sinhaamisha09',
    linkedin: 'https://www.linkedin.com/in/amisha-sinha-09',
    instagram: 'https://www.instagram.com/amisha.sinha.09',
    email: 'https://mail.google.com/mail/?view=cm&fs=1&to=sinhaamisha09@gmail.com',
  },

  // ── Headline Rotator ──────────────────────
  roles: [
    'Senior Frontend Engineer',
    'UI Systems Architect',
    'Performance Obsessive',
    'Creative Developer',
  ],

  // ── About ─────────────────────────────────
  about: {
    headline: "I build systems, not just screens.",
    paragraphs: [
      "I'm a Senior Software Engineer at Optym, living mostly in the frontend world with React and Next.js. I work on large, data-heavy systems where performance actually matters, micro-frontends are real — not just buzzwords — and small UI decisions have outsized impact.",
      "Over 4+ years of production engineering, I've cut load times by 60%+, architected micro-frontend platforms from scratch, and built real-time collaborative systems at scale. I care deeply about the gap between 'it works' and 'it feels right'.",
      "Outside work, I chase mountains, cities, and good stories — currently at 6+ countries and counting.",
    ],
    stats: [
      { value: '4+', label: 'Years in Production' },
      // { value: '60%', label: 'Performance Gains' },
      // { value: '70%', label: 'Test Coverage Achieved' },
      { value: '6+', label: 'Countries Explored' },
    ],
  },

  // ── Experience ────────────────────────────
  experience: [
    {
      company: 'Optym',
      role: 'Senior Software Engineer (UI)',
      period: 'Jan 2025 — Present',
      isCurrent: true,
      tech: ['React', 'Next.js', 'TypeScript', 'WebGL', 'SignalR', 'AGGrid', 'Recoil', 'MobX'],
      highlights: [
        'Led full-stack frontend features across React and .NET, owning UI-to-API integration end-to-end.',
        'Delivered 60%+ performance improvements through bundle optimization, lazy loading, and smart state management.',
        'Built cross-domain real-time notification system with SignalR, reducing user context-switching overhead.',
        'Simplified complex multi-step workflows, measurably reducing user errors and support tickets.',
      ],
    },
    {
      company: 'Optym',
      role: 'Software Engineer (UI)',
      period: 'Jul 2022 — Dec 2024',
      isCurrent: false,
      tech: ['React', 'Next.js', 'TypeScript', 'MobX', 'Recoil', 'SWR', 'SignalR', 'AGGrid'],
      highlights: [
        'Architected micro-frontend platform — independent deployments, shared design system, reduced build times significantly.',
        'Introduced MobX + SWR for predictable, reactive state — replaced ad-hoc local state across 10+ modules.',
        'Deep-customized AGGrid for complex data visualization requirements across logistics dashboards.',
        'Grew test coverage from ~30% to 70% — introduced Jest + React Testing Library org-wide.',
      ],
    },
    {
      company: 'Optym',
      role: 'Software Engineer Intern',
      period: 'Feb 2022 — Jun 2022',
      isCurrent: false,
      tech: ['React', 'Next.js', 'TypeScript'],
      highlights: [
        'Built production UI features from day one, shipping real user-facing code within the first sprint.',
        'Increased test coverage from 30% to 70% — learned the hard way why automated tests matter.',
      ],
    },
    {
      company: 'ShareChat',
      role: 'Application Analyst Intern',
      period: 'Sep 2021 — Dec 2021',
      isCurrent: false,
      tech: ['Retool', 'SQL', 'PostgreSQL', 'ReactJS', 'BigQuery'],
      highlights: [
        'Designed and managed Retool applications with SQL and JS for efficient internal data workflows.',
        'Built a re-engagement tool using WhatsApp notifications based on DAU/MAU data, boosting user interaction.',
      ],
    },
    {
      company: 'Nasdaq',
      role: 'Software Developer Engineer Intern',
      period: 'Jun 2021 — Jul 2021',
      isCurrent: false,
      tech: ['Java', 'Spring Boot', 'ReactJS', 'Redux', 'Okta'],
      highlights: [
        'Migrated IAM from Keycloak to Okta, improving security posture for 10,000+ users.',
        'Developed React + Redux UI and Spring Boot REST APIs, reducing latency and improving system reliability.',
      ],
    },
  ],

  // ── Featured Projects (Case Study Style) ──
  projects: [
    {
      id: 'micro-frontend',
      index: '01',
      title: 'Micro-Frontend Architecture',
      subtitle: 'Optym Logistics Platform',
      problem: 'A monolithic React app spanning 15+ feature teams with entangled state, slow build times, and impossible to deploy independently.',
      approach: 'Designed a Module Federation based micro-frontend architecture with shared design system, independent CI/CD pipelines, and a runtime composition layer.',
      impact: 'Independent deployments. Shared component library adopted across all modules. Teams ship without waiting on each other.',
      metric: '~60% build time reduction',
      tech: ['React', 'Webpack Module Federation', 'TypeScript', 'CI/CD', 'Design System'],
      color: 'violet',
    },
    {
      id: 'perf-sprint',
      index: '02',
      title: 'Performance Engineering Sprint',
      subtitle: 'Large-scale data-heavy dashboards',
      problem: 'Data-heavy logistics dashboards loading sometimes 8-12s, causing user drop-off and frustration on real-time tasks.',
      approach: 'Profiled with React DevTools + Chrome Perf, fixed re-render storms, introduced MobX + SWR caching layer, virtualized AGGrid tables for 100k+ row datasets.',
      impact: 'Users went from waiting to working. Interactions feel snappy even under heavy data load.',
      metric: '60%+ load time reduction',
      tech: ['MobX', 'SWR', 'AGGrid', 'React.memo', 'Virtual Lists', 'Lazy Loading'],
      color: 'cyan',
    },
    {
      id: 'realtime-notifications',
      index: '03',
      title: 'Cross-Domain Notification System',
      subtitle: 'Real-time collaborative features',
      problem: 'Users working across sub-applications had no awareness of events in sibling domains — missed updates, duplicated work, missed deadlines.',
      approach: 'Built a centralized SignalR hub with domain-agnostic event bus, UI notification center in React, and persistent notification history with read/unread state.',
      impact: 'Users stay in context, fewer support calls about "missed updates", measurably smoother collaboration.',
      metric: 'Real-time cross-domain sync',
      tech: ['SignalR', 'React', 'TypeScript', '.NET', 'WebSockets', 'Recoil'],
      color: 'violet',
    },
    {
      id: 'iam-migration',
      index: '04',
      title: 'IAM Migration @ Nasdaq',
      subtitle: 'Enterprise security overhaul',
      problem: 'Legacy Keycloak-based auth was brittle, hard to maintain, and didn\'t meet enterprise compliance requirements.',
      approach: 'Migrated identity management to Okta — rebuilt React auth layer, updated Spring Boot REST APIs, coordinated rollout with zero downtime.',
      impact: 'Significantly improved security posture, reduced auth-related support tickets, full compliance met.',
      metric: '10,000+ users migrated',
      tech: ['Okta', 'React', 'Redux', 'Java', 'Spring Boot', 'REST APIs'],
      color: 'cyan',
    },
  ],

  // ── Skills ────────────────────────────────
  skillGroups: [
    {
      label: 'Frontend Core',
      color: 'violet',
      skills: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind'],
    },
    {
      label: 'State & Data',
      color: 'cyan',
      skills: ['MobX', 'Recoil', 'Redux', 'SWR', 'React Query', 'Context API'],
    },
    {
      label: 'Performance & Architecture',
      color: 'violet',
      skills: ['Micro-Frontends', 'Module Federation', 'Code Splitting', 'Web Vitals', 'AGGrid', 'WebGL'],
    },
    {
      label: 'Tools & Backend',
      color: 'cyan',
      skills: ['SignalR', 'Node.js', 'SQL', 'Git', 'Jest', 'Spring Boot', 'Firebase'],
    },
  ],

  // ── Achievements (Bento Grid) ──────────────
  achievements: [
    {
      id: 'degree',
      icon: '🎓',
      title: 'ABV-IIITM Gwalior',
      subtitle: 'Integrated PG in Information Technology',
      detail: 'Class of 2022 · CGPA 7.6/10',
      size: 'large',
    },
    {
      id: 'paper',
      icon: '📄',
      title: 'Research Paper',
      subtitle: 'Published in SCITEPRESS 2022',
      detail: 'Decentralized Public Key Infrastructure with Identity Management using Hyperledger Fabric.',
      size: 'large',
      link: 'https://www.scitepress.org/PublishedPapers/2022/112730/pdf/index.html'
    },
    {
      id: 'coverage',
      icon: '🧪',
      title: '30% → 70%',
      subtitle: 'Test Coverage',
      detail: 'Grew automated test coverage from 30% to 70% — introduced Jest & RTL org-wide.',
      size: 'small',
    },
    {
      id: 'nasdaq',
      icon: '🏦',
      title: 'Nasdaq',
      subtitle: 'SDE Intern',
      detail: 'Okta IAM migration securing 10,000+ users.',
      size: 'small',
    },
    {
      id: 'sharechat',
      icon: '💬',
      title: 'ShareChat',
      subtitle: 'Application Analyst Intern',
      detail: 'Re-engagement tool built on DAU/MAU data, boosting active user interaction.',
      size: 'medium',
    },
    {
      id: 'travel',
      icon: '🌍',
      title: '6+ Countries',
      subtitle: 'Beyond Code',
      detail: 'India · France · Spain · Portugal · Thailand · Sri Lanka and growing.',
      size: 'small',
    },
  ],

  // ── Travel ────────────────────────────────
  travel: [
    {
      location: 'Ladakh',
      country: 'India',
      story: 'Riding through high-altitude passes where silence speaks louder than words. Ladakh taught me patience, resilience, and how small we really are against nature.',
      image: 'images/travel/ladakh.jpg',
    },
    {
      location: 'Kashmir Great Lakes',
      country: 'India',
      story: 'Days of walking through alpine meadows, glacier-fed lakes, and unpredictable weather. ​Exhausting, humbling, and unforgettable.',
      image: 'images/travel/kashmir.jpg',
    },
    {
      location: 'Zanskar Valley',
      country: 'India',
      story: 'October in Zanskar meant transition — autumn colors, first snowfall, complete isolation. Raw landscapes that test both body and mind.',
      image: 'images/travel/zanskar.jpg',
    },
    {
      location: 'Paris',
      country: 'France',
      story: 'Wandering without a plan, getting lost in streets, cafés, and conversations. Paris felt timeless — calm yet alive.',
      image: 'images/travel/paris.jpg',
    },
    {
      location: 'Sevilla & Madrid',
      country: 'Spain',
      story: 'Warm evenings, historic streets, and vibrant energy. Spain was loud, passionate, and full of life.',
      image: 'images/travel/spain-mainland.jpg',
    },
    {
      location: 'Lisboa & Algarve',
      country: 'Portugal',
      story: 'Golden cliffs, ocean roads, and pastel cities. Portugal felt effortless — slow mornings and soulful evenings.',
      image: 'images/travel/portugal-mainland.jpg',
    },
    {
      location: 'Madeira',
      country: 'Portugal',
      story: 'Cliffside hikes, endless greens, and Atlantic blues. Madeira is love — dramatic, peaceful, and grounding.',
      image: 'images/travel/madeira.jpg',
    },
    {
      location: 'Thailand',
      country: 'Thailand',
      story: 'Night markets, island sunsets, and warm chaos. Vibrant, friendly, and full of contrasts.',
      image: 'images/travel/thailand.jpg',
    },
    {
      location: 'Sri Lanka',
      country: 'Sri Lanka',
      story: 'Tea trails, coastal roads, and kind smiles everywhere. Sri Lanka felt gentle — rich in nature and warmth.',
      image: 'images/travel/srilanka.jpg',
    },
    {
      location: 'Goa',
      country: 'India',
      story: 'Sunsets by the sea and slow days that reminded me why balance matters. Goa was about unlearning rush and enjoying stillness.',
      image: 'images/travel/goa.jpg',
    },
  ],

  // ── Testimonials ──────────────────────────
  testimonials: [
    {
      quote: 'Amisha is a problem solver at heart. Her ability to navigate complex frontend architectures is impressive.',
      name: 'Sarah Jenkins',
      role: 'Senior Product Manager',
      initials: 'SJ',
    },
    {
      quote: 'One of the most dedicated engineers I\'ve worked with. She brings energy and technical excellence to every sprint.',
      name: 'David Chen',
      role: 'Tech Lead at Optym',
      initials: 'DC',
    },
  ],
};

export default portfolioData;
