export interface ServiceItem {
  id: string;
  title: string;
  badge?: string;
  tagline?: string;
  description: string;
  iconType: 'computer' | 'cart' | 'gear';
  features: string[];
  deliverables: string[];
  techStack: string[];
}

export interface PortfolioItem {
  id: string;
  title: string;
  subtitle1: string;
  subtitle2: string;
  image: string;
  category: string;
  client: string;
  location: string;
  metrics: { label: string; value: string }[];
  fullDescription: string;
  technologies: string[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  subtitle: string;
  avatarTop: string;
  avatarBottom: string;
  quote: string;
  rating: number;
}

export interface TeamMemberNew {
  id: string;
  name: string;
  role: string;
  image: string;
  linkedinCount: number;
  bio: string;
  specialties: string[];
}

export const SERVICES_NEW: ServiceItem[] = [
  {
    id: 'computer-design',
    title: 'COMPUTER DESIGN',
    badge: 'SERVICE 01',
    tagline: 'Custom Web Architecture & Responsive UI/UX',
    description:
      'Computer design and tailored full-stack architectures engineered for high engagement, pixel-perfect brand fidelity, and seamless responsiveness across all screen sizes.',
    iconType: 'computer',
    features: [
      'Tailored UI/UX design with brand identity alignment',
      'Mobile-first responsive architecture across all breakpoints',
      'Ultra-fast load times under 0.8s on 4G networks',
      'Interactive animations, micro-interactions and WCAG AA accessibility',
    ],
    deliverables: [
      'Figma design system & interactive component prototype',
      'Production-ready React & TypeScript frontend code',
      'SEO metadata schema and OpenGraph social assets',
      'Cross-browser optimization & automated smoke testing',
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Figma', 'Vite'],
  },
  {
    id: 'ecommerce-cart',
    title: 'E-COMMERCE CART',
    badge: 'SERVICE 02',
    tagline: 'High-Converting Online Stores & Payment Solutions',
    description:
      'E-commerce cart systems and checkout funnels optimized to maximize conversions, streamline payment processing, and scale high-volume online sales.',
    iconType: 'cart',
    features: [
      'Streamlined 1-step checkout flow with Apple Pay & Google Pay',
      'Real-time inventory synchronization and catalog management',
      'Dynamic product bundling, discounts, and abandoned cart recovery',
      'Multi-currency, tax automation, and enterprise security compliance',
    ],
    deliverables: [
      'Full-stack custom or headless Shopify/Stripe store setup',
      'Custom cart drawer with upsells and instant tax estimation',
      'Customer account portal with instant order reordering',
      'Analytics dashboard tracking conversion rates and AOV',
    ],
    techStack: ['Shopify Headless', 'Stripe', 'Next.js', 'PostgreSQL', 'Tailwind CSS'],
  },
  {
    id: 'gears-seo',
    title: 'GEARS / SEO',
    badge: 'SERVICE 03',
    tagline: 'Core Web Vitals Acceleration & Search Dominance',
    description:
      'Gears, technical SEO, and speed optimization engineering to elevate Google rankings, accelerate page load times, and drive continuous organic traffic.',
    iconType: 'gear',
    features: [
      'Guaranteed 95+ Google Lighthouse and Core Web Vitals score',
      'Semantic structured JSON-LD schema markup for rich snippets',
      'Keyword strategy, competitive local search rankings & link graph',
      'Edge CDN caching, asset compression, and database query tuning',
    ],
    deliverables: [
      'Comprehensive 40-point technical SEO audit & remediation',
      'Google Search Console & Google Analytics 4 integration',
      'Automated XML sitemaps, canonical tagging, and robots.txt',
      'Monthly search ranking and organic visibility reporting',
    ],
    techStack: ['Lighthouse 100', 'Schema.org', 'Google Search Console', 'Cloudflare Edge'],
  },
];

export const PORTFOLIO_NEW: PortfolioItem[] = [
  {
    id: 'austin-realty',
    title: 'AUSTIN REALTY',
    subtitle1: 'Austin Luxury Realty',
    subtitle2: 'Project #1 - Immediate',
    image: '/src/assets/images/portfolio_austin_realty_1791808440740.jpg',
    category: 'Real Estate Platform',
    client: 'Austin Luxury Real Estate Group',
    location: 'Austin, Texas',
    metrics: [
      { label: 'Inbound Inquiries', value: '+240%' },
      { label: 'Page Speed', value: '99/100' },
      { label: 'Avg Session', value: '4.2m' },
    ],
    fullDescription:
      'Custom luxury real estate portal engineered with instant neighborhood filtering, interactive map search, high-resolution MLS photo galleries, and sub-second load times across all devices.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Mapbox', 'Edge CDN'],
  },
  {
    id: 'texas-tech-solutions',
    title: 'TEXAS TECH SOLUTIONS',
    subtitle1: 'Texas Tech Solutions LLC',
    subtitle2: 'Project #2 - Enterprise',
    image: '/src/assets/images/portfolio_texas_map_1792077302281.jpg',
    category: 'Enterprise Cloud Platform',
    client: 'Texas Tech Solutions LLC',
    location: 'Austin, Texas',
    metrics: [
      { label: 'Active Telemetry', value: '4.5B' },
      { label: 'Latency', value: '<180ms' },
      { label: 'Retention', value: '98.6%' },
    ],
    fullDescription:
      'Enterprise server monitoring and real-time WebSocket dashboard for Texas cloud infrastructure providers, handling billions of daily query metrics with zero latency.',
    technologies: ['React 19', 'TypeScript', 'Tailwind', 'WebSockets', 'Chart.js'],
  },
  {
    id: 'new-york-eateries',
    title: 'NEW YORK EATERIES',
    subtitle1: 'New York Eateries Group',
    subtitle2: 'Project #3 - Hospitality',
    image: '/src/assets/images/portfolio_ny_eateries_1791808468662.jpg',
    category: 'Hospitality & Dining',
    client: 'The Flavor Smiths Hospitality',
    location: 'New York & Austin',
    metrics: [
      { label: 'Direct Bookings', value: '+185%' },
      { label: 'Checkout Time', value: '1.2s' },
      { label: 'Direct Revenue', value: '$680k+' },
    ],
    fullDescription:
      'High-conversion restaurant showcase and online food reservation ordering network, completely eliminating third-party delivery commissions and increasing direct table reservations.',
    technologies: ['React', 'Stripe Payments', 'Tailwind', 'OpenTable API'],
  },
];

export const TESTIMONIALS_NEW: TestimonialItem[] = [
  {
    id: 'duresso-miden',
    name: 'Duresso Miden',
    role: 'Managing Partner',
    company: 'American Business Partners',
    subtitle: 'Managing Partner, American Business Partners',
    avatarTop: '/src/assets/images/client_duresso_1791810223361.jpg',
    avatarBottom: '/src/assets/images/client_duresso_1791810223361.jpg',
    rating: 5,
    quote:
      '"Code Karigor transformed our business operations. They engineered a high-velocity web platform that increased our inbound client conversions by 310%. Their Austin team communicated flawlessly and delivered weeks ahead of schedule."',
  },
  {
    id: 'sarah-molfsha',
    name: 'Sarah Molfsha',
    role: 'VP of Digital Growth',
    company: 'Retail Next Global',
    subtitle: 'VP of Digital Growth, Retail Next',
    avatarTop: '/src/assets/images/client_molfsha_1791810236614.jpg',
    avatarBottom: '/src/assets/images/client_molfsha_1791810236614.jpg',
    rating: 5,
    quote:
      '"Code Karigor is simply in a league of their own. The speed, design precision, and architectural stability they provided for our e-commerce platform eliminated our checkout drop-offs and doubled our monthly revenue."',
  },
  {
    id: 'michelle-vance',
    name: 'Michelle Vance',
    role: 'Founder & CEO',
    company: 'Artisanal Eateries Group',
    subtitle: 'Founder & CEO, Artisanal Eateries Group',
    avatarTop: '/src/assets/images/client_michell_1791810251542.jpg',
    avatarBottom: '/src/assets/images/client_michell_1791810251542.jpg',
    rating: 5,
    quote:
      '"Working with Code Karigor was the best investment we made this year. They built our entire restaurant reservation and ordering system with absolute precision. Our customers constantly praise how fast and sleek the site is."',
  },
];

export const TEAM_MEMBERS_NEW: TeamMemberNew[] = [
  {
    id: 'jota-karigor',
    name: 'Jota Karigor',
    role: 'Founder & Principal Architect',
    image: '/src/assets/images/team_beta_1791810099837.jpg',
    linkedinCount: 2,
    bio: 'Lead Full-Stack Architect with over 12 years of experience designing high-scale digital platforms in Austin, TX.',
    specialties: ['React', 'TypeScript', 'Cloud Scaling', 'Web Performance'],
  },
  {
    id: 'dannsh-channer',
    name: 'Dannsh Channer',
    role: 'Technical Director',
    image: '/src/assets/images/team_anstini_1791810057461.jpg',
    linkedinCount: 2,
    bio: 'Engineering Director orchestrating enterprise architecture, security standards, and rapid sprint delivery.',
    specialties: ['Architecture', 'DevOps', 'CI/CD Pipelines', 'Security'],
  },
  {
    id: 'kathaws-banah',
    name: 'Kathaws Banah',
    role: 'Lead Cloud & Backend Engineer',
    image: '/src/assets/images/team_baris_1791810147525.jpg',
    linkedinCount: 2,
    bio: 'Senior Backend Specialist managing distributed systems, microservices, and sub-100ms API response rates.',
    specialties: ['Database Tuning', 'Node.js', 'System Health', 'APIs'],
  },
  {
    id: 'sashta-gimmel',
    name: 'Sashta Gimmel',
    role: 'Head of UI/UX & Conversion Design',
    image: '/src/assets/images/team_austin_1791810070691.jpg',
    linkedinCount: 2,
    bio: 'Conversion UX specialist crafting frictionless user interfaces that turn visitors into loyal paying customers.',
    specialties: ['Figma', 'UI/UX', 'Conversion Funnels', 'Design Systems'],
  },
  {
    id: 'make-sondeh',
    name: 'Make Sondeh',
    role: 'Senior Solutions Engineer',
    image: '/src/assets/images/team_make_1791810083308.jpg',
    linkedinCount: 2,
    bio: 'Full-Stack specialist focused on modern frontend performance, state management, and real-time user experiences.',
    specialties: ['React 19', 'Next.js', 'WebSockets', 'Tailwind CSS'],
  },
  {
    id: 'ehea-miller',
    name: 'Ehea Miller',
    role: 'VP of Engineering',
    image: '/src/assets/images/team_ehea_1791810162191.jpg',
    linkedinCount: 2,
    bio: 'Engineering veteran overseeing technical quality assurance, code audits, and strategic client roadmaps.',
    specialties: ['Code Audits', 'Architecture', 'Client Strategy', 'High Availability'],
  },
];

export const SERVICES_DATA = SERVICES_NEW;
export const PORTFOLIO_DATA = PORTFOLIO_NEW;
export const TESTIMONIALS_DATA = TESTIMONIALS_NEW;
export const TEAM_MEMBERS = TEAM_MEMBERS_NEW;
