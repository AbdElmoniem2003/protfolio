import { Component, computed, input } from '@angular/core';
import { Project } from '../../../core/shared';

@Component({
  selector: 'app-project-actions',
  standalone: true,
  templateUrl: './project-actions.html',
  styleUrl: './project-actions.scss',
})
export class ProjectActions {
  readonly project = input.required<Project>();
  /** Visual tone for the live/store button when present. */
  readonly liveTone = input<'primary' | 'ghost' | 'soft'>('primary');

  readonly liveUrl = computed(() => {
    const link = this.project().link?.trim() || '';
    const repo = this.project().repo?.trim() || '';
    if (!link || (repo && link === repo)) return '';
    return link;
  });

  readonly repoUrl = computed(() => this.project().repo?.trim() || '');

  readonly liveLabel = computed(() =>
    this.liveUrl().includes('play.google.com') ? 'View on Google Play' : 'Open live',
  );

  readonly liveClass = computed(() => `btn btn--${this.liveTone()}`);

  readonly repoClass = computed(() =>
    this.liveUrl() ? 'btn btn--ghost' : `btn btn--${this.liveTone()}`,
  );
}
