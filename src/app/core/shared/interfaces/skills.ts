export type SkillCategory =
  | 'frontend'
  | 'backend'
  | 'mobile'
  | 'database'
  | 'devops'
  | 'tools'
  | 'concepts';

export type SkillStatus = 'proficient' | 'learning';

export type SkillLevel = 'beginner' | 'intermediate' | 'advanced';

export interface Skill {
  name: string;
  category: SkillCategory;
  icon: string; // Devicon class, empty if none
  abbr: string; // fallback shown when icon is empty
  status: SkillStatus;

  // ---- Added props ----
  desc: string; // one-line: what it is, in plain words
  useCase: string; // one-line: what you use it for
  level?: SkillLevel; // optional: your honest self-rating
  since?: number; // optional: year you started using it (e.g. 2022)
  projects?: string[]; // optional: project names where you used it (match your project titles)
  featured?: boolean; // optional: pin to the top / highlight in the UI
  url?: string; // optional: official docs or site
}

export const SKILL_CATEGORY_LABELS: Record<SkillCategory, string> = {
  frontend: 'Front-end',
  backend: 'Back-end',
  mobile: 'Mobile',
  database: 'Databases & caching',
  devops: 'DevOps',
  tools: 'Tools & testing',
  concepts: 'Concepts',
};

/*
 * Icon notes (checked against the devicons/devicon repository):
 * - Prefer ".colored" so Devicon brand hues show (global dark-theme fix for near-black logos
 *   lives in styles/_base.scss).
 * - Angular uses "devicon-angular-*" (the current logo). "devicon-angularjs-*" is the old AngularJS logo.
 * - No Devicon icon exists for: Prettier, Stripe, Zod, BullMQ, Cloudinary, State Management,
 *   API Security, CI/CD and the general concepts, so those use the `abbr` fallback.
 */
export const SKILLS: Skill[] = [
  // Front-end
  { name: 'Angular', category: 'frontend', icon: 'devicon-angular-plain colored angular-brand', abbr: 'NG', status: 'proficient',
    desc: 'TypeScript framework for building structured single-page applications.',
    useCase: 'Main framework for building web apps, from dashboards to storefronts.',
    projects: ['miswake', 'salati', 'rayan-sweets', 'abood-shopping', 'blossom-store', 'tasky'] },
  { name: 'Angular Material', category: 'frontend', icon: 'devicon-angularmaterial-plain colored', abbr: 'AM', status: 'proficient',
    desc: 'Official Angular UI component library based on Material Design.',
    useCase: 'Ready-made accessible components (tables, dialogs, forms) to ship UI faster.' },
  { name: 'TypeScript', category: 'frontend', icon: 'devicon-typescript-plain colored', abbr: 'TS', status: 'proficient',
    desc: 'JavaScript with static types.',
    useCase: 'Typed code on both front-end and back-end to catch bugs before runtime.',
    projects: ['miswake', 'salati', 'rayan-sweets', 'abood-shopping', 'blossom-store', 'tasky', 'recall-ai', 'ecommerce-rest-api'] },
  { name: 'JavaScript (ES6+)', category: 'frontend', icon: 'devicon-javascript-plain colored', abbr: 'JS', status: 'proficient',
    desc: 'The language of the web, using modern ES6+ syntax.',
    useCase: 'Core logic, async flows and DOM work underneath every framework I use.',
    projects: ['miswake', 'salati', 'shopforge', 'rayan-sweets', 'abood-shopping', 'blossom-store'] },
  { name: 'HTML5', category: 'frontend', icon: 'devicon-html5-plain colored', abbr: 'HTML', status: 'proficient',
    desc: 'Markup language that defines the structure of web pages.',
    useCase: 'Semantic, accessible page structure.' },
  { name: 'CSS3', category: 'frontend', icon: 'devicon-css3-plain colored', abbr: 'CSS', status: 'proficient',
    desc: 'Styling language for layout, color and motion.',
    useCase: 'Responsive layouts with Flexbox and Grid, theming and animations.' },
  { name: 'SCSS', category: 'frontend', icon: 'devicon-sass-original colored', abbr: 'SCSS', status: 'proficient',
    desc: 'CSS preprocessor with variables, nesting and mixins.',
    useCase: 'Organised, reusable styles and design tokens across components.',
    projects: ['miswake', 'salati', 'rayan-sweets', 'abood-shopping', 'blossom-store', 'tasky'] },
  { name: 'Bootstrap', category: 'frontend', icon: 'devicon-bootstrap-plain colored', abbr: 'BS', status: 'proficient',
    desc: 'CSS framework with a responsive grid and prebuilt components.',
    useCase: 'Quick responsive layouts when a full custom design is not needed.' },
  { name: 'RxJS', category: 'frontend', icon: 'devicon-rxjs-plain colored', abbr: 'RX', status: 'proficient',
    desc: 'Library for reactive programming with observables.',
    useCase: 'Handling HTTP calls, search inputs and real-time streams in Angular.',
    projects: ['miswake', 'salati', 'rayan-sweets', 'abood-shopping', 'blossom-store', 'tasky'] },
  { name: 'Angular Signals', category: 'frontend', icon: 'devicon-angular-plain colored angular-minor', abbr: 'SIG', status: 'proficient',
    desc: 'Angular reactive primitive for fine-grained state and change detection.',
    useCase: 'Local and shared component state without extra libraries.',
    projects: ['miswake', 'salati', 'rayan-sweets', 'abood-shopping', 'blossom-store'] },
  { name: 'State Management', category: 'frontend', icon: '', abbr: 'SM', status: 'proficient',
    desc: 'Patterns for keeping app data predictable and shared across components.',
    useCase: 'Structuring shared state with services and Signals.' },
  { name: 'Reactive Forms', category: 'frontend', icon: 'devicon-angular-plain colored angular-minor', abbr: 'RF', status: 'proficient',
    desc: 'Angular model-driven approach to building and validating forms.',
    useCase: 'Complex forms with custom validators and dynamic fields.',
    projects: ['miswake', 'salati', 'rayan-sweets', 'abood-shopping', 'blossom-store'] },
  { name: 'Signal Forms', category: 'frontend', icon: 'devicon-angular-plain colored angular-minor', abbr: 'SF', status: 'proficient',
    desc: 'Newer Angular forms API built on top of Signals.',
    useCase: 'Signal-based form state and validation in newer Angular code.' },
  { name: 'HTTP Interceptors', category: 'frontend', icon: 'devicon-angular-plain colored angular-minor', abbr: 'INT', status: 'proficient',
    desc: 'Angular hooks that sit between the app and every HTTP request.',
    useCase: 'Attaching auth tokens, refreshing them and handling errors in one place.',
    projects: ['miswake', 'salati', 'rayan-sweets', 'abood-shopping', 'blossom-store', 'tasky'] },

  // Mobile
  { name: 'Ionic', category: 'mobile', icon: 'devicon-ionic-original colored', abbr: 'ION', status: 'proficient',
    desc: 'Framework for building cross-platform mobile apps with web technologies.',
    useCase: 'Shipping Android and iOS apps from a single Angular codebase.',
    projects: ['miswake', 'salati', 'rayan-sweets', 'abood-shopping', 'blossom-store', 'tasky'] },
  { name: 'Capacitor', category: 'mobile', icon: 'devicon-capacitor-plain colored', abbr: 'CAP', status: 'proficient',
    desc: 'Native runtime that wraps web apps and exposes device APIs.',
    useCase: 'Accessing camera, storage and other native features from the web app.',
    projects: ['miswake', 'salati', 'rayan-sweets', 'abood-shopping', 'blossom-store', 'tasky'] },
  { name: 'Push & Local Notifications', category: 'mobile', icon: 'devicon-capacitor-plain colored', abbr: 'PN', status: 'proficient',
    desc: 'Messages delivered to the device from a server or scheduled locally.',
    useCase: 'Re-engaging users and sending reminders in mobile apps.',
    projects: ['miswake', 'salati', 'rayan-sweets', 'abood-shopping', 'blossom-store', 'tasky'] },

  // Back-end
  { name: 'Node.js', category: 'backend', icon: 'devicon-nodejs-plain colored', abbr: 'NODE', status: 'proficient',
    desc: 'JavaScript runtime for running server-side code.',
    useCase: 'Runtime for APIs, background jobs and tooling.',
    projects: ['shopforge', 'recall-ai', 'ecommerce-rest-api'] },
  { name: 'NestJS', category: 'backend', icon: 'devicon-nestjs-original colored', abbr: 'NEST', status: 'proficient',
    desc: 'Opinionated Node.js framework with modules, DI and decorators.',
    useCase: 'Building structured, scalable REST APIs.',
    projects: ['recall-ai', 'ecommerce-rest-api'] },
  { name: 'Express.js', category: 'backend', icon: 'devicon-express-original colored', abbr: 'EXP', status: 'proficient',
    desc: 'Minimal and flexible web framework for Node.js.',
    useCase: 'Lightweight APIs and middleware-based services.',
    projects: ['shopforge'] },
  { name: 'RESTful APIs', category: 'backend', icon: 'devicon-swagger-plain colored', abbr: 'API', status: 'proficient',
    desc: 'Resource-based HTTP API design with standard methods and status codes.',
    useCase: 'Designing and documenting the APIs that web and mobile clients consume.',
    projects: ['miswake', 'salati', 'shopforge', 'rayan-sweets', 'abood-shopping', 'blossom-store', 'recall-ai', 'ecommerce-rest-api'] },
  { name: 'WebSockets / Socket.IO', category: 'backend', icon: 'devicon-socketio-original colored', abbr: 'WS', status: 'proficient',
    desc: 'Persistent two-way connection between client and server.',
    useCase: 'Real-time features such as live updates and notifications.',
    projects: ['ecommerce-rest-api'] },
  { name: 'JWT & Refresh Tokens', category: 'backend', icon: '', abbr: 'JWT', status: 'proficient',
    desc: 'Token-based authentication with short-lived access tokens and renewable refresh tokens.',
    useCase: 'Stateless login and secure session renewal.',
    projects: ['miswake', 'salati', 'shopforge', 'rayan-sweets', 'abood-shopping', 'blossom-store', 'tasky', 'recall-ai', 'ecommerce-rest-api'] },
  { name: 'BullMQ', category: 'backend', icon: '', abbr: 'BMQ', status: 'proficient',
    desc: 'Redis-backed job queue for Node.js.',
    useCase: 'Offloading slow work (emails, processing) to background jobs with retries.',
    projects: ['ecommerce-rest-api'] },
  { name: 'Zod Validation', category: 'backend', icon: '', abbr: 'ZOD', status: 'proficient',
    desc: 'TypeScript-first schema validation library.',
    useCase: 'Validating request bodies and inferring types from the same schema.',
    projects: ['shopforge', 'recall-ai', 'ecommerce-rest-api'] },
  { name: 'Stripe', category: 'backend', icon: '', abbr: 'STR', status: 'proficient',
    desc: 'Payments platform with APIs for checkout and webhooks.',
    useCase: 'Accepting online payments and handling payment events.',
    projects: ['shopforge'] },
  { name: 'Firebase', category: 'backend', icon: 'devicon-firebase-plain colored', abbr: 'FB', status: 'proficient',
    desc: 'Google platform offering auth, messaging and hosted services.',
    useCase: 'Push notifications and quick back-end services for apps.',
    projects: ['ecommerce-rest-api'] },
  { name: 'Cloudinary', category: 'backend', icon: '', abbr: 'CLD', status: 'proficient',
    desc: 'Cloud service for storing, transforming and delivering media.',
    useCase: 'Image uploads and optimised delivery.',
    projects: ['shopforge', 'recall-ai'] },
  { name: 'API Security (Helmet, CORS, Rate Limiting)', category: 'backend', icon: '', abbr: 'SEC', status: 'proficient',
    desc: 'Hardening practices that protect an API from common attacks and abuse.',
    useCase: 'Secure headers, controlled cross-origin access and throttled requests.',
    projects: ['shopforge', 'recall-ai', 'ecommerce-rest-api'] },

  // Databases & caching
  { name: 'MongoDB', category: 'database', icon: 'devicon-mongodb-plain colored', abbr: 'MDB', status: 'proficient',
    desc: 'Document-oriented NoSQL database.',
    useCase: 'Primary data store with flexible schemas and aggregation pipelines.',
    projects: ['shopforge', 'recall-ai', 'ecommerce-rest-api'] },
  { name: 'Mongoose', category: 'database', icon: 'devicon-mongoose-original colored', abbr: 'MGS', status: 'proficient',
    desc: 'Object modelling library for MongoDB in Node.js.',
    useCase: 'Schemas, validation and queries on top of MongoDB.',
    projects: ['shopforge', 'ecommerce-rest-api'] },
  { name: 'Redis', category: 'database', icon: 'devicon-redis-plain colored', abbr: 'RDS', status: 'proficient',
    desc: 'In-memory key-value store.',
    useCase: 'Caching and backing store for job queues.',
    projects: ['ecommerce-rest-api'] },

  // DevOps
  { name: 'Docker', category: 'devops', icon: 'devicon-docker-plain colored', abbr: 'DOC', status: 'learning',
    desc: 'Containers that package an app with its dependencies.',
    useCase: 'Reproducible environments for development and deployment.' },
  { name: 'CI/CD', category: 'devops', icon: '', abbr: 'CI/CD', status: 'learning',
    desc: 'Automated build, test and deploy pipelines.',
    useCase: 'Deploying on every push with GitHub Actions.' },
  { name: 'Cloudflare Workers', category: 'devops', icon: 'devicon-cloudflareworkers-plain colored', abbr: 'CF', status: 'proficient',
    desc: 'Serverless platform running code at the edge.',
    useCase: 'Hosting the prerendered portfolio and small serverless endpoints.',
    projects: ['salati'] },
  { name: 'Software Deployment', category: 'devops', icon: '', abbr: 'DEP', status: 'proficient',
    desc: 'Getting built software into production safely.',
    useCase: 'Releasing web, API and mobile builds to users.' },

  // Tools & testing
  { name: 'Git', category: 'tools', icon: 'devicon-git-plain colored', abbr: 'GIT', status: 'proficient',
    desc: 'Distributed version control system.',
    useCase: 'Branching, merging and tracking every change in a codebase.' },
  { name: 'GitHub', category: 'tools', icon: 'devicon-github-original colored', abbr: 'GH', status: 'proficient',
    desc: 'Git hosting with pull requests and automation.',
    useCase: 'Hosting code, reviews and GitHub Actions pipelines.' },
  { name: 'Bitbucket', category: 'tools', icon: 'devicon-bitbucket-original colored', abbr: 'BB', status: 'proficient',
    desc: 'Git hosting integrated with Atlassian tools.',
    useCase: 'Team repositories and code review at work.' },
  { name: 'Postman', category: 'tools', icon: 'devicon-postman-plain colored', abbr: 'PM', status: 'proficient',
    desc: 'API client for building, testing and documenting requests.',
    useCase: 'Testing endpoints and sharing request collections.' },
  { name: 'VS Code', category: 'tools', icon: 'devicon-vscode-plain colored', abbr: 'VSC', status: 'proficient',
    desc: 'Extensible code editor from Microsoft.',
    useCase: 'Daily editor with debugging and extensions.' },
  // { name: 'Jest', category: 'tools', icon: 'devicon-jest-plain colored', abbr: 'JEST', status: 'proficient' },
  // { name: 'Vitest', category: 'tools', icon: 'devicon-vitest-plain colored', abbr: 'VT', status: 'proficient' },
  // { name: 'ESLint', category: 'tools', icon: 'devicon-eslint-original colored', abbr: 'ESL', status: 'proficient' },
  { name: 'Prettier', category: 'tools', icon: '', abbr: 'PRT', status: 'proficient',
    desc: 'Opinionated code formatter.',
    useCase: 'Consistent formatting across the team with no style debates.' },

  // Concepts
  { name: 'OOP', category: 'concepts', icon: '', abbr: 'OOP', status: 'proficient',
    desc: 'Object-oriented programming: classes, encapsulation, inheritance, polymorphism.',
    useCase: 'Structuring services, models and reusable components.' },
  { name: 'MVC', category: 'concepts', icon: '', abbr: 'MVC', status: 'proficient',
    desc: 'Model-View-Controller architectural pattern.',
    useCase: 'Separating data, UI and logic in applications and APIs.' },
  { name: 'SDLC', category: 'concepts', icon: '', abbr: 'SDLC', status: 'proficient',
    desc: 'Software development life cycle, from requirements to maintenance.',
    useCase: 'Taking features from analysis through delivery.' },
  { name: 'Project Management', category: 'concepts', icon: '', abbr: 'PM', status: 'proficient',
    desc: 'Planning, tracking and delivering work to a deadline.',
    useCase: 'Breaking work into tasks and keeping delivery on track.' },
  { name: 'Business Analysis', category: 'concepts', icon: '', abbr: 'BA', status: 'proficient',
    desc: 'Turning business needs into clear technical requirements.',
    useCase: 'Gathering requirements before design and development.' },
  { name: 'Business Process Improvement', category: 'concepts', icon: '', abbr: 'BPI', status: 'proficient',
    desc: 'Finding and removing inefficiencies in how work gets done.',
    useCase: 'Automating manual workflows with software.' },
];