# Portfolio Plan: Abdelmoniem Ibrahim
 
Living document. The **Settled** section is the spec: do not change those decisions without asking the owner.
 
**Live site:** https://protfolio.abdelmoniem.workers.dev/ (Cloudflare Workers, prerendered Angular)
**Last verified:** Nov 29, 2026 (content, links and titles checked by fetching every route; visuals, performance and animations not yet verified)
 
## Handoff notes for Cursor
- Read **Settled** first: it defines the stack, routes, tokens, directives, state approach and content rules.
- Work through **To do** in priority order (P1, then P2, then P3). Tick the boxes as items are finished and move them into **Done**.
- Keep to the rules already agreed: custom SCSS components (no Ionic UI, no Angular Material), design values only through variables in `styles/_variables.scss` (no raw hex values in components), Signals in small services (no NgRx), RTL-ready logical properties, `prefers-reduced-motion` respected, no animation library.
- Data lives in one holder file (`data/portfolio.data.ts`); change content there, not in templates.
## Done (deployed and checked on the live site)
- [x] Deployed to Cloudflare Workers; all routes prerendered to static HTML
- [x] Routes: `/`, `/projects`, `/projects/:slug`, `/about`, `/skills`, `/experience`, `/contact`
- [x] Navbar (with mobile copy), footer, "Skip to content" link, social links (LinkedIn, GitHub `AbdElmoniem2003`, Bitbucket, Email)
- [x] Home: hero ("Open to work" badge, location), stats strip, featured projects (Miswaky, Speedo, ShopForge), "More projects" row, skills teaser, experience teaser, contact call to action
- [x] `/projects`: grid with filter chips (All, Mobile apps, Backend APIs, Web), featured first; 8 projects listed
- [x] `/projects/:slug`: case-study template (Overview, My role, Key features, Tech stack, Technical highlights, Previous/Next); Miswaky, Speedo and ShopForge confirmed
- [x] `/skills`: grouped skills, "Currently learning" callout, Learning badges on Docker and CI/CD
- [x] `/experience`: MDSoft timeline with "Show more", education, languages
- [x] `/about`: personal story text and contact links
- [x] Per-route page titles on Home, Projects, Skills, Experience, About, Contact
- [x] Site-wide meta description and theme color
## To do
 
### P1: fix first (visible to recruiters)
- [x] **Download CV buttons have no link** (Home and About render as plain text). Add `cv.pdf` to `assets/` and give the buttons a real `href` with `download`. Acceptance: clicking downloads the PDF on desktop and mobile
- [x] **Replace visible placeholders**: "Photo" (hero), "Portrait" (About), "Screenshot 1" and "Screenshot 2" (case studies). Use the initials avatar (monogram "AI" in accent color) and hide the screenshot block when a project has no `gallery`
- [x] **Fix repo vs live buttons**: backend projects must show "View repository" only. Remove "Open live" on ShopForge (Home) and the duplicate "Live / store" button on its case study. Rule: show "Open live" only if the project has a live URL, show "Repository" only if it has `repo`
- [ ] **Add the missing E-Commerce REST API project** (NestJS, MongoDB, Redis, BullMQ, Socket.IO). Owner must first confirm which Bitbucket repo it is (`nest_project_01` is private) and make it public after checking history for secrets
- [ ] **Contact form**: replace the `mailto:` fallback with the agreed Worker endpoint (`worker/`): server-side validation, Cloudflare Turnstile check, email via Resend, secrets as Cloudflare secrets. Include success and error states
- [ ] **Owner task: align the CV with the site.** The site says 4 apps live on Google Play; the CV says one. Update whichever is wrong
### P2: SEO and sharing
- [x] Unique `meta description` per route (currently the same on every page)
- [x] Case-study pages need their own `<title>` and description (currently they use the generic Home title). Pattern: `{Project} — Abdelmoniem Ibrahim`, description from the project's `desc`
- [x] Verify or add `sitemap.xml` (all routes and every project slug), `robots.txt`, canonical URLs
- [x] Verify or add an Open Graph image plus `og:title`, `og:description`, `og:url`, and Twitter card tags; test the preview in WhatsApp and LinkedIn
- [ ] Verify the 404 page: unknown URL returns status 404 and links back home
### P3: content and polish
- [ ] Skills: add Jest, Vitest and ESLint to "Tools & testing"; keep "Signal Forms" only if the owner has used it; make skill chips consistent (icon or abbreviation, same layout)
- [ ] Add real project screenshots to `image` and `gallery`; add an architecture diagram for ShopForge and the E-Commerce API
- [ ] Verify each project description against the real app and refine
- [ ] Optional: the worker name has a typo (`protfolio`); consider renaming to `portfolio` or attaching a custom domain before putting the link on the CV
### Verification checklist (not yet done)
- [ ] Lighthouse or PageSpeed on Home, mobile and desktop (target 90+ for Performance, Accessibility, SEO)
- [ ] Real phone check: hamburger drawer, tap targets, typing effect, no horizontal scroll
- [ ] Theme toggle works and is remembered after reload; light theme contrast is readable
- [ ] Reduced-motion setting stops animations
- [ ] Click every external link (Play Store apps, Speedo, Bitbucket repos) and confirm no 404s
### Phase 8: deployment automation
- [ ] CI pipeline that builds, prerenders and deploys on every push (Cloudflare Workers Builds, GitHub Actions or Bitbucket Pipelines). Once working, update the Docker and CI/CD skills from `learning` to `proficient` and add a CV bullet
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
### Routes (agreed so far)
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
1. Hero: name, title, one-line value statement, "Open to work" badge, buttons (View projects, Download CV)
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
- `/about`: short personal story, what you care about (secure, maintainable systems), CV download button; story to be drafted from the owner's answers
- No professional photo: use an initials avatar or an illustration in the hero and About page
### State management (settled)
- Angular Signals inside small injectable services; no NgRx
- Static data (`PROJECTS`, `SKILLS`, etc.) is read directly from the holder file, no state needed
- Services: `ThemeService` (light/dark, persisted to `localStorage` via `effect()`), `UiService` (mobile menu, experience show-more), contact form state kept local to the component
- Project filter: a `signal()` for the selected category with a `computed()` for the filtered list
- All `localStorage` access wrapped in try/catch and SSR-safe
### Directives (settled)
All five are standalone custom directives:
- `appReveal`: fade and slide in on scroll via `IntersectionObserver`
- `appTilt`: subtle 3D tilt on project cards following the mouse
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
### Language (settled)
- Ships in English; SCSS is RTL-ready using logical properties (`margin-inline`, `padding-inline`, `inset-inline`, `text-align: start`)
- Adding Arabic later = translations plus a `dir="rtl"` switch, no layout rewrite
- Arabic content already in data (e.g. حلويات الريان) must render correctly with a font that supports Arabic
### Rendering, SEO and contact (settled)
- Prerender (SSG) at build time: static HTML for `/`, `/projects`, `/about`, `/skills`, `/experience`, `/contact` and every `/projects/:slug`, served by Cloudflare Workers static assets; no SSR server
- Contact form: Cloudflare Worker endpoint that validates input, checks Cloudflare Turnstile, and sends email through Resend
- Worker secrets (Resend key, Turnstile secret) stored as Cloudflare secrets, never in the repo
- SEO checklist: per-route title and meta description, Open Graph image for link previews, `sitemap.xml`, `robots.txt`, lazy images, Lighthouse check before launch
### Fonts (settled)
- IBM Plex Sans (body and headings), IBM Plex Sans Arabic (Arabic text), IBM Plex Mono (tags, code-like details, typing effect)
- Self-hosted (WOFF2, `font-display: swap`, only the weights actually used), exposed through `--font-heading`, `--font-body`, `--font-mono`
### Content decisions
- Projects: 6 original + E-Commerce REST API, ShopForge, Recall AI API
- Repo links: ShopForge (`bitbucket.org/tasks2003/shop-forge`) and Recall AI (`bitbucket.org/tasks2003/recall-ai`) are public
- Phone number is not published on the site
- Bilingual content (Arabic project names) must render correctly
## Build order (follow in sequence)
 
**Phase 0: Setup**
- New standalone Angular app with SCSS and static prerendering; Git repo; `wrangler.jsonc` with SPA fallback; empty Cloudflare project
**Phase 1: Foundation**
- `styles/_variables.scss` (grouped tokens, dark on `:root`, light under `[data-theme="light"]`), mixins, `_animations.scss`, global reset
- Self-host IBM Plex fonts; pin the Devicon version
- `data/portfolio.data.ts` with all interfaces and consts (add `slug`, `featured` and the optional case-study fields to `Project`)
- `ThemeService` and `UiService` (Signals)
**Phase 2: App shell**
- Routes (8, all lazy-loaded), router options (`anchorScrolling`, `scrollPositionRestoration`, `withViewTransitions()`), navbar with mobile drawer, footer, 404 page
**Phase 3: Shared building blocks**
- Directives: `appReveal`, `appTilt`, `appCountUp`, `appActiveSection`, `appLazyImage`
- Components: section heading, project card (featured and compact), skill chip, timeline item, stat, badge, button, avatar (initials)
 
**Phase 4: Home**
- Hero (typing effect, Open to work badge), stats, featured projects plus "More projects" row, skills teaser, experience teaser, contact call to action
**Phase 5: Pages**
- `/projects` with filter, `/projects/:slug` case-study template (empty sections hidden), `/skills`, `/experience`, `/about`
**Phase 6: Contact**
- `/contact` form, Cloudflare Worker (validation, Turnstile, Resend), secrets set in Cloudflare
**Phase 7: Polish and SEO**
- Per-route meta, Open Graph image, sitemap, robots.txt, accessibility pass (contrast, focus states, reduced motion), Lighthouse check
**Phase 8: Deploy**
- Deploy to Cloudflare Workers, attach a custom domain if wanted
- Automate with a CI pipeline (Cloudflare Workers Builds or a Bitbucket/GitHub pipeline) that builds, prerenders and deploys on every push; this is also a real portfolio exercise for CI/CD, so Docker and CI/CD can move from "learning" to "proficient" once done
## Suggested folder structure
```
src/
  app/
    core/        (services: theme, ui; router config)
    data/        (portfolio.data.ts)
    shared/      (components, directives)
    layout/      (navbar, footer)
    pages/       (home, projects, project-detail, skills, experience, about, contact, not-found)
  styles/        (_variables.scss, _mixins.scss, _animations.scss, global.scss)
  assets/        (fonts, cv.pdf, og-image)
worker/          (contact form Worker)
```
 