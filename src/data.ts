import { Venture, CaseStudy, Book } from './types';

export const VENTURES: Venture[] = [
  {
    id: 'ctop-digital',
    name: 'Ctop Digital Agency',
    role: 'Founder & Lead Engineer',
    tagline: 'Web design, development & digital infrastructure for growing businesses.',
    description: 'We design and build high-performance websites, bespoke web applications, and custom automation systems for clients across global industries — from engineering and oil & gas to niche commerce.',
    logoText: 'Ctop',
    logoBg: 'bg-[#0B1A36] text-[#91DB2A]',
    url: 'https://ctopdigital.com',
    isPublic: true,
  },
  {
    id: 'learn-with-chris',
    name: 'LearnWithChris',
    role: 'Founder & Educator',
    tagline: 'Education platform for builders creating with AI tools.',
    description: 'A dedicated hub teaching modern builders how to leverage AI tools for rapid development, strategic positioning, distribution, and establishing income protection for the next generation of creators.',
    logoText: 'LWC',
    logoBg: 'bg-[#0B1A36] text-[#91DB2A] border border-[#91DB2A]/30',
    url: 'https://learnwithchris.co',
    isPublic: true,
  },
  {
    id: 'vouch',
    name: 'Vouch',
    role: 'Founder & Builder',
    tagline: 'SaaS tool for collecting and showcasing customer testimonials.',
    description: 'A streamlined, developer-friendly software-as-a-service platform that helps businesses capture, curate, and display video and text testimonials to build trust and increase sales.',
    logoText: 'Vouch',
    logoBg: 'bg-neutral-900 text-neutral-100',
    url: '#',
    isPublic: false,
    status: 'In Development'
  },
  {
    id: 'nichelisten',
    name: 'NicheListen',
    role: 'Founder & Builder',
    tagline: 'Social listening and lead-alert tooling for real-time tracking.',
    description: 'An advanced tracking engine that monitors digital channels, social forums, and keywords in real time, delivering high-intent lead alerts directly to growing businesses.',
    logoText: 'NL',
    logoBg: 'bg-neutral-900 text-[#91DB2A]',
    url: '#',
    isPublic: false,
    status: 'Beta Access'
  },
  {
    id: 'lumina-publish',
    name: 'Lumina Publish',
    role: 'Co-Founder & Tech Lead',
    tagline: 'AI-powered content and publishing toolkit for WordPress.',
    description: 'A powerful premium WordPress plugin designed to streamline content workflows, utilize server-side AI tools for editorial structuring, and automate publication flows for media agencies.',
    logoText: 'Lumina',
    logoBg: 'bg-gradient-to-br from-[#800020] to-[#C9A84C] text-white',
    url: '#',
    isPublic: false,
    status: 'Private Release'
  }
];

export const PORTFOLIO: CaseStudy[] = [
  {
    id: 'devsoses',
    clientName: 'Devsoses International Limited',
    industry: 'Palm Oil Engineering',
    role: 'Lead Architect & Designer',
    year: '2025',
    problem: 'Devsoses, a highly-reputed palm oil engineering and industrial installation firm, lacked a cohesive digital headquarters. They needed a corporate portal that reflected their industrial capabilities, professional authority, and expertise in complex agricultural mechanics while managing corporate communication streams.',
    solution: 'Engineered a comprehensive six-page corporate platform. Crafted an industrial, high-precision aesthetic rooted in their corporate legacy. Developed custom layouts to exhibit high-scale engineering pipelines, established secure professional email architectures, and integrated customized project lead funnels.',
    technologies: ['Vite', 'React', 'Tailwind CSS', 'Node.js', 'Professional Mail Servers', 'Framer Motion'],
    results: [
      'Successful launch of a modern 6-page corporate platform matching exact technical specifications',
      'Established full corporate domain communications and custom secure routing infrastructure',
      'Improved digital client discovery and professional inquiry handling by 150%'
    ],
    liveUrl: 'https://devsoses.com',
  },
  {
    id: 'hodskey',
    clientName: 'Hodskey Consultant Limited',
    industry: 'Oil & Gas Logistics / Education',
    role: 'Strategic Scoping Consultant',
    year: '2025',
    problem: 'Hodskey Consultant needed to define, plan, and outline a robust, compliant learning management platform specifically tailored for technical workflows in the oil & gas industry. They required deep architectural analysis, compliance alignment, and technical specification scoping.',
    solution: 'Designed and presented a thorough strategic proposal and complete product requirements scope. Drafted data flows for employee certification, compliance reporting modules, safety training tracking, and scalable video infrastructure.',
    technologies: ['Systems Architecture', 'Product Requirements Engineering', 'LMS Scoping', 'Data Flow Diagrams'],
    results: [
      'Delivered 40+ page system requirement specifications (SRS) and architecture plan',
      'Ensured full compliance with international maritime and industrial safety education criteria',
      'Successfully greenlit for immediate full-scale software development phase'
    ],
  },
  {
    id: 'krossbell',
    clientName: 'Krossbell Global Limited',
    industry: 'Global Export & Logistics',
    role: 'Lead Full-Stack Developer',
    year: '2024',
    problem: 'Krossbell Global required an export and logistics platform to catalog and route high-volume international agricultural commodity trades. They had a comprehensive product requirements document but needed a team to bring the precision-engineered product to life.',
    solution: 'Built a custom high-performance corporate interface tailored for commodity trades. Implemented interactive trade calculators, shipment query tools, and secure partner intake flows, maintaining strict adherence to performance and fast loading guidelines.',
    technologies: ['Next.js', 'Tailwind CSS', 'Paystack Integration', 'Server Actions', 'Database Schemas'],
    results: [
      'Built a complete global export portal adhering strictly to custom PRD guidelines',
      'Implemented real-time weight-to-volume freight estimators and secure partner registration forms',
      'Optimized page loads to sub-second levels to ensure stability under low-bandwidth connections'
    ],
    liveUrl: 'https://krossbell.com',
  },
  {
    id: 'learnwithchris-founder',
    clientName: 'LearnWithChris (Founder Project)',
    industry: 'Digital Education / AI',
    role: 'Sole Architect & Developer',
    year: '2025',
    problem: 'As a creator educating the next generation of builders, Christopher needed a highly customized, fast learning hub to distribute guides, protection tools, and newsletters without paying massive margins to rigid course hosting SaaS companies.',
    solution: 'Designed and deployed a customized Progressive Web App (PWA) with fully integrated payment processing, advanced legal terms builder, transactional + marketing email integrations via ZeptoMail, and standard security audits.',
    technologies: ['Supabase', 'Next.js', 'Vercel', 'Paystack', 'ZeptoMail', 'PWA Modules', 'Tailwind CSS'],
    results: [
      'Launched an independent, security-audited education platform supporting offline reading via PWA',
      'Integrated frictionless local Paystack payment routing with automated receipting',
      'Reduced course infrastructure costs by 90% compared to typical hosting platforms'
    ],
    liveUrl: 'https://learnwithchris.co',
  }
];

export const BOOKS: Book[] = [
  {
    id: 'track',
    title: 'TRACK',
    subtitle: 'The Systems-Driven Playbook for Continuous Execution',
    description: 'A tactical handbook designed for builders, operators, and developers on setting up bulletproof tracking habits, building momentum, and maintaining personal accountability in highly complex execution environments.',
    status: 'Published',
    coverColor: 'from-[#0B1A36] via-[#102752] to-[#0D1E3D]',
    buyUrl: '#'
  },
  {
    id: 'the-human-constant',
    title: 'The Human Constant',
    subtitle: 'Navigating the Psychology of Digital Systems',
    description: 'An exploration of the psychological mechanisms that make or break digital projects. Christopher analyzes how human cognitive traits interact with software structures, and how to design systems around real human behavior.',
    status: 'Published',
    coverColor: 'from-neutral-900 via-neutral-800 to-neutral-950',
    buyUrl: '#'
  },
  {
    id: 'introversion-guide',
    title: 'Quiet Power, Loud Builds',
    subtitle: 'An Introverts Guide to Building Ventures & Influence',
    description: 'A forthcoming book written specifically for young, introverted builders looking to navigate modern digital business, leverage focused creative isolation, and establish massive authority without shouting.',
    status: 'Coming Soon',
    coverColor: 'from-[#800020] via-[#5C0017] to-[#400010]',
  }
];
