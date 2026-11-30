import { Component, computed, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { PROJECTS, SKILLS } from '../../core/shared';
import { SITE_NAME } from '../../core/config/site';
import { SeoService } from '../../core/services/seo.service';
import { RevealDirective } from '../../core/directives/reveal.directive';
import { ProjectActions } from '../../shared/components/project-actions/project-actions';
import { ImagePlaceholder } from '../../shared/components/image-placeholder/image-placeholder';

@Component({
  selector: 'app-project-detail-page',
  standalone: true,
  imports: [RouterLink, RevealDirective, ProjectActions, ImagePlaceholder],
  templateUrl: './project-detail.html',
  styleUrl: './project-detail.scss',
})
export class ProjectDetailPage {
  private readonly route = inject(ActivatedRoute);
  private readonly seo = inject(SeoService);
  private readonly slug = toSignal(this.route.paramMap.pipe(map((p) => p.get('slug') ?? '')), {
    initialValue: '',
  });

  readonly project = computed(() => PROJECTS.find((item) => item.slug === this.slug()) ?? null);

  constructor() {
    effect(() => {
      const project = this.project();
      const slug = this.slug();

      if (!project) {
        this.seo.set({
          title: `Project not found — ${SITE_NAME}`,
          description:
            'That case study was not found. Browse Angular, Ionic and NestJS projects on the portfolio instead.',
          path: slug ? `/projects/${slug}` : '/projects',
          robots: 'noindex, nofollow',
        });
        return;
      }

      this.seo.set({
        title: `${project.title} — ${SITE_NAME}`,
        description: this.seo.trimDescription(project.desc),
        path: `/projects/${project.slug}`,
        image: project.image || undefined,
      });
    });
  }

  readonly index = computed(() => PROJECTS.findIndex((item) => item.slug === this.slug()));

  readonly prev = computed(() => {
    const i = this.index();
    return i > 0 ? PROJECTS[i - 1] : null;
  });

  readonly next = computed(() => {
    const i = this.index();
    return i >= 0 && i < PROJECTS.length - 1 ? PROJECTS[i + 1] : null;
  });

  readonly stackSkills = computed(() => {
    const names = this.project()?.stack ?? [];
    return names.map((name) => SKILLS.find((skill) => skill.name === name) ?? {
      name,
      icon: '',
      abbr: name.slice(0, 3).toUpperCase(),
      category: 'tools' as const,
      status: 'proficient' as const,
    });
  });
}
