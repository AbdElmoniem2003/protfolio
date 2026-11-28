export type ProjectCategory = 'mobile' | 'backend' | 'web';

export interface Project {
  title: string;
  slug: string;
  link: string;
  desc: string;
  image: string;
  featured: boolean;
  category: ProjectCategory;
  tags?: string[];
  repo?: string;
  overview?: string;
  role?: string;
  features?: string[];
  highlights?: string[];
  stack?: string[];
  gallery?: string[];
}

export const PROJECTS: Project[] = [
  {
    title: 'Miswaky',
    slug: 'miswaky',
    link: 'https://play.google.com/store/apps/details?id=iraqsoft.miswakegomla.app',
    desc: 'A mobile e-commerce app that makes wholesale shopping simple, with an easy-to-browse catalogue and a smooth ordering experience.',
    image: '',
    featured: true,
    category: 'mobile',
    tags: ['Ionic', 'Capacitor', 'Angular', 'E-commerce', 'Play Store'],
    overview:
      'Miswaky is a wholesale-focused shopping app live on Google Play. It turns a large product catalogue into a fast, reliable ordering flow for retailers who need to browse, cart, and place orders on the go.',
    role: 'Full-stack contributor across the Ionic/Angular client — catalogue UX, cart flows, API integration, and release polish for the Play Store build.',
    features: [
      'Wholesale catalogue browsing with clear product hierarchy',
      'Cart and checkout flow tuned for repeat retailer orders',
      'Responsive Ionic UI shared across phone form factors',
      'API-backed catalogue and order submission',
    ],
    highlights: [
      'Shipped as a production Play Store app used by real wholesale buyers',
      'Built from a shared Angular/Ionic codebase for maintainable mobile delivery',
      'Focused on speed and clarity for high-frequency ordering sessions',
    ],
    stack: ['Ionic', 'Capacitor', 'Angular', 'TypeScript', 'RxJS'],
    gallery: [],
  },
  {
    title: 'Speedo',
    slug: 'speedo',
    link: 'https://speedo.abdelmoniem.workers.dev/',
    desc: 'A fast, lightweight web app built for speed and smooth performance, deployed on the edge with Cloudflare Workers for near-instant load times.',
    image: '',
    featured: true,
    category: 'web',
    tags: ['Cloudflare Workers', 'Edge', 'Performance', 'Angular'],
    overview:
      'Speedo is a performance-first web experience deployed on Cloudflare Workers. It demonstrates how a lean frontend plus edge hosting can feel instant without a heavy traditional server stack.',
    role: 'Designed and built the app end-to-end, including edge deployment and performance-minded UI choices.',
    features: [
      'Lightweight UI focused on fast first paint',
      'Edge deployment via Cloudflare Workers',
      'Smooth interactions with minimal client weight',
    ],
    highlights: [
      'Near-instant load times from the edge network',
      'Practical demo of Cloudflare Workers static/SPA hosting',
      'Performance treated as a first-class product feature',
    ],
    stack: ['Angular', 'TypeScript', 'Cloudflare Workers', 'SCSS'],
    gallery: [],
  },
  {
    title: 'ShopForge',
    slug: 'shopforge',
    link: 'https://bitbucket.org/tasks2003/shop-forge',
    desc: 'A secure e-commerce backend built on Express 5, with JWT authentication, refresh-token rotation, OTP email verification and Stripe payments, backed by tested cart logic.',
    image: '',
    featured: true,
    category: 'backend',
    tags: ['Express', 'JWT', 'Stripe', 'Security', 'OTP'],
    repo: 'https://bitbucket.org/tasks2003/shop-forge',
    overview:
      'ShopForge is a hardened e-commerce API covering auth, cart, and payments. It prioritizes secure session handling, verified email flows, and reliable cart logic that can sit behind a real storefront.',
    role: 'Sole backend engineer — architecture, auth/security layers, Stripe integration, and cart test coverage.',
    features: [
      'JWT access tokens with refresh-token rotation',
      'OTP email verification for account safety',
      'Stripe payment integration',
      'Cart domain logic covered by tests',
    ],
    highlights: [
      'Security-first auth design (rotation + OTP) instead of bare JWT',
      'Express 5 foundation with clear modular boundaries',
      'Payment and cart paths designed for real storefront integration',
      'Public Bitbucket repo for review',
    ],
    stack: ['Express.js', 'Node.js', 'JWT & Refresh Tokens', 'Stripe', 'Zod Validation', 'Jest'],
    gallery: [],
  },
  {
    title: 'حلويات الريان',
    slug: 'rayan-sweets',
    link: 'https://play.google.com/store/apps/details?id=com.mdsoft.riansweets',
    desc: 'A sweets-shop app that brings the store to your phone: tempting product listings, easy ordering, and a clean, mouth-watering interface.',
    image: '',
    featured: false,
    category: 'mobile',
    tags: ['Ionic', 'E-commerce', 'Arabic UI'],
    overview:
      'Rayan Sweets is a storefront app for a sweets shop, with bilingual-friendly product listings and a clean ordering path from browse to checkout.',
    role: 'Built and polished the Ionic storefront experience as part of MDSoft e-commerce delivery.',
    features: [
      'Product listings tailored to a sweets catalogue',
      'Simple mobile ordering flow',
      'Clean visual hierarchy for appetite-driven shopping',
    ],
    highlights: [
      'Arabic product naming renders correctly with proper font support',
      'Part of a family of production Ionic e-commerce apps',
    ],
    stack: ['Ionic', 'Capacitor', 'Angular', 'TypeScript'],
    gallery: [],
  },
  {
    title: 'Abood Shopping (عبود شوبنك)',
    slug: 'abood-shopping',
    link: 'https://play.google.com/store/apps/details?id=com.mdsoft.aboodshoppingapp',
    desc: 'A complete mobile shopping experience, from browsing products to checkout, designed to be quick, intuitive, and reliable.',
    image: '',
    featured: false,
    category: 'mobile',
    tags: ['Ionic', 'E-commerce', 'Checkout'],
    overview:
      'Abood Shopping delivers a full browse-to-checkout mobile shopping loop with an emphasis on speed and reliability for everyday retail use.',
    role: 'Delivered core shopping flows and reusable UI pieces within the shared Ionic/Angular codebase.',
    features: [
      'End-to-end product browse and checkout',
      'Intuitive navigation for frequent shoppers',
      'Shared modular components across MDSoft apps',
    ],
    highlights: [
      'Production e-commerce delivery from a single Ionic codebase',
      'Consistent UX patterns reused across sibling store apps',
    ],
    stack: ['Ionic', 'Capacitor', 'Angular', 'TypeScript', 'RxJS'],
    gallery: [],
  },
  {
    title: 'Blossom Store',
    slug: 'blossom-store',
    link: 'https://play.google.com/store/apps/details?id=com.iraqsoft.blossom',
    desc: 'An elegant e-commerce app with a polished storefront, seamless product discovery, and a frictionless path from cart to order.',
    image: '',
    featured: false,
    category: 'mobile',
    tags: ['Ionic', 'E-commerce', 'Storefront'],
    overview:
      'Blossom Store focuses on polished discovery and a frictionless cart-to-order path for a refined retail brand experience.',
    role: 'Implemented storefront UX and order flows as part of the MDSoft mobile e-commerce suite.',
    features: [
      'Polished product discovery experience',
      'Seamless cart and order submission',
      'Responsive Ionic layouts',
    ],
    highlights: [
      'Storefront polish treated as a conversion feature',
      'Built alongside sibling apps for consistent architecture',
    ],
    stack: ['Ionic', 'Capacitor', 'Angular', 'TypeScript'],
    gallery: [],
  },
  {
    title: 'Tasky',
    slug: 'tasky',
    link: 'https://bitbucket.org/tasks2003/newtasky/src/master/',
    desc: 'A task manager that keeps your day organised: create, track, and complete tasks in a clean, distraction-free interface.',
    image: '',
    featured: false,
    category: 'web',
    tags: ['Productivity', 'Angular', 'CRUD'],
    repo: 'https://bitbucket.org/tasks2003/newtasky/src/master/',
    overview:
      'Tasky is a focused task manager with a distraction-free interface for creating, tracking, and completing work items.',
    role: 'Built the application as a personal productivity project covering UI and task state flows.',
    features: [
      'Create, update, and complete tasks',
      'Clean, low-noise interface',
      'Fast day-to-day task tracking',
    ],
    highlights: [
      'Emphasizes clarity over feature bloat',
      'Useful showcase of everyday CRUD UX craft',
    ],
    stack: ['Angular', 'TypeScript', 'SCSS'],
    gallery: [],
  },
  // E-Commerce REST API — commented until repo is confirmed/public
  // {
  //   title: 'E-Commerce REST API',
  //   slug: 'ecommerce-rest-api',
  //   link: 'https://bitbucket.org/tasks2003/nest_project_01',
  //   desc: 'A modular NestJS backend with 10+ feature modules...',
  //   image: '',
  //   featured: false,
  //   category: 'backend',
  // },
  {
    title: 'Recall AI API',
    slug: 'recall-ai',
    link: 'https://bitbucket.org/tasks2003/recall-ai',
    desc: 'An AI-powered API that turns images into text: upload up to three images per request and get cleanly formatted output from a Groq LLM, secured with JWT, rate limiting and Zod validation.',
    image: '',
    featured: false,
    category: 'backend',
    tags: ['AI', 'Groq', 'JWT', 'Zod', 'NestJS'],
    repo: 'https://bitbucket.org/tasks2003/recall-ai',
    overview:
      'Recall AI accepts up to three images per request and returns clean, formatted text via a Groq LLM, wrapped in JWT auth, rate limiting, and Zod validation.',
    role: 'Designed and implemented the API surface, security layer, and LLM request pipeline.',
    features: [
      'Multi-image upload (up to three per request)',
      'Groq LLM formatting pipeline',
      'JWT-secured endpoints',
      'Rate limiting and Zod validation',
    ],
    highlights: [
      'Practical AI feature wrapped in production-minded API security',
      'Clear validation boundaries before expensive LLM calls',
      'Public Bitbucket repo for review',
    ],
    stack: ['NestJS', 'Node.js', 'JWT & Refresh Tokens', 'Zod Validation', 'API Security (Helmet, CORS, Rate Limiting)'],
    gallery: [],
  },
];
