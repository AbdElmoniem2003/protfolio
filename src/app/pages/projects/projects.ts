import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PROJECTS, ProjectCategory } from '../../core/shared';
import { RevealDirective } from '../../core/directives/reveal.directive';
import { TiltDirective } from '../../core/directives/tilt.directive';
import { ImagePlaceholder } from '../../shared/components/image-placeholder/image-placeholder';

type Filter = 'all' | ProjectCategory;

@Component({
  selector: 'app-projects-page',
  standalone: true,
  imports: [RouterLink, RevealDirective, TiltDirective, ImagePlaceholder],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class ProjectsPage {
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

  setFilter(filter: Filter): void {
    this.selected.set(filter);
  }
}
