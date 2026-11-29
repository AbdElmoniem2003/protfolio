import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PROJECTS, ProjectCategory } from '../../core/shared';
import { SITE_NAME } from '../../core/config/site';
import { SeoService } from '../../core/services/seo.service';
import { RevealDirective } from '../../core/directives/reveal.directive';
import { TiltDirective } from '../../core/directives/tilt.directive';
import { ImagePlaceholder } from '../../shared/components/image-placeholder/image-placeholder';
import { ProjectActions } from '../../shared/components/project-actions/project-actions';

type Filter = 'all' | ProjectCategory;

@Component({
  selector: 'app-projects-page',
  standalone: true,
  imports: [RouterLink, RevealDirective, TiltDirective, ImagePlaceholder, ProjectActions],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class ProjectsPage implements OnInit {
  private readonly seo = inject(SeoService);

  readonly filters: { id: Filter; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'mobile', label: 'Mobile apps' },
    { id: 'backend', label: 'Backend APIs' },
    { id: 'web', label: 'Web' },
  ];

  readonly selected = signal<Filter>('all');

  readonly filtered = computed(() => {
    const filter = this.selected();
    const list =
      filter === 'all' ? PROJECTS : PROJECTS.filter((project) => project.category === filter);
    return [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
  });

  ngOnInit(): void {
    this.seo.set({
      title: `Projects — ${SITE_NAME}`,
      description:
        'Browse Angular, Ionic and NestJS projects — Play Store e-commerce apps, Cloudflare edge demos, and secure backend APIs with public repos.',
      path: '/projects',
    });
  }

  setFilter(filter: Filter): void {
    this.selected.set(filter);
  }
}
