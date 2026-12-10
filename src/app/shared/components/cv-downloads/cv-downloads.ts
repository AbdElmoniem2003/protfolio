import { Component, computed, input } from '@angular/core';
import { CV_LINKS } from '../../../core/shared';

@Component({
  selector: 'app-cv-downloads',
  standalone: true,
  templateUrl: './cv-downloads.html',
  styleUrl: './cv-downloads.scss',
})
export class CvDownloads {
  /** Visual tone for both CV buttons. */
  readonly tone = input<'primary' | 'ghost' | 'soft'>('ghost');

  readonly links = CV_LINKS;

  readonly btnClass = computed(() => `btn btn--${this.tone()}`);
}
