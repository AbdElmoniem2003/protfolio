import {
  Component,
  DestroyRef,
  ElementRef,
  PLATFORM_ID,
  afterRenderEffect,
  computed,
  effect,
  inject,
  input,
  output,
  viewChild,
} from '@angular/core';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import {
  PROJECTS,
  SKILL_CATEGORY_LABELS,
  Skill,
} from '../../../core/shared';

@Component({
  selector: 'app-skill-detail',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './skill-detail.html',
  styleUrl: './skill-detail.scss',
})
export class SkillDetail {
  readonly skill = input.required<Skill | null>();
  readonly closed = output<void>();

  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);
  private readonly isBrowser = isPlatformBrowser(this.platformId);
  private readonly dialogEl = viewChild<ElementRef<HTMLElement>>('dialog');

  readonly open = computed(() => !!this.skill());

  readonly categoryLabel = computed(() => {
    const skill = this.skill();
    return skill ? SKILL_CATEGORY_LABELS[skill.category] : '';
  });

  readonly projectLinks = computed(() => {
    const refs = this.skill()?.projects ?? [];
    return refs.map((ref) => {
      const match = PROJECTS.find(
        (project) => project.slug === ref || project.title === ref,
      );
      return match
        ? { name: match.title, slug: match.slug }
        : { name: ref, slug: null as string | null };
    });
  });

  constructor() {
    afterRenderEffect(() => {
      if (!this.isBrowser || !this.open()) return;
      const el = this.dialogEl()?.nativeElement;
      if (el && el.parentElement !== this.document.body) {
        this.document.body.appendChild(el);
      }
    });

    effect(() => {
      if (!this.isBrowser) return;
      const body = this.document.body;
      if (!body) return;
      body.style.overflow = this.open() ? 'hidden' : '';
    });

    if (this.isBrowser) {
      const onKey = (event: KeyboardEvent) => {
        if (this.open() && event.key === 'Escape') this.close();
      };
      this.document.addEventListener('keydown', onKey);
      this.destroyRef.onDestroy(() => {
        this.document.removeEventListener('keydown', onKey);
        if (this.document.body) this.document.body.style.overflow = '';
      });
    }
  }

  close(): void {
    this.closed.emit();
  }

  onBackdrop(event: MouseEvent): void {
    if (event.target === event.currentTarget) this.close();
  }
}
