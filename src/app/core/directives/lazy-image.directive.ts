import {
  Directive,
  ElementRef,
  OnDestroy,
  PLATFORM_ID,
  effect,
  inject,
  input,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Directive({
  selector: 'img[appLazyImage]',
  standalone: true,
})
export class LazyImageDirective implements OnDestroy {
  readonly src = input.required<string>({ alias: 'appLazyImage' });

  private readonly el = inject(ElementRef<HTMLImageElement>);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private observer?: IntersectionObserver;
  /** Last URL applied to the <img>, so route reuse can detect changes. */
  private applied = '';

  constructor() {
    const img = this.el.nativeElement;
    img.loading = 'lazy';
    img.decoding = 'async';

    effect(() => {
      const next = this.src().trim();
      if (!next || next === this.applied) return;
      this.load(next);
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    this.observer = undefined;
  }

  private load(next: string): void {
    this.observer?.disconnect();
    this.observer = undefined;

    const img = this.el.nativeElement;

    // SSR / no IO: set immediately.
    if (!this.isBrowser || !('IntersectionObserver' in window)) {
      this.apply(next);
      return;
    }

    // Already painted once (e.g. next/prev project): swap src right away
    // so change detection updates the visible image.
    if (this.applied) {
      this.apply(next);
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        // Re-read signal in case it changed while waiting.
        const current = this.src().trim();
        if (current) this.apply(current);
        this.observer?.disconnect();
        this.observer = undefined;
      },
      { rootMargin: '120px' },
    );

    this.observer.observe(img);
  }

  private apply(next: string): void {
    const img = this.el.nativeElement;
    if (img.src && img.getAttribute('src') === next) {
      this.applied = next;
      return;
    }
    // Clear first so the browser does not keep showing the previous bitmap
    // while the next file is still loading.
    img.removeAttribute('src');
    img.src = next;
    this.applied = next;
  }
}
