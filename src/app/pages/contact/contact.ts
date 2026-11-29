import { Component, OnInit, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PROFILE, SOCIAL_LINKS } from '../../core/shared';
import { SITE_NAME } from '../../core/config/site';
import { SeoService } from '../../core/services/seo.service';
import { RevealDirective } from '../../core/directives/reveal.directive';

@Component({
  selector: 'app-contact-page',
  standalone: true,
  imports: [FormsModule, RevealDirective],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class ContactPage implements OnInit {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly seo = inject(SeoService);

  readonly profile = PROFILE;
  readonly socials = SOCIAL_LINKS;

  readonly name = signal('');
  readonly email = signal('');
  readonly message = signal('');
  readonly submitted = signal(false);

  ngOnInit(): void {
    this.seo.set({
      title: `Contact — ${SITE_NAME}`,
      description:
        'Contact Abdelmoniem Ibrahim about Angular, Ionic or NestJS roles. Use the form, email or LinkedIn — currently open to full-stack work.',
      path: '/contact',
    });
  }

  submit(event: Event): void {
    event.preventDefault();
    if (!isPlatformBrowser(this.platformId)) return;

    const subject = encodeURIComponent(`Portfolio contact from ${this.name() || 'someone'}`);
    const body = encodeURIComponent(
      `Name: ${this.name()}\nEmail: ${this.email()}\n\n${this.message()}`,
    );

    window.location.href = `mailto:${this.profile.email}?subject=${subject}&body=${body}`;
    this.submitted.set(true);
  }
}
