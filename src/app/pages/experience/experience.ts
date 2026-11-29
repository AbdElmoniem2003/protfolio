import { Component, OnInit, computed, inject } from '@angular/core';
import { EDUCATION, EXPERIENCE, LANGUAGES } from '../../core/shared';
import { SITE_NAME } from '../../core/config/site';
import { SeoService } from '../../core/services/seo.service';
import { UiService } from '../../core/services/ui.service';
import { RevealDirective } from '../../core/directives/reveal.directive';

@Component({
  selector: 'app-experience-page',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './experience.html',
  styleUrl: './experience.scss',
})
export class ExperiencePage implements OnInit {
  private readonly seo = inject(SeoService);
  readonly ui = inject(UiService);
  readonly experience = EXPERIENCE;
  readonly education = EDUCATION;
  readonly languages = LANGUAGES;

  readonly firstBullets = computed(() => {
    const bullets = this.experience[0]?.bullets ?? [];
    return this.ui.experienceExpanded() ? bullets : bullets.slice(0, 3);
  });

  readonly hasMore = (this.experience[0]?.bullets.length ?? 0) > 3;

  ngOnInit(): void {
    this.seo.set({
      title: `Experience — ${SITE_NAME}`,
      description:
        'Experience building Angular and Ionic e-commerce apps at MDSoft, with NestJS and Express APIs, JWT auth, and production-minded security.',
      path: '/experience',
    });
  }
}
