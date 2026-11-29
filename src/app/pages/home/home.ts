import {
  Component,
  DestroyRef,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
  computed,
  inject,
  signal,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import {
  CV_URL,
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
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit, OnDestroy {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);
  private readonly seo = inject(SeoService);

  readonly profile = PROFILE;
  readonly cvUrl = CV_URL;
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

  readonly activeIndex = signal(0);
  readonly typedRole = signal(this.profile.roles[0]);
  private roleIndex = 0;
  private slideTimer?: ReturnType<typeof setInterval>;
  private typeTimeouts: ReturnType<typeof setTimeout>[] = [];
  private paused = false;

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

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduceMotion) {
      this.cycleRoles();
      this.startAutoplay();
    }

    this.destroyRef.onDestroy(() => {
      clearInterval(this.slideTimer);
      this.typeTimeouts.forEach(clearTimeout);
    });
  }

  ngOnDestroy(): void {
    this.seo.clearPersonJsonLd();
  }

  private socialsForSchema(): string[] {
    return SOCIAL_LINKS.filter((link) =>
      ['LinkedIn', 'GitHub', 'Bitbucket'].includes(link.label),
    ).map((link) => link.url);
  }

  goTo(index: number): void {
    const total = this.slides().length;
    this.activeIndex.set((index + total) % total);
    this.restartAutoplay();
  }

  next(): void {
    this.goTo(this.activeIndex() + 1);
  }

  prev(): void {
    this.goTo(this.activeIndex() - 1);
  }

  pause(): void {
    this.paused = true;
  }

  resume(): void {
    this.paused = false;
  }

  private startAutoplay(): void {
    clearInterval(this.slideTimer);
    this.slideTimer = setInterval(() => {
      if (!this.paused) this.next();
    }, 5200);
  }

  private restartAutoplay(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    this.startAutoplay();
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
