import {
  Directive,
  ElementRef,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
  inject,
  input,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Directive({
  selector: '[appCountUp]',
  standalone: true,
})
export class CountUpDirective implements OnInit, OnDestroy {
  readonly value = input.required<string>({ alias: 'appCountUp' });

  private readonly el = inject(ElementRef<HTMLElement>);
  private readonly platformId = inject(PLATFORM_ID);
  private observer?: IntersectionObserver;
  private raf = 0;

  ngOnInit(): void {
    const target = this.value();
    this.el.nativeElement.textContent = target;

    if (!isPlatformBrowser(this.platformId)) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const parsed = this.parse(target);
    if (!parsed) return;

    this.el.nativeElement.textContent = `0${parsed.suffix}`;

    this.observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          this.animate(parsed.number, parsed.suffix);
          this.observer?.disconnect();
        }
      },
      { threshold: 0.5 },
    );

    this.observer.observe(this.el.nativeElement);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    if (isPlatformBrowser(this.platformId) && this.raf) {
      cancelAnimationFrame(this.raf);
    }
  }

  private parse(raw: string): { number: number; suffix: string } | null {
    const match = raw.match(/^(\d+)(.*)$/);
    if (!match) return null;
    return { number: Number(match[1]), suffix: match[2] ?? '' };
  }

  private animate(target: number, suffix: string): void {
    const duration = 900;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);
      this.el.nativeElement.textContent = `${current}${suffix}`;
      if (progress < 1) this.raf = requestAnimationFrame(tick);
    };

    this.raf = requestAnimationFrame(tick);
  }
}
