import { Injectable, PLATFORM_ID, effect, inject, signal } from '@angular/core';
import { isPlatformBrowser, DOCUMENT } from '@angular/common';

export type ThemeMode = 'dark' | 'light';

const STORAGE_KEY = 'portfolio-theme';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly document = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(this.platformId);

  readonly theme = signal<ThemeMode>(this.readInitial());

  constructor() {
    effect(() => {
      const next = this.theme();
      if (!this.isBrowser) return;

      this.document.documentElement.setAttribute('data-theme', next);
      this.document.documentElement.style.colorScheme = next;

      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // ignore quota / private mode
      }
    });
  }

  toggle(): void {
    this.theme.update((current) => (current === 'dark' ? 'light' : 'dark'));
  }

  set(theme: ThemeMode): void {
    this.theme.set(theme);
  }

  private readInitial(): ThemeMode {
    if (!this.isBrowser) return 'light';

    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === 'light' || stored === 'dark') return stored;
    } catch {
      // ignore
    }

    return 'light';
  }
}
