import { DecimalPipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MenuController } from '../../../core/services/menu-controller.service';
import { ThemeService } from '../../../core/services/theme.service';
import { PROFILE } from '../../../core/shared';
import { SideMenu } from '../side-menu/side-menu';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, DecimalPipe, SideMenu],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  readonly theme = inject(ThemeService);
  readonly menu = inject(MenuController);
  readonly profile = PROFILE;
  readonly menuOpen = computed(() => this.menu.isOpen('main'));

  readonly links = [
    { label: 'Home', path: '/' },
    { label: 'Projects', path: '/projects' },
    { label: 'Skills', path: '/skills' },
    { label: 'Experience', path: '/experience' },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '/contact' },
  ];
}
