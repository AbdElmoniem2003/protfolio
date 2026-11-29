export type SkillCategory =
  | 'frontend'
  | 'backend'
  | 'mobile'
  | 'database'
  | 'devops'
  | 'tools'
  | 'concepts';

export type SkillStatus = 'proficient' | 'learning';

export interface Skill {
  name: string;
  category: SkillCategory;
  icon: string; // Devicon class, empty if none
  abbr: string; // fallback shown when icon is empty
  status: SkillStatus;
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
 * - Classes WITHOUT "colored" take the surrounding text color, so they stay visible in
 *   both dark and light themes (used for brands whose own color is black, white or very dark).
 * - Angular uses "devicon-angular-*" (the current logo). "devicon-angularjs-*" is the old AngularJS logo.
 * - No Devicon icon exists for: Prettier, Stripe, Zod, BullMQ, Cloudinary, State Management,
 *   API Security, CI/CD and the general concepts, so those use the `abbr` fallback.
 */
export const SKILLS: Skill[] = [
  // Front-end
  { name: 'Angular', category: 'frontend', icon: 'devicon-angular-plain', abbr: 'NG', status: 'proficient' },
  { name: 'Angular Material', category: 'frontend', icon: 'devicon-angularmaterial-plain colored', abbr: 'AM', status: 'proficient' },
  { name: 'TypeScript', category: 'frontend', icon: 'devicon-typescript-plain colored', abbr: 'TS', status: 'proficient' },
  { name: 'JavaScript (ES6+)', category: 'frontend', icon: 'devicon-javascript-plain colored', abbr: 'JS', status: 'proficient' },
  { name: 'HTML5', category: 'frontend', icon: 'devicon-html5-plain colored', abbr: 'HTML', status: 'proficient' },
  { name: 'CSS3', category: 'frontend', icon: 'devicon-css3-plain colored', abbr: 'CSS', status: 'proficient' },
  { name: 'SCSS', category: 'frontend', icon: 'devicon-sass-original colored', abbr: 'SCSS', status: 'proficient' },
  { name: 'Bootstrap', category: 'frontend', icon: 'devicon-bootstrap-plain colored', abbr: 'BS', status: 'proficient' },
  { name: 'RxJS', category: 'frontend', icon: 'devicon-rxjs-plain colored', abbr: 'RX', status: 'proficient' },
  { name: 'Angular Signals', category: 'frontend', icon: 'devicon-angular-plain', abbr: 'SIG', status: 'proficient' },
  { name: 'State Management', category: 'frontend', icon: '', abbr: 'SM', status: 'proficient' },
  { name: 'Reactive Forms', category: 'frontend', icon: 'devicon-angular-plain', abbr: 'RF', status: 'proficient' },
  { name: 'Signal Forms', category: 'frontend', icon: 'devicon-angular-plain', abbr: 'SF', status: 'proficient' },
  { name: 'HTTP Interceptors', category: 'frontend', icon: 'devicon-angular-plain', abbr: 'INT', status: 'proficient' },

  // Mobile
  { name: 'Ionic', category: 'mobile', icon: 'devicon-ionic-original colored', abbr: 'ION', status: 'proficient' },
  { name: 'Capacitor', category: 'mobile', icon: 'devicon-capacitor-plain colored', abbr: 'CAP', status: 'proficient' },
  { name: 'Push & Local Notifications', category: 'mobile', icon: 'devicon-capacitor-plain colored', abbr: 'PN', status: 'proficient' },

  // Back-end
  { name: 'Node.js', category: 'backend', icon: 'devicon-nodejs-plain colored', abbr: 'NODE', status: 'proficient' },
  { name: 'NestJS', category: 'backend', icon: 'devicon-nestjs-original colored', abbr: 'NEST', status: 'proficient' },
  { name: 'Express.js', category: 'backend', icon: 'devicon-express-original', abbr: 'EXP', status: 'proficient' },
  { name: 'RESTful APIs', category: 'backend', icon: 'devicon-swagger-plain colored', abbr: 'API', status: 'proficient' },
  { name: 'WebSockets / Socket.IO', category: 'backend', icon: 'devicon-socketio-original', abbr: 'WS', status: 'proficient' },
  { name: 'JWT & Refresh Tokens', category: 'backend', icon: 'devicon-jwt-plain', abbr: 'JWT', status: 'proficient' },
  { name: 'BullMQ', category: 'backend', icon: '', abbr: 'BMQ', status: 'proficient' },
  { name: 'Zod Validation', category: 'backend', icon: '', abbr: 'ZOD', status: 'proficient' },
  { name: 'Stripe', category: 'backend', icon: '', abbr: 'STR', status: 'proficient' },
  { name: 'Firebase', category: 'backend', icon: 'devicon-firebase-plain colored', abbr: 'FB', status: 'proficient' },
  { name: 'Cloudinary', category: 'backend', icon: '', abbr: 'CLD', status: 'proficient' },
  { name: 'API Security (Helmet, CORS, Rate Limiting)', category: 'backend', icon: '', abbr: 'SEC', status: 'proficient' },

  // Databases & caching
  { name: 'MongoDB', category: 'database', icon: 'devicon-mongodb-plain colored', abbr: 'MDB', status: 'proficient' },
  { name: 'Mongoose', category: 'database', icon: 'devicon-mongoose-original', abbr: 'MGS', status: 'proficient' },
  { name: 'Redis', category: 'database', icon: 'devicon-redis-plain colored', abbr: 'RDS', status: 'proficient' },

  // DevOps
  { name: 'Docker', category: 'devops', icon: 'devicon-docker-plain colored', abbr: 'DOC', status: 'learning' },
  { name: 'CI/CD', category: 'devops', icon: '', abbr: 'CI/CD', status: 'learning' },
  { name: 'Cloudflare Workers', category: 'devops', icon: 'devicon-cloudflareworkers-plain colored', abbr: 'CF', status: 'proficient' },
  { name: 'Software Deployment', category: 'devops', icon: '', abbr: 'DEP', status: 'proficient' },

  // Tools & testing
  { name: 'Git', category: 'tools', icon: 'devicon-git-plain colored', abbr: 'GIT', status: 'proficient' },
  { name: 'GitHub', category: 'tools', icon: 'devicon-github-original', abbr: 'GH', status: 'proficient' },
  { name: 'Bitbucket', category: 'tools', icon: 'devicon-bitbucket-original colored', abbr: 'BB', status: 'proficient' },
  { name: 'Postman', category: 'tools', icon: 'devicon-postman-plain colored', abbr: 'PM', status: 'proficient' },
  { name: 'VS Code', category: 'tools', icon: 'devicon-vscode-plain colored', abbr: 'VSC', status: 'proficient' },
  // { name: 'Jest', category: 'tools', icon: 'devicon-jest-plain colored', abbr: 'JEST', status: 'proficient' },
  // { name: 'Vitest', category: 'tools', icon: 'devicon-vitest-plain colored', abbr: 'VT', status: 'proficient' },
  // { name: 'ESLint', category: 'tools', icon: 'devicon-eslint-original colored', abbr: 'ESL', status: 'proficient' },
  { name: 'Prettier', category: 'tools', icon: '', abbr: 'PRT', status: 'proficient' },

  // Concepts
  { name: 'OOP', category: 'concepts', icon: '', abbr: 'OOP', status: 'proficient' },
  { name: 'MVC', category: 'concepts', icon: '', abbr: 'MVC', status: 'proficient' },
  { name: 'SDLC', category: 'concepts', icon: '', abbr: 'SDLC', status: 'proficient' },
  { name: 'Project Management', category: 'concepts', icon: '', abbr: 'PM', status: 'proficient' },
  { name: 'Business Analysis', category: 'concepts', icon: '', abbr: 'BA', status: 'proficient' },
  { name: 'Business Process Improvement', category: 'concepts', icon: '', abbr: 'BPI', status: 'proficient' },
];