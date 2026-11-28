# Portfolio Plan: Abdelmoniem Ibrahim

Living document. Status: **ALL ITEMS SETTLED** — ready for implementation.

---

## Settled

### Stack and hosting
- Angular app (standalone components, lazy-loaded routes)
- Deployed on Cloudflare (Workers static assets)
- SPA fallback via `not_found_handling: "single-page-application"` in `wrangler.jsonc`

### Data layer
- One holder file: `src/app/data/portfolio.data.ts` containing interfaces and consts
- Interfaces: `Project`, `Skill` (with `SkillCategory`, `SkillStatus`), `Experience`, `Education`, `SocialLink`, `LanguageSkill`, `Stat`
- Consts: `PROJECTS`, `SKILLS`, `EXPERIENCE`, `EDUCATION`, `LANGUAGES`, `SOCIAL_LINKS`, `STATS`
- `Project` shape: `title`, `link`, `desc`, `image` (image empty for now)
- Skills use Devicon classes, with `abbr` as the fallback when no icon exists
- Docker and CI/CD are marked `status: 'learning'`; everything else is `'proficient'`

### Site structure
- Hybrid: a one-scroll Home page that contains all main sections, plus dedicated routes only where there is depth (projects list and project case-study pages)
- Reason: recruiters skim Home in ~30 seconds; backend projects have no live demo, so they need their own detail page for architecture and security decisions

### Routes (settled)
| Route | Purpose |
|---|---|
| `/` | Home: one-scroll overview with teaser sections |
| `/projects` | Full project grid with filter |
| `/projects/:slug` | Case-study page per project |
| `/about` | Own page (agreed) |
| `/skills` | Own page (agreed): full grouped skills grid with Learning badges |
| `/experience` | Own page (agreed): experience and education timelines |
| `/contact` | Own page (agreed) |
| `**` | 404 page |

- Home sections link out to the full pages instead of duplicating all content
- `Project` interface gains `slug`, plus optional `tags`, `category`, `repo`
- Router options: `anchorScrolling`, `scrollPositionRestoration`, navbar scroll offset
- Navbar: Home, Projects, Skills, Experience, About, Contact (hamburger drawer on mobile)
- Home shows short teasers for each page, each linking to its full route

### Home page (settled)
Section order:
1. Hero: name, title, one-line value statement, "Open to work" badge, image placeholder (to be replaced with real photo later), buttons (View projects, Download CV)
2. Stats strip: 2+ years, 4 e-commerce apps, 1 live on Google Play, 10+ API modules
3. Featured projects: **Miswaky, Speedo, ShopForge** as large cards, then a smaller "More projects" row for the rest (E-Commerce REST API, Recall AI API, Tasky, Rayan Sweets, Abood Shopping, Blossom Store) with less visual weight
4. Skills teaser: top 8 to 10 icons, link to `/skills`
5. Experience teaser: MDSoft role in two lines, link to `/experience`
6. Contact call to action: email and LinkedIn buttons
- Data change: add `featured: boolean` to `Project` so the UI can split big cards from the compact row

### Project detail page `/projects/:slug` (settled)
- One template, with optional data fields; any empty section is hidden (so small apps get short pages, ShopForge a detailed one)
- Sections in order: Header (title, summary, tags, live/store and repo buttons), Overview, My role, Key features, Tech stack (icons reused from skills data), Technical highlights (security and architecture for APIs, performance work for apps), Screenshots or architecture diagram, Next/previous project
- `Project` interface additions: `slug`, `featured`, optional `tags`, `category`, `repo`, `overview`, `role`, `features[]`, `highlights[]`, `stack[]`, `gallery[]`

### Other pages (settled)
- `/projects`: grid of all 9 projects, filter chips (All, Mobile apps, Backend APIs, Web), featured first
- `/skills`: grouped by category with icons or abbreviations, "Learning" badge on Docker and CI/CD, small "Currently learning" callout
- `/experience`: vertical timeline (MDSoft, then education), languages block; show top 3 bullets with a "Show more" toggle
- `/about`: short personal story framed around a **product-minded full-stack engineer** (end-to-end delivery from Play Store mobile apps to scalable, hardened REST APIs), what you care about (secure, maintainable systems), CV download button
- Profile visual: use a clean **image placeholder** in the hero and About page (easy drop-in replacement when a real photo is ready)

### State management (settled)
- Angular Signals inside small injectable services; no NgRx
- Static data (`PROJECTS`, `SKILLS`, etc.) is read directly from the holder file, no state needed
- Services: `ThemeService` (light/dark, persisted to `localStorage` via `effect()`), `UiService` (mobile menu, experience show-more), contact form state kept local to the component
- Project filter: a `signal()` for the selected category with a `computed()` for the filtered list
- All `localStorage` access wrapped in `try/catch` and SSR-safe

### Directives (settled)
All five are standalone custom directives:
- `appReveal`: fade and slide in on scroll via `IntersectionObserver`
- `appTilt`: subtle 3D tilt on project cards following the mouse (disabled on touch devices via `@media (hover: hover)` to protect mobile GPU performance)
- `appCountUp`: animates the stats numbers from 0 to their value
- `appActiveSection`: highlights the current section in the navbar while scrolling
- `appLazyImage`: loads images only when visible, with a placeholder
- Every directive respects `prefers-reduced-motion`
- Not included: parallax and cursor-follower effects (extra weight, little value for recruiters)

### Animations (settled)
- CSS-first, written in SCSS (owner's usual workflow): shared `_animations.scss` partial with keyframes, mixins and duration/easing variables
- Route changes: View Transitions API via `withViewTransitions()` on the Angular router; no animation library (no GSAP)
- Hero: staggered fade-in on load plus a typing effect cycling through roles (Angular Developer, NestJS Engineer, Ionic Developer)
- Cards and buttons: hover lift and press effect; theme switch: smooth color transition via CSS variables
- Skills icons pop in with a stagger and the experience timeline line draws on scroll, both using `appReveal`
- Timing: 200 to 400 ms, consistent easing; everything respects `prefers-reduced-motion`

### UI build approach (settled)
- Custom SCSS components, no Ionic UI components and no Angular Material (keeps the bundle small, full control over the look, no router-outlet conflict with View Transitions)
- Design tokens (colors, spacing, radii, type scale) as CSS variables, with SCSS mixins and partials
- Icons: Devicon for tech icons (pinned version); inline SVG for email and any other non-Devicon icons
- Ionic is showcased through the projects themselves (Play Store apps), not through the site's own UI

### Look and feel (settled)
- Dark theme loads by default, with a light theme toggle (choice remembered)
- Dark surface tone: **Neutral Charcoal** (`#0A0A0C` base, `#141417` elevated surfaces)
- Card & surface treatment: **Subtle glassmorphism** (`backdrop-filter: blur(8px–12px)` + translucent `1px` border)
- Accent color: teal / cyan
- Rule: every design value (colors, fonts, spacing, radius, shadow, motion) comes from SCSS or CSS variables with clear, role-based names; components never use raw values
- Recruiter-focused principles: proof in the first screen, easy to scan, feels fast, one accent and consistent spacing so it looks intentional

### Design tokens (settled)
- Role-based naming locked (describe purpose, not appearance): `--color-accent`, not `--color-teal`
- Groups: Surfaces, Text, Accent, Status, Type, Spacing, Shape (radius and shadow), Motion, Layout
- All groups live in one variables file (`styles/_variables.scss`), each group in its own clearly commented block so they are easy to find and edit
- Dark values on `:root`; light values override under `[data-theme="light"]`
- Light theme uses a darker teal than dark theme to keep contrast accessible; both checked against contrast ratios
- Scales (spacing, type) generated from SCSS maps and mixins

### Typography (settled)
- Primary UI & Headings: `Inter`
- Arabic Fallback: `Noto Sans Arabic` (ensures bilingual data like `حلويات الريان` and future RTL mode render cleanly)
- Code, Tags, Metrics & Slugs: `JetBrains Mono`
- CSS Variable Mapping (in `styles/_variables.scss`):
  - `--font-sans: 'Inter', 'Noto Sans Arabic', system-ui, -apple-system, sans-serif;`
  - `--font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, monospace;`
- Delivery: self-hosted variable `.woff2` via `@fontsource-variable/*` with `font-display: swap` (Arabic subsetted to avoid LCP bloat)

### Language (settled)
- Ships in English; SCSS is RTL-ready using logical properties (`margin-inline`, `padding-inline`, `inset-inline`, `text-align: start`)
- Adding Arabic later = translations plus a `dir="rtl"` switch, no layout rewrite
- Arabic content already in data (e.g. حلويات الريان) must render correctly with a font that supports Arabic

### Rendering, SEO and contact (settled)
- Prerender (SSG) at build time: static HTML for `/`, `/projects`, `/about`, `/skills`, `/experience`, `/contact` and every `/projects/:slug`, served by Cloudflare Workers static assets; no SSR server
- Contact form: Cloudflare Worker endpoint that validates input, checks Cloudflare Turnstile, and sends email through Resend
- Worker secrets (Resend key, Turnstile secret) stored as Cloudflare secrets, never in the repo
- SEO checklist: per-route title and meta description, Open Graph image for link previews, `sitemap.xml`, `robots.txt`, lazy images, Lighthouse check before launch

### Content decisions
- Projects: 6 original + E-Commerce REST API, ShopForge, Recall AI API
- Repo links: ShopForge (`bitbucket.org/tasks2003/shop-forge`) and Recall AI (`bitbucket.org/tasks2003/recall-ai`) are public
- Phone number is not published on the site
- Bilingual content (Arabic project names) must render correctly

---

## Open items (all settled)
1. ~~Exact route list~~ (settled: 8 routes, see above)
2. ~~Pages and their sections~~ (settled)
3. ~~State management~~ (settled)
4. ~~Directives~~ (settled)
5. ~~Animations~~ (settled)
6. ~~UI and visual direction~~ (settled: Neutral Charcoal, subtle glassmorphism, image placeholder, product-minded full-stack angle)
7. ~~Language switch~~ (settled: English now, RTL-ready)
8. ~~SEO, performance and deployment checklist~~ (settled)
9. ~~Fonts (typography) and final build order~~ (settled: Inter + Noto Sans Arabic + JetBrains Mono + 7-phase build order below)

---

## Final Build Order (Execution Plan)

1. **Phase 1 — Foundation, Fonts & Design Tokens**
   - Scaffold Angular standalone project with SCSS.
   - Install `@fontsource-variable/inter`, `@fontsource-variable/jetbrains-mono`, `@fontsource-variable/noto-sans-arabic`, and pinned Devicon.
   - Create `styles/_variables.scss` (all 9 token groups, Neutral Charcoal dark `:root`, light `[data-theme="light"]`, glassmorphism tokens, RTL logical helpers) and `styles/_animations.scss`.
2. **Phase 2 — Data Layer**
   - Build `src/app/data/portfolio.data.ts` with all TypeScript interfaces (`Project`, `Skill`, `Experience`, `Education`, `SocialLink`, `LanguageSkill`, `Stat`) and populate all 9 projects, skills, experience, education, languages, social links, and stats.
3. **Phase 3 — State Management (Signals)**
   - Implement `ThemeService` (dark default, light toggle, `effect()` + SSR-safe `try/catch` `localStorage`).
   - Implement `UiService` (mobile drawer signal, experience show-more signal).
4. **Phase 4 — Custom Directives**
   - Implement all 5 standalone directives: `appReveal`, `appTilt`, `appCountUp`, `appActiveSection`, `appLazyImage` — all respecting `prefers-reduced-motion`.
5. **Phase 5 — App Shell & Routing**
   - Configure `app.routes.ts` with 8 lazy-loaded routes, `withViewTransitions()`, `anchorScrolling`, and `scrollPositionRestoration`.
   - Build shared `Navbar` (desktop links + mobile drawer + theme toggle), `Footer`, and reusable `ImagePlaceholder` component.
6. **Phase 6 — Pages & Recruiter-Focused UI**
   - Build `Home` (6-section recruiter funnel + typing hero + featured vs. compact project rows).
   - Build `/projects` (category filter `signal()` + `computed()`), `/projects/:slug` (conditional case-study sections), `/skills`, `/experience`, `/about`, `/contact`, and `404`.
7. **Phase 7 — SSG Prerender, Contact Worker & Launch**
   - Configure Angular build-time prerendering for all static routes and every `/projects/:slug`.
   - Build Cloudflare Worker `/api/contact` endpoint (validation + Turnstile + Resend) and `wrangler.jsonc` with `not_found_handling: "single-page-application"`.
   - Add per-route SEO meta tags, OG image, `sitemap.xml`, `robots.txt`, and run Lighthouse audit.

---

## Still to fix before launch
- [ ] Confirm which Bitbucket repo is the E-Commerce REST API (`nest_project_01` is private)
- [ ] Make the chosen repo public and check history for secrets (`.env`, Stripe, Firebase, Groq keys)
- [ ] Add GitHub profile link (`AbdElmoniem2003`) to `SOCIAL_LINKS`
- [ ] Add project screenshots (the `image` field) and replace profile image placeholder when ready
- [ ] Verify project descriptions against the real apps