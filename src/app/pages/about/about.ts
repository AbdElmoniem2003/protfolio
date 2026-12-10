import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PROFILE, SOCIAL_LINKS } from '../../core/shared';
import { SITE_NAME } from '../../core/config/site';
import { SeoService } from '../../core/services/seo.service';
import { RevealDirective } from '../../core/directives/reveal.directive';
import { AvatarInitials } from '../../shared/components/avatar-initials/avatar-initials';
import { CvDownloads } from '../../shared/components/cv-downloads/cv-downloads';

@Component({
  selector: 'app-about-page',
  standalone: true,
  imports: [RouterLink, RevealDirective, AvatarInitials, CvDownloads],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class AboutPage implements OnInit {
  private readonly seo = inject(SeoService);

  readonly profile = PROFILE;
  readonly socials = SOCIAL_LINKS;

  ngOnInit(): void {
    this.seo.set({
      title: `About — ${SITE_NAME}`,
      description:
        'About Abdelmoniem Ibrahim — full-stack developer focused on Angular, Ionic and NestJS, shipping maintainable mobile apps and secure APIs.',
      path: '/about',
    });
  }
}
