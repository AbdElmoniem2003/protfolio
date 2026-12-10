import {
  Component,
  DestroyRef,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
  computed,
  inject,
  signal,
  ViewChild,
  AfterViewInit,
  CUSTOM_ELEMENTS_SCHEMA,
  ElementRef,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import {
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  Project,
  SKILLS,
  SOCIAL_LINKS,
  STATS,
} from '../../core/shared';
import { SITE_NAME, SITE_URL } from '../../core/config/site';
import { SeoService } from '../../core/services/seo.service';
import { RevealDirective } from '../../core/directives/reveal.directive';
import { TiltDirective } from '../../core/directives/tilt.directive';
import { CountUpDirective } from '../../core/directives/count-up.directive';
import { ImagePlaceholder } from '../../shared/components/image-placeholder/image-placeholder';
import { AvatarInitials } from '../../shared/components/avatar-initials/avatar-initials';
import { ProjectActions } from '../../shared/components/project-actions/project-actions';
import { CvDownloads } from '../../shared/components/cv-downloads/cv-downloads';
import { Swiper } from 'swiper';
import { Autoplay, Navigation } from 'swiper/modules';
import type { SwiperOptions } from 'swiper/types';
import 'swiper/css';
import 'swiper/css/autoplay';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { register } from 'swiper/element';

type HeroSlide = { kind: 'intro' } | { kind: 'project'; project: Project };

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    RouterLink,
    RevealDirective,
    TiltDirective,
    CountUpDirective,
    ImagePlaceholder,
    AvatarInitials,
    ProjectActions,
    CvDownloads,
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class Home implements OnInit, OnDestroy, AfterViewInit {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);
  private readonly seo = inject(SeoService);

  readonly profile = PROFILE;
  readonly stats = STATS;
  readonly experience = EXPERIENCE[0];
  readonly linkedIn = SOCIAL_LINKS.find((s) => s.label === 'LinkedIn')!;
  readonly email = SOCIAL_LINKS.find((s) => s.label === 'Email')!;

  readonly featured = PROJECTS.filter((p) => p.featured);
  readonly moreProjects = PROJECTS.filter((p) => !p.featured);
  readonly skillTeaser = SKILLS.filter((s) => s.icon).slice(0, 10);
  readonly careerStartYear = this.experience.start.replace(/\D/g, '') || '2024';

  readonly slides = computed<HeroSlide[]>(() => [
    { kind: 'intro' },
    ...this.featured.map((project) => ({ kind: 'project' as const, project })),
  ]);

  readonly typedRole = signal(this.profile.roles[0]);
  private roleIndex = 0;
  private typeTimeouts: ReturnType<typeof setTimeout>[] = [];

  @ViewChild('swiperContainer') swiperContainer?: ElementRef<HTMLElement>;
  swiperInstance?: Swiper;
  activeSlideIndex = signal(0);

  swiperConfig: SwiperOptions = {
    modules: [Autoplay, Navigation],
    slidesPerView: 'auto',
    centeredSlides: true,
    spaceBetween: 24,
    loop: true,
    speed: 600,
    autoplay: {
      delay: 5200,
      disableOnInteraction: false,
      pauseOnMouseEnter: true,
    },
    navigation: {
      nextEl: '.hero__arrow-next',
      prevEl: '.hero__arrow-prev',
    },
    a11y: {
      prevSlideMessage: 'Previous slide',
      nextSlideMessage: 'Next slide',
      firstSlideMessage: 'This is the first slide',
      lastSlideMessage: 'This is the last slide',
      paginationBulletMessage: 'Go to slide {{index}}',
    }, init: true
  };

  ngOnInit(): void {
    this.seo.set({
      title: `Home — ${SITE_NAME}`,
      description:
        'Portfolio of Abdelmoniem Ibrahim — Angular and Ionic apps on Google Play, plus secure NestJS and Express APIs. Open to full-stack roles.',
      path: '/',
    });

    this.seo.setPersonJsonLd({
      name: this.profile.name,
      jobTitle: 'Full-Stack Developer',
      url: SITE_URL,
      sameAs: this.socialsForSchema(),
    });

    if (!isPlatformBrowser(this.platformId)) return;

    register();

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduceMotion) {
      this.cycleRoles();
    }

    this.destroyRef.onDestroy(() => {
      this.typeTimeouts.forEach(clearTimeout);
    });
  }

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    if (this.swiperContainer) {
      const el = this.swiperContainer.nativeElement as unknown as HTMLElement & {
        swiper?: Swiper;
      };
      if (el.swiper) {
        this.swiperInstance = el.swiper;
      } else {
        this.swiperInstance = new Swiper(el, this.swiperConfig);
      }

      this.swiperInstance.on('slideChange', () => this.onSlideChange());
      this.onSlideChange();

      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduceMotion) {
        this.swiperInstance.params.autoplay = { enabled: false };
        this.swiperInstance.autoplay?.stop();
      }
    }
  }

  ngOnDestroy(): void {
    this.seo.clearPersonJsonLd();
  }

  onSlideChange(): void {
    if (this.swiperInstance) {
      this.activeSlideIndex.set(this.swiperInstance.realIndex);
    }
  }

  goToDot(i: number): void {
    this.swiperInstance?.slideToLoop(i);
  }

  private socialsForSchema(): string[] {
    return SOCIAL_LINKS.filter((link) =>
      ['LinkedIn', 'GitHub', 'Bitbucket'].includes(link.label),
    ).map((link) => link.url);
  }

  private cycleRoles(): void {
    const roles = this.profile.roles;
    const current = roles[this.roleIndex];
    this.typeText(current, () => {
      this.queue(1400, () => {
        this.deleteText(current, () => {
          this.roleIndex = (this.roleIndex + 1) % roles.length;
          this.queue(280, () => this.cycleRoles());
        });
      });
    });
  }

  private typeText(text: string, done: () => void, i = 0): void {
    this.typedRole.set(text.slice(0, i));
    if (i >= text.length) {
      done();
      return;
    }
    this.queue(70, () => this.typeText(text, done, i + 1));
  }

  private deleteText(text: string, done: () => void, i = text.length): void {
    this.typedRole.set(text.slice(0, i));
    if (i <= 0) {
      done();
      return;
    }
    this.queue(36, () => this.deleteText(text, done, i - 1));
  }

  private queue(ms: number, fn: () => void): void {
    this.typeTimeouts.push(setTimeout(fn, ms));
  }
}
