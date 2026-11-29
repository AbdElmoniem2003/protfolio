import {
  Component,
  ElementRef,
  OnDestroy,
  OnInit,
  afterNextRender,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import {
  CONTACT_API_URL,
  SITE_NAME,
  TURNSTILE_SITE_KEY,
} from '../../core/config/site';
import { PROFILE, SOCIAL_LINKS } from '../../core/shared';
import { SeoService } from '../../core/services/seo.service';
import { RevealDirective } from '../../core/directives/reveal.directive';

type FormStatus = 'idle' | 'sending' | 'success' | 'error';

interface TurnstileApi {
  render(
    el: HTMLElement,
    options: {
      sitekey: string;
      callback?: (token: string) => void;
      'expired-callback'?: () => void;
      'error-callback'?: () => void;
      theme?: 'light' | 'dark' | 'auto';
    },
  ): string;
  reset(widgetId?: string): void;
  remove(widgetId?: string): void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TURNSTILE_SCRIPT = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

@Component({
  selector: 'app-contact-page',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class ContactPage implements OnInit, OnDestroy {
  private readonly seo = inject(SeoService);
  private readonly turnstileHost = viewChild<ElementRef<HTMLDivElement>>('turnstileHost');

  readonly profile = PROFILE;
  readonly socials = SOCIAL_LINKS;
  readonly turnstileSiteKey = TURNSTILE_SITE_KEY;

  readonly name = signal('');
  readonly email = signal('');
  readonly message = signal('');
  readonly token = signal('');

  readonly nameError = signal('');
  readonly emailError = signal('');
  readonly messageError = signal('');
  readonly turnstileError = signal('');

  readonly status = signal<FormStatus>('idle');
  readonly serverError = signal('');

  private widgetId: string | null = null;
  private scriptEl: HTMLScriptElement | null = null;
  private destroyed = false;

  constructor() {
    afterNextRender(() => {
      void this.initTurnstile();
    });
  }

  ngOnInit(): void {
    this.seo.set({
      title: `Contact — ${SITE_NAME}`,
      description:
        'Contact Abdelmoniem Ibrahim about Angular, Ionic or NestJS roles. Use the form, email or LinkedIn — currently open to full-stack work.',
      path: '/contact',
    });
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    this.teardownTurnstile();
  }

  onNameInput(event: Event): void {
    this.name.set((event.target as HTMLInputElement).value);
    this.nameError.set('');
  }

  onEmailInput(event: Event): void {
    this.email.set((event.target as HTMLInputElement).value);
    this.emailError.set('');
  }

  onMessageInput(event: Event): void {
    this.message.set((event.target as HTMLTextAreaElement).value);
    this.messageError.set('');
  }

  async submit(event: Event): Promise<void> {
    event.preventDefault();
    if (this.status() === 'sending') return;

    this.serverError.set('');
    this.status.set('idle');

    if (!this.validate()) {
      this.resetTurnstile();
      return;
    }

    const token = this.token().trim();
    if (!token) {
      this.turnstileError.set('Please complete the verification challenge.');
      this.resetTurnstile();
      return;
    }

    this.status.set('sending');

    try {
      const res = await fetch(CONTACT_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: this.name().trim(),
          email: this.email().trim(),
          message: this.message().trim(),
          token,
        }),
      });

      let data: { ok?: boolean; error?: string } = {};
      try {
        data = (await res.json()) as { ok?: boolean; error?: string };
      } catch {
        data = {};
      }

      if (!res.ok || !data.ok) {
        this.status.set('error');
        this.serverError.set(data.error || 'Something went wrong. Please try again.');
        this.resetTurnstile();
        return;
      }

      this.name.set('');
      this.email.set('');
      this.message.set('');
      this.token.set('');
      this.nameError.set('');
      this.emailError.set('');
      this.messageError.set('');
      this.turnstileError.set('');
      this.serverError.set('');
      this.status.set('success');
      this.resetTurnstile();
    } catch {
      this.status.set('error');
      this.serverError.set('Network error. Check your connection and try again.');
      this.resetTurnstile();
    }
  }

  private validate(): boolean {
    let ok = true;

    const name = this.name().trim();
    if (name.length < 2 || name.length > 80) {
      this.nameError.set('Name must be between 2 and 80 characters.');
      ok = false;
    } else {
      this.nameError.set('');
    }

    const email = this.email().trim();
    if (!EMAIL_RE.test(email)) {
      this.emailError.set('Enter a valid email address.');
      ok = false;
    } else {
      this.emailError.set('');
    }

    const message = this.message().trim();
    if (message.length < 10 || message.length > 2000) {
      this.messageError.set('Message must be between 10 and 2000 characters.');
      ok = false;
    } else {
      this.messageError.set('');
    }

    return ok;
  }

  private async initTurnstile(): Promise<void> {
    if (this.destroyed) return;
    if (!TURNSTILE_SITE_KEY || TURNSTILE_SITE_KEY.startsWith('PASTE_')) {
      this.turnstileError.set('Turnstile is not configured yet.');
      return;
    }

    try {
      await this.loadTurnstileScript();
      if (this.destroyed || !window.turnstile) return;

      const host = this.turnstileHost()?.nativeElement;
      if (!host) return;

      this.widgetId = window.turnstile.render(host, {
        sitekey: TURNSTILE_SITE_KEY,
        theme: 'auto',
        callback: (value) => {
          this.token.set(value);
          this.turnstileError.set('');
        },
        'expired-callback': () => {
          this.token.set('');
        },
        'error-callback': () => {
          this.token.set('');
          this.turnstileError.set('Verification failed to load. Please try again.');
        },
      });
    } catch {
      this.turnstileError.set('Could not load verification. Please refresh the page.');
    }
  }

  private loadTurnstileScript(): Promise<void> {
    return new Promise((resolve, reject) => {
      if (window.turnstile) {
        resolve();
        return;
      }

      const existing = document.querySelector<HTMLScriptElement>('script[data-app-turnstile]');
      if (existing) {
        existing.addEventListener('load', () => resolve(), { once: true });
        existing.addEventListener('error', () => reject(new Error('Turnstile script failed')), {
          once: true,
        });
        return;
      }

      const script = document.createElement('script');
      script.src = TURNSTILE_SCRIPT;
      script.async = true;
      script.defer = true;
      script.dataset['appTurnstile'] = 'true';
      script.addEventListener('load', () => resolve(), { once: true });
      script.addEventListener('error', () => reject(new Error('Turnstile script failed')), {
        once: true,
      });
      document.head.appendChild(script);
      this.scriptEl = script;
    });
  }

  private resetTurnstile(): void {
    this.token.set('');
    if (this.widgetId && window.turnstile) {
      window.turnstile.reset(this.widgetId);
    }
  }

  private teardownTurnstile(): void {
    if (this.widgetId && window.turnstile) {
      try {
        window.turnstile.remove(this.widgetId);
      } catch {
        // ignore
      }
    }
    this.widgetId = null;
    // Leave the shared script in place for soft navigations back to Contact.
    this.scriptEl = null;
  }
}
