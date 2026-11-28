import { Component, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PROFILE, SOCIAL_LINKS } from '../../core/shared';
import { RevealDirective } from '../../core/directives/reveal.directive';

@Component({
  selector: 'app-contact-page',
  standalone: true,
  imports: [FormsModule, RevealDirective],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class ContactPage {
  private readonly platformId = inject(PLATFORM_ID);

  readonly profile = PROFILE;
  readonly socials = SOCIAL_LINKS;

  readonly name = signal('');
  readonly email = signal('');
  readonly message = signal('');
  readonly submitted = signal(false);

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
