export type ProjectCategory = 'mobile' | 'backend' | 'web';

export interface Project {
  title: string;
  slug: string;
  /** Live demo or store URL. Omit for repo-only projects. */
  link?: string;
  desc: string;
  image: string;
  /** Devicon class used when `image` is empty (e.g. backend cards). */
  icon?: string;
  featured: boolean;
  category: ProjectCategory;
  tags?: string[];
  /** Public repository URL. */
  repo?: string;
  overview?: string;
  role?: string;
  features?: string[];
  highlights?: string[];
  stack?: string[];
  gallery?: string[];
}

/**
 * Features shared by the e-commerce apps built at MDSoft
 * (Salati, Miswake, Rayan Sweets, Abood Shopping, Blossom Store).
 * Each project adds its own items on top of these.
 */
const STORE_APP_FEATURES: string[] = [
  'Local cart state management for an instant, responsive cart',
  'Wish list (favorites) to save products for later',
  'Category filtering and browsing by brand',
  'Store branches support',
  'Order statuses, so customers can follow an order after placing it',
  'Image caching on the device for faster repeat visits and lower data use',
  'Native device features through Capacitor plugins: camera, geolocation, filesystem and push notifications',
];

/** Core tech shared by the MDSoft store apps. Each project adds its own on top. */
const STORE_APP_STACK: string[] = [
  'Angular',
  'Ionic',
  'Capacitor',
  'TypeScript',
  'JavaScript (ES6+)',
  // 'Zod Validation',
  'RxJS',
  'Angular Signals',
  'Reactive Forms',
  'HTTP Interceptors',
  'SCSS',
  'RESTful APIs',
  'JWT & Refresh Tokens Rotation',
  'Push & Local Notifications',
];

export const PROJECTS: Project[] = [
  {
    title: 'Miswake',
    slug: 'miswake',
    link: 'https://play.google.com/store/apps/details?id=iraqsoft.miswakegomla.app',
    desc: 'A wholesale e-commerce mobile app live on Google Play. Retailers browse by category and brand, build a cart, track order statuses, and get push notifications, all in a fast Ionic interface with cached images.',
    image: 'assets/images/projects/miswake/intro.png',
    featured: true,
    category: 'mobile',
    tags: ['Ionic', 'Capacitor', 'Angular', 'E-commerce', 'Play Store'],
    overview:
      'Miswake is a wholesale shopping app published on Google Play. It gives retailers a fast way to browse a large catalogue by category and brand, manage a cart, place orders, and follow their order statuses. It is built with Angular, Ionic and Capacitor, with native features such as push notifications and image caching.',
    role: 'Built the Angular and Ionic client at MDSoft: catalogue and filtering, cart and wish list, order flows, API integration, native plugin work, and the Play Store release build.',
    features: [
      ...STORE_APP_FEATURES,
      'Dynamic product filtering across a large catalogue',
      'Authentication and REST API integration with centralized error handling',
    ],
    highlights: [
      'Published and live on Google Play',
      'Image assets cached with Capacitor FileSystem and FileReader for better performance',
      'Reusable, feature-based architecture shared with the sibling store apps',
    ],
    stack: [...STORE_APP_STACK, 'Capacitor FileSystem'],
    gallery: [
      'assets/images/projects/miswake/1.png',
      'assets/images/projects/miswake/2.png',
      'assets/images/projects/miswake/3.png',
      'assets/images/projects/miswake/4.png',
    ],
  },
  {
    title: 'Salati',
    slug: 'salati',
    link: 'https://abdelmoniem-salati.vercel.app',
    desc: 'A full e-commerce app with category and brand filtering, a favorites list, branches, and order statuses. It also exists as a mobile app, and this live website version runs on Cloudflare Workers.',
    image: 'assets/images/projects/salati/intro.png',
    featured: true,
    category: 'web',
    tags: ['Angular', 'Ionic', 'Capacitor', 'E-commerce', 'Cloudflare Workers'],
    overview:
      'Salati is an e-commerce app with a full shopping flow: category and brand filtering, a favorites list, store branches, a local cart, and order statuses. It started as a mobile app using Capacitor plugins such as camera, geolocation, filesystem and push notifications, and it was deployed as a website on Cloudflare Workers so anyone can try it in a browser.',
    role: 'Designed and built the app: the shopping flows, local cart state, image caching, native plugin integration, and the deployment of the web version to Cloudflare Workers.',
    features: [...STORE_APP_FEATURES],
    highlights: [
      'One app that runs as a mobile app and as a website',
      'Web version deployed on Cloudflare Workers',
      'Local cart state and image caching keep the interface fast',
    ],
    stack: [...STORE_APP_STACK, 'Cloudflare Workers'],
    gallery: [
      'assets/images/projects/salati/1.png',
      'assets/images/projects/salati/2.png',
      'assets/images/projects/salati/3.png',
      'assets/images/projects/salati/4.png',
    ],
  },
  {
    title: 'E-Commerce REST API',
    slug: 'ecommerce-rest-api',
    desc: 'A modular NestJS backend with Redis caching, BullMQ queues and real-time admin updates over WebSockets, hardened with multi-tier rate limiting and Zod validation.',
    image: '',
    icon: 'devicon-nestjs-original colored',
    featured: true,
    category: 'backend',
    tags: ['NestJS', 'MongoDB', 'Redis', 'BullMQ', 'Socket.IO'],
    repo: 'https://bitbucket.org/tasks2003/nest_project_01',
    overview:
      'A modular e-commerce API built with NestJS on MongoDB. It is organised into feature modules for authentication, users, products, categories, brands, branches, orders, OTPs, images and notifications, with Redis caching, BullMQ background jobs and a WebSocket gateway for live admin updates.',
    role: 'Designed and built the API: the module structure, authentication, caching, background queues, the real-time gateway, and the validation and security layers.',
    features: [
      'Feature modules for auth, users, products, categories, brands, branches, orders, OTPs, images and notifications',
      'JWT authentication with refresh-token rotation and OTP verification',
      'Redis caching with configurable TTL',
      'BullMQ background queues for slow work',
      'WebSocket gateway (Socket.IO) for real-time admin updates',
      'Multi-tier rate limiting, Helmet, mongo-sanitize, payload limits and Zod validation',
      'Global exception filter for consistent error responses',
      'Firebase push notifications and transactional email',
    ],
    highlights: [
      'Caching and background queues keep slow work off the request path',
      'Real-time admin updates over a WebSocket gateway',
      'Layered API security: rate-limit tiers, Helmet, sanitization and schema validation',
    ],
    stack: [
      'NestJS',
      'Node.js',
      'TypeScript',
      'MongoDB',
      'Mongoose',
      'Redis',
      'BullMQ',
      'WebSockets / Socket.IO',
      'JWT & Refresh Tokens Rotation',
      'Zod Validation',
      'Firebase',
      'API Security (Helmet, CORS, Rate Limiting)',
      'RESTful APIs',
    ],
    gallery: [],
  },
  {
    title: 'ShopForge',
    slug: 'shopforge',
    desc: 'A secure e-commerce backend built on Express 5, with JWT authentication, refresh-token rotation, OTP email verification and Stripe payments, backed by tested cart logic.',
    image: '',
    // Product mark: commerce API surface (not the Express runtime)
    icon: 'devicon-swagger-plain colored',
    featured: true,
    category: 'backend',
    tags: ['Express', 'JWT', 'Stripe', 'Security', 'OTP'],
    repo: 'https://bitbucket.org/tasks2003/shop-forge',
    overview:
      'ShopForge is a hardened e-commerce API covering authentication, cart, and payments. It focuses on secure session handling, verified email flows, and reliable cart logic that can sit behind a real storefront.',
    role: 'Designed and built the API: the authentication and security layers, Stripe integration, cart logic and its tests.',
    features: [
      'JWT access tokens with refresh-token rotation',
      'OTP email verification for password reset flows',
      'Stripe payment integration',
      'Cart domain logic covered by tests',
      'Helmet, rate limiting, mongo-sanitize and XSS sanitizers',
      'Winston logging, plus Cloudinary and Sharp image handling',
    ],
    highlights: [
      'Security-first auth design (token rotation plus OTP) instead of bare JWT',
      'Express 5 foundation with clear modular boundaries',
      'Public Bitbucket repository for review',
    ],
    stack: [
      'Node.js',
      'Express.js',
      'JavaScript (ES6+)',
      // 'TypeScript',
      'Zod Validation',
      'MongoDB',
      'Mongoose',
      'JWT & Refresh Tokens Rotation',
      'Stripe',
      'Jest',
      'API Security (Helmet, CORS, Rate Limiting)',
      'Cloudinary',
      'Winston',
      'RESTful APIs',
    ],
    gallery: [],
  },
  {
    title: 'حلويات الريان',
    slug: 'rayan-sweets',
    link: 'https://play.google.com/store/apps/details?id=com.mdsoft.riansweets',
    desc: 'A sweets-shop e-commerce app on Google Play. Customers browse categories and brands, save favorites, order from their nearest branch, and follow order statuses, all in a clean mobile interface.',
    image: 'assets/images/projects/rayan-sweets/intro.png',
    featured: false,
    category: 'mobile',
    tags: ['Ionic', 'Capacitor', 'E-commerce', 'Play Store'],
    overview:
      'Rayan Sweets is a storefront app for a sweets shop, published on Google Play. It follows the same proven architecture as Salati, with category and brand filtering, a favorites list, store branches, a local cart, and order statuses.',
    role: 'Built the Angular and Ionic client at MDSoft, including the shopping flows, native plugin integration and the Play Store build.',
    features: [...STORE_APP_FEATURES],
    highlights: [
      'Published and live on Google Play',
      'Built on the same reusable architecture as the other MDSoft store apps',
    ],
    stack: [...STORE_APP_STACK],
    gallery: [
      'assets/images/projects/rayan-sweets/1.png',
      'assets/images/projects/rayan-sweets/2.png',
      'assets/images/projects/rayan-sweets/3.png',
      'assets/images/projects/rayan-sweets/4.png',
    ],
  },
  {
    title: 'Abood Shopping (عبود شوبنك)',
    slug: 'abood-shopping',
    link: 'https://play.google.com/store/apps/details?id=com.mdsoft.aboodshoppingapp',
    desc: 'A complete shopping app on Google Play, from browsing categories and brands to checkout. It includes a favorites list, branches, order statuses and push notifications.',
    image: 'assets/images/projects/abood-shopping/intro.png',
    featured: false,
    category: 'mobile',
    tags: ['Ionic', 'Capacitor', 'E-commerce', 'Play Store'],
    overview:
      'Abood Shopping is a mobile shopping app published on Google Play. It delivers the full loop from browsing and filtering to a cart, checkout, and order tracking, using the same architecture as the other MDSoft store apps.',
    role: 'Built the Angular and Ionic client at MDSoft, including the core shopping flows, reusable UI components and native plugin integration.',
    features: [...STORE_APP_FEATURES],
    highlights: [
      'Published and live on Google Play',
      'Consistent UX patterns reused across the MDSoft store apps',
    ],
    stack: [...STORE_APP_STACK],
    gallery: [
      'assets/images/projects/abood-shopping/1.png',
      'assets/images/projects/abood-shopping/2.png',
      'assets/images/projects/abood-shopping/3.png',
      'assets/images/projects/abood-shopping/4.png',
    ],
  },
  {
    title: 'Blossom Store',
    slug: 'blossom-store',
    link: 'https://play.google.com/store/apps/details?id=com.iraqsoft.blossom',
    desc: 'A polished e-commerce app on Google Play with category and brand filtering, a favorites list, store branches, and a smooth path from cart to order, with order statuses to follow along.',
    image: 'assets/images/projects/blossom-store/intro.png',
    featured: false,
    category: 'mobile',
    tags: ['Ionic', 'Capacitor', 'E-commerce', 'Play Store'],
    overview:
      'Blossom Store is a mobile storefront published on Google Play. It focuses on smooth product discovery and a clear path from cart to order, with order statuses so customers always know where their purchase stands.',
    role: 'Built the Angular and Ionic client at MDSoft, including the storefront experience, order flows and native plugin integration.',
    features: [...STORE_APP_FEATURES],
    highlights: [
      'Published and live on Google Play',
      'Built alongside the sibling apps on a shared, reusable architecture',
    ],
    stack: [...STORE_APP_STACK],
    gallery: [
      'assets/images/projects/blossom-store/1.png',
      'assets/images/projects/blossom-store/2.png',
      'assets/images/projects/blossom-store/3.png',
      'assets/images/projects/blossom-store/4.png',
    ],
  },
  {
    title: 'Tasky',
    slug: 'tasky',
    link:"https://abdelmoniem-tasky.vercel.app/start",
    desc: 'A mobile task manager with local reminders, phone-number validation by country code, QR scanning, sharing, PDF export, and Bluetooth thermal printing. A web version is planned.',
    image: 'assets/images/projects/tasky/intro.png',
    featured: false,
    category: 'mobile',
    tags: ['Ionic', 'Capacitor', 'Productivity', 'Notifications', 'Bluetooth'],
    repo: 'https://bitbucket.org/tasks2003/newtasky/src/master/',
    overview:
      'Tasky is a task manager built with Angular, Ionic and Capacitor. It goes beyond simple to-do lists by using native device features: scheduled local notifications, QR scanning, sharing, camera, clipboard, PDF export, and printing to Bluetooth thermal printers. A website version is planned as the next step.',
    role: 'Built the app end to end, including task flows, token rotation and centralized error handling, native plugin integration, and device printing.',
    features: [
      'Create, track and complete tasks in a clean, distraction-free interface',
      'Local notifications for scheduled reminders',
      'Phone number format validation based on the selected country code',
      'QR code reader and local notifications through Capawesome plugins',
      'Share, clipboard and camera access through Capacitor plugins',
      'PDF generation with pdfmake',
      'Edge-to-edge display support',
      'Bluetooth printing through a Cordova Bluetooth Serial plugin and a Capacitor thermal printer plugin',
    ],
    highlights: [
      'Wide range of native integrations in a single app',
      'Token rotation and centralized error handling with Angular HTTP Interceptors',
      'Web version planned next',
    ],
    stack: [
      'Angular',
      'Ionic',
      'Capacitor',
      'TypeScript',
      'RxJS',
      'HTTP Interceptors',
      'JWT & Refresh Tokens Rotation',
      'Push & Local Notifications',
      'Capawesome Plugins',
      'pdfmake',
      'Cordova Bluetooth Serial',
      'SCSS',
    ],
    gallery: [
      'assets/images/projects/tasky/1.png',
      'assets/images/projects/tasky/2.png',
      'assets/images/projects/tasky/3.png',
      'assets/images/projects/tasky/4.png',
      'assets/images/projects/tasky/5.png',
      'assets/images/projects/tasky/6.png',
    ],
  },
  {
    title: 'Recall AI API',
    slug: 'recall-ai',
    desc: 'An AI-powered API that turns images into text: upload up to three images per request and get cleanly formatted output from a Groq LLM, secured with JWT, rate limiting and Zod validation.',
    image: '',
    // Product mark: image→text / vision pipeline (not the NestJS framework)
    icon: 'devicon-opencv-plain colored',
    featured: false,
    category: 'backend',
    tags: ['AI', 'Groq', 'JWT', 'Zod', 'NestJS'],
    repo: 'https://bitbucket.org/tasks2003/recall-ai',
    overview:
      'Recall AI accepts up to three images per request and returns clean, formatted text through a Groq LLM, wrapped in JWT authentication, rate limiting, and Zod validation.',
    role: 'Designed and implemented the API surface, the security layer, and the LLM request pipeline.',
    features: [
      'Multi-image upload (up to three per request)',
      'Text extraction and formatting through the Groq SDK',
      'JWT-secured endpoints',
      'Rate limiting and Zod validation',
      'Image storage with Cloudinary',
    ],
    highlights: [
      'A practical AI feature wrapped in production-minded API security',
      'Validation happens before any expensive LLM call',
      'Public Bitbucket repository for review',
    ],
    stack: [
      'NestJS',
      'Node.js',
      'TypeScript',
      'MongoDB',
      'Groq SDK',
      'Cloudinary',
      'JWT & Refresh Tokens Rotation',
      'Zod Validation',
      'API Security (Helmet, CORS, Rate Limiting)',
      'RESTful APIs',
    ],
    gallery: [],
  },
];