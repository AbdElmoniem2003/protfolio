export interface Experience {
  role: string;
  company: string;
  location: string;
  start: string;
  end: string | 'Present';
  bullets: string[];
}

export interface Education {
  degree: string;
  school: string;
  faculty: string;
  expected: string;
}

export interface Certification {
  title: string;
  issuer: string;
  period: string;
  hours: number;
}

export interface SocialLink {
  label: string;
  url: string;
  icon: string;
}

export interface LanguageSkill {
  name: string;
  level: string;
}

export interface Stat {
  label: string;
  value: string;
}

export interface Profile {
  name: string;
  shortName: string;
  title: string;
  roles: string[];
  valueStatement: string;
  openToWork: boolean;
  email: string;
  location: string;
  cvUrl: string;
  /** Portrait photo under src/assets (served as /assets/...). */
  photo: string;
  about: string[];
}

export interface CvLink {
  label: string;
  /** Path of the PDF inside src/assets (the build copies it to /assets/...). */
  url: string;
  /** File name the visitor gets when downloading. */
  filename: string;
}

export const CV_LINKS: CvLink[] = [
  {
    label: 'Front-End CV',
    url: '/assets/ABDELMONIEM_IBRAHIM_Angular_Frontend_CV.pdf',
    filename: 'ABDELMONIEM_IBRAHIM_Angular_Frontend_CV.pdf',
  },
  {
    label: 'Back-End CV',
    url: '/assets/ABDELMONIEM_IBRAHIM_Backend_Engineer_CV.pdf',
    filename: 'ABDELMONIEM_IBRAHIM_Backend_Engineer_CV.pdf',
  },
];

/** @deprecated Prefer CV_LINKS — kept for PROFILE.cvUrl compatibility. */
export const CV_URL = CV_LINKS[0].url;

//   ###############################################################################

export const PROFILE: Profile = {
  name: 'Abdelmoniem Ibrahim',
  shortName: 'Abdelmoniem',
  title: 'Full-Stack Developer',
  roles: ['Angular & Node.js Engineer', 'NestJS Engineer', 'Ionic Developer'],
  valueStatement:
    'I ship end-to-end products — from Play Store mobile apps to secure, maintainable REST APIs.',
  openToWork: true,
  email: 'elmoniemabd0@gmail.com',
  location: 'Mit Ghamer, Egypt',
  cvUrl: CV_URL,
  photo: '/assets/images/Me.png',
  about: [
    'I am a product-minded full-stack engineer who cares about the whole path from idea to release. At MDSoft I build e-commerce experiences with Angular, Ionic and Capacitor, and the NestJS/Express APIs that keep them reliable in production.',
    'What I care about most is secure, maintainable systems: clear modules, hardened endpoints, thoughtful auth, and UIs that stay fast for real users. I like owning problems end-to-end — architecture, implementation, and the last mile of polish.',
    'I am currently open to work in full-stack and backend-focused roles, where I can keep shipping Angular and Ionic products alongside secure Node.js APIs.',
  ],
};

export const EXPERIENCE: Experience[] = [
  {
    role: 'Full-Stack Developer',
    company: 'MDSoft',
    location: 'Mansoura, Egypt',
    start: 'Jul 2024',
    end: 'Present',
    bullets: [
      'Built 4 e-commerce web and mobile applications with Angular, TypeScript, Ionic and Capacitor from a single codebase, delivering responsive interfaces across mobile, tablet and desktop.',
      'Developed reusable, modular UI components and feature-based architectures that keep large applications maintainable and easy to extend.',
      'Designed and built REST APIs with Node.js, NestJS and Express.js on MongoDB and Mongoose to power the front-end applications.',
      'Integrated APIs through Angular services, HTTP interceptors and RxJS, with JWT authentication, refresh-token rotation and centralized error handling.',
      'Hardened backend services with request validation, input sanitization, rate limiting and security headers against NoSQL injection, XSS and abuse.',
      'Tested features manually and debugged issues across the front-end and API layers to catch functional and user-flow bugs before release.',
      'Collaborated through Git-based workflows, pull requests, code reviews and feature integration.',
    ],
  },
];

export const EDUCATION: Education[] = [
  {
    degree: 'B.S. in Electronics & Communications Engineering',
    school: 'Zagazig University',
    faculty: 'Faculty of Engineering',
    expected: '2027',
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    title: 'Machine Learning',
    issuer: 'National Telecommunication Institute (NTI), ITIDA',
    period: 'Aug - Sep 2026',
    hours: 120,
  },
  {
    title: 'Web Designer',
    issuer: 'National Telecommunication Institute (NTI), ITIDA',
    period: 'Aug - Sep 2025',
    hours: 120,
  },
];

export const LANGUAGES: LanguageSkill[] = [
  { name: 'Arabic', level: 'Native' },
  { name: 'English', level: 'Intermediate (actively improving)' },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: 'LinkedIn',
    url: 'https://linkedin.com/in/abdelmoniem03',
    icon: 'devicon-linkedin-plain colored',
  },
  {
    label: 'GitHub',
    // Near-black brand mark; lightened under [data-theme='dark'] in _base.scss
    url: 'https://github.com/AbdElmoniem2003',
    icon: 'devicon-github-original colored',
  },
  {
    label: 'Bitbucket',
    url: 'https://bitbucket.org/tasks2003',
    icon: 'devicon-bitbucket-original colored',
  },
  {
    label: 'Email',
    url: 'mailto:elmoniemabd0@gmail.com',
    icon: '',
  },
];

export const STATS: Stat[] = [
  { label: 'Years of experience', value: '2+' },
  { label: 'E-commerce apps delivered', value: '4' },
  { label: 'Live on Google Play', value: '4' },
  { label: 'Backend API projects', value: '3' },
];
