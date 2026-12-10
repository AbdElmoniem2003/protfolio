import { Injectable, inject, signal } from '@angular/core';
import { MenuController } from './menu-controller.service';

@Injectable({ providedIn: 'root' })
export class UiService {
  private readonly menus = inject(MenuController);

  /** @deprecated Prefer MenuController — kept so existing calls keep working. */
  readonly mobileMenuOpen = this.menus.anyOpen;

  readonly experienceExpanded = signal(false);

  openMenu(): void {
    this.menus.open('main');
  }

  closeMenu(): void {
    this.menus.close('main');
  }

  toggleMenu(): void {
    this.menus.toggle('main');
  }

  toggleExperienceExpanded(): void {
    this.experienceExpanded.update((expanded) => !expanded);
  }
}
