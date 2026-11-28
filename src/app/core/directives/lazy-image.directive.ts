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
  selector: 'img[appLazyImage]',
  standalone: true,
})
export class LazyImageDirective implements OnInit, OnDestroy {
  readonly src = input.required<string>({ alias: 'appLazyImage' });

  private readonly el = inject(ElementRef<HTMLImageElement>);
  private readonly platformId = inject(PLATFORM_ID);
  private observer?: IntersectionObserver;

  ngOnInit(): void {
    const img = this.el.nativeElement;
    img.loading = 'lazy';
    img.decoding = 'async';

    if (!isPlatformBrowser(this.platformId) || !('IntersectionObserver' in window)) {
      img.src = this.src();
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          img.src = this.src();
          this.observer?.disconnect();
        }
      },
      { rootMargin: '120px' },
    );

    this.observer.observe(img);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
