import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { PROJECTS, SKILLS } from '../../core/shared';
import { RevealDirective } from '../../core/directives/reveal.directive';
import { ImagePlaceholder } from '../../shared/components/image-placeholder/image-placeholder';

@Component({
  selector: 'app-project-detail-page',
  standalone: true,
  imports: [RouterLink, RevealDirective, ImagePlaceholder],
  templateUrl: './project-detail.html',
  styleUrl: './project-detail.scss',
})
export class ProjectDetailPage {
  private readonly route = inject(ActivatedRoute);
  private readonly slug = toSignal(this.route.paramMap.pipe(map((p) => p.get('slug') ?? '')), {
    initialValue: '',
  });

  readonly project = computed(() => PROJECTS.find((item) => item.slug === this.slug()) ?? null);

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
