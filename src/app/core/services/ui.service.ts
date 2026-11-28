import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class UiService {
  readonly mobileMenuOpen = signal(false);
  readonly experienceExpanded = signal(false);

  openMenu(): void {
    this.mobileMenuOpen.set(true);
  }

  closeMenu(): void {
    this.mobileMenuOpen.set(false);
  }

  toggleMenu(): void {
    this.mobileMenuOpen.update((open) => !open);
  }

  toggleExperienceExpanded(): void {
    this.experienceExpanded.update((expanded) => !expanded);
  }
}
