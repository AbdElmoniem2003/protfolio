# Swiper.js Migration Plan for Home Hero Slider

## Current State Analysis

**Existing Implementation** (`src/app/pages/home/`):
- Manual CSS flexbox slider with `transform: translateX()` controlled by `activeIndex()` signal
- 3 slides: 1 intro + N featured projects (computed signal)
- Autoplay (5.2s) with Swiper's pauseOnMouseEnter; no manual pause/resume handlers
- Custom pagination dots with click-to-navigate
- Fade-like transition via CSS transform (not true fade)
- Tilt directive on folder cards, reveal animations

**Pain Points**:
- `.hero__track` has `width: 100%` breaking multi-slide layout
- No true fade/cross-fade effect
- Manual state management prone to bugs

---

## Target Swiper.js Configuration

| Feature | Implementation |
|---------|----------------|
| **Effect** | `fade` with `crossFade: true` for true cross-fade |
| **Autoplay** | 5200ms delay, `disableOnInteraction: false`, `pauseOnMouseEnter: true` |
| **Loop** | `loop: true` for infinite cycling |
| **Speed** | 600ms transition |
| **Navigation** | Custom arrow buttons (`.hero__arrow-prev` / `.hero__arrow-next`) via `navigation: { nextEl, prevEl }` |
| **Pagination** | **Custom light DOM** - keep `<div class="hero__dots">` with `@for` loop in template, sync active state via `slidechange` event handler (`onSlideChange()` sets `activeSlideIndex`), click handler calls `goToDot(i)` → `swiperInstance.slideTo(i)` |
| **Accessibility** | Full a11y config with screen reader messages; pagination bullets remain accessible `<button>` elements in light DOM |
| **Reduced Motion** | Respect `prefers-reduced-motion: reduce` (disable autoplay, instant transitions) |

---

## Migration Steps

### 1. Install Dependencies
```bash
npm install swiper@latest
```

### 2. Update `home.ts`
- Import Swiper core, modules (Autoplay, Navigation, Pagination, EffectFade), types
- Import Swiper CSS: `swiper/css`, `swiper/css/autoplay`, `swiper/css/navigation`, `swiper/css/pagination`, `swiper/css/effect-fade`
- Register Swiper custom elements: `import 'swiper/element'; register();` (in `ngOnInit` browser-only)
- Add `CUSTOM_ELEMENTS_SCHEMA` to component
- Define `swiperConfig: SwiperOptions` with all configuration
- Add `@ViewChild('swiperContainer')` for programmatic access to the Swiper instance; expose it as a public property (e.g., `swiperInstance`) for template bindings
- Remove manual state: `activeIndex`, `slideTimer`, `paused`, `goTo()`, `next()`, `prev()`, `startAutoplay()`, `restartAutoplay()`, `pause()`, `resume()`
- Keep: `slides` computed, `typedRole`, `cycleRoles()`

### 3. Update `home.html`
- Remove `(mouseenter)`, `(mouseleave)`, `(focusin)`, `(focusout)` bindings from the `<section class="hero">` tag (rely on Swiper's `pauseOnMouseEnter: true`)
- Replace `.hero__track` + `@for` with `<swiper-container #swiperContainer [config]="swiperConfig">`
- Replace `<article class="hero__slide">` with `<swiper-slide class="hero__slide">`
- Move arrow buttons and pagination dots **inside** `<swiper-container>` (required for Shadow DOM)
- Use `class="hero__arrow hero__arrow-prev"` and `class="hero__arrow hero__arrow-next"` for navigation selectors
- Keep `<div class="hero__dots" role="tablist">` in light DOM with `@for` loop:
  ```html
  <div class="hero__dots" role="tablist" aria-label="Hero slides">
    @for (slide of slides(); track slide; let i = $index) {
      <button
        type="button"
        class="hero__dot"
        role="tab"
        [class.is-active]="activeSlideIndex() === i"
        [attr.aria-selected]="activeSlideIndex() === i"
        [attr.aria-label]="'Go to slide ' + (i + 1)"
        (click)="goToDot(i)"
      ></button>
    }
  </div>
  ```
- Keep all slide content (folder, tilt, reveal) identical

### 4. Update `home.ts` - Pagination Sync Logic
- Expose a public `activeSlideIndex = signal(0)` on the component
- Expose the Swiper instance as a public property (e.g., `swiperInstance`) after initialization: set it from the `<swiper-container>` element's `swiper` property (via `@ViewChild('swiperContainer')` → `nativeElement.swiper`)
- In the template, bind `(slidechange)="onSlideChange()"` on the `<swiper-container>` element
- Implement `onSlideChange()` to read `this.swiperInstance?.realIndex ?? 0` and set `this.activeSlideIndex.set(idx)`
- Implement `goToDot(i: number)` to call `this.swiperInstance?.slideTo(i)`
- No `renderBullet` in Swiper config (pagination handled in template)

### 5. Update `home.scss`
- Remove `.hero__track`, `.hero__slide` flex styles
- Add `.hero__swiper { width: 100%; height: 100%; }`
- Add `.hero__slide { height: auto; }` (let content determine height)
- Update `.hero__controls` positioning (absolute bottom, centered)
- Style `.hero__dot` to match Swiper's `.swiper-pagination-bullet` classes
- Add `.swiper-pagination-bullet` / `.swiper-pagination-bullet-active` overrides for custom dot styling (fallback)
- Ensure arrows have `z-index` above slides

### 6. Handle SSR
- Wrap `register()` and Swiper initialization in `isPlatformBrowser()` check
- In `ngAfterViewInit`, initialize Swiper manually if web component hasn't auto-initialized
- Disable autoplay when `prefers-reduced-motion: reduce` matches

---

## File Changes Summary

| File | Change Type |
|------|-------------|
| `package.json` | Add `swiper` dependency |
| `home.ts` | Major rewrite - Swiper config, ViewChild, remove manual slider logic, add `slidechange` event handler for pagination sync |
| `home.html` | Replace track/slides with swiper-container/swiper-slide, move controls inside, keep custom pagination in light DOM with click handlers |
| `home.scss` | Remove flex track styles, add Swiper-specific styles |

---

## Validation Checklist

- [ ] Build succeeds (`npm run build`)
- [ ] All 3 slides visible and navigable
- [ ] Autoplay cycles every 5.2s
- [ ] Hover pauses autoplay (Swiper `pauseOnMouseEnter`)
- [ ] Arrow buttons navigate prev/next
- [ ] Pagination dots show active state (synced via `activeSlideIndex`), click navigates
- [ ] Fade cross-fade transition visible
- [ ] Loop works (last → first, first → last)
- [ ] Reduced motion: no autoplay, instant transitions
- [ ] Keyboard: Tab to arrows/dots, Enter/Space activates
- [ ] Screen reader: proper ARIA labels on pagination bullets (`aria-selected`, `aria-label`)
- [ ] SSR: no window/document errors during server render
- [ ] Existing tilt/reveal animations still work on slide content

---

## Risks & Mitigations

| Risk | Mitigation |
|------|------------|
| Swiper web components not registering in SSR | Call `register()` only in browser and initialize in `ngAfterViewInit` |
| Shadow DOM blocking external styles for arrows | Arrows use `navigation: { nextEl: '.hero__arrow-next', prevEl: '.hero__arrow-prev' }` - selectors must match elements inside Shadow DOM (buttons moved inside `<swiper-container>`) |
| Custom pagination bullets not clickable | Use light DOM buttons with `(click)="goToDot(i)"` - no Shadow DOM interference |
| Height collapse with fade effect | Set `.hero__swiper { height: auto; }` and `.hero__slide { height: auto; }` |
| Tilt directive broken inside Shadow DOM | Tilt directive runs on `.folder` (light DOM), unaffected |
| Pagination sync lag | Use `realIndex` (accounts for loop clones) and Angular change detection in `slidechange` handler |

---

## Rollout

1. Implement changes in feature branch
2. Test locally with `npm run start`
3. Verify all validation checklist items
4. Run full build + SSR prerender
5. Deploy to preview environment for final QA