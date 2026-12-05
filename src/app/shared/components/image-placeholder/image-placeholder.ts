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
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { LazyImageDirective } from '../../../core/directives/lazy-image.directive';
import { ImageZoomDirective } from '../../../core/directives/image-zoom.directive';

@Component({
  selector: 'app-image-placeholder',
  standalone: true,
  imports: [LazyImageDirective, ImageZoomDirective],
  templateUrl: './image-placeholder.html',
  styleUrl: './image-placeholder.scss',
})
export class ImagePlaceholder {
  readonly label = input('Image');
  readonly image = input('');
  /** Devicon class shown when there is no image. */
  readonly icon = input('');
  readonly aspect = input('1 / 1');
  /** `cover` for cards; `contain` for full screenshots without cropping. */
  readonly fit = input<'cover' | 'contain'>('cover');
  /** When false, click does not open the lightbox. */
  readonly lightbox = input(true);

  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);
  private readonly isBrowser = isPlatformBrowser(this.platformId);

  private readonly lightboxEl = viewChild<ElementRef<HTMLElement>>('lightbox');
  private readonly zoom = viewChild(ImageZoomDirective);

  readonly open = signal(false);
  readonly downloading = signal(false);

  /** Absolute asset path so nested routes like /projects still resolve correctly. */
  readonly src = computed(() => {
    const value = this.image().trim();
    if (!value) return '';
    if (/^(https?:|data:|\/)/i.test(value)) return value;
    return `/${value}`;
  });

  readonly hasImage = computed(() => !!this.src());
  readonly hasIcon = computed(() => !this.hasImage() && !!this.icon().trim());

  /**
   * Fixed frame when aspect is useful. `contain` + default `1 / 1` stays fluid
   * (intro images size to the asset). Gallery passes an explicit phone aspect.
   */
  readonly aspectRatio = computed(() => {
    if (this.hasImage() && this.fit() === 'contain' && this.aspect() === '1 / 1') {
      return null;
    }
    return this.aspect();
  });

  readonly hasFixedAspect = computed(() => !!this.aspectRatio());

  readonly downloadName = computed(() => {
    const path = this.src().split('?')[0];
    const file = path.split('/').pop();
    return file && /\.[a-z0-9]+$/i.test(file) ? file : `${this.slugify(this.label())}.png`;
  });

  constructor() {
    // Close lightbox when the bound image changes (project pager reuse).
    // Do not track `open` — otherwise opening the dialog would immediately close it.
    effect(() => {
      this.src();
      this.label();
      untracked(() => {
        if (this.open()) this.open.set(false);
      });
    });

    // Escape transformed ancestors (e.g. appTilt) by portaling the dialog to <body>.
    afterRenderEffect(() => {
      if (!this.isBrowser || !this.open()) return;
      const el = this.lightboxEl()?.nativeElement;
      if (el && el.parentElement !== this.document.body) {
        this.document.body.appendChild(el);
      }
    });

    effect(() => {
      if (!this.isBrowser) return;
      const body = this.document.body;
      if (!body) return;

      if (this.open()) {
        body.style.overflow = 'hidden';
      } else {
        body.style.overflow = '';
        this.zoom()?.reset();
      }
    });

    if (this.isBrowser) {
      const onKey = (event: KeyboardEvent) => {
        if (!this.open()) return;
        if (event.key === 'Escape') this.close();
        if (event.key === '+' || event.key === '=') this.zoomIn();
        if (event.key === '-' || event.key === '_') this.zoomOut();
      };
      this.document.addEventListener('keydown', onKey);
      this.destroyRef.onDestroy(() => {
        this.document.removeEventListener('keydown', onKey);
        if (this.document.body) this.document.body.style.overflow = '';
      });
    }
  }

  openLightbox(event: Event): void {
    if (!this.hasImage() || !this.lightbox()) return;
    event.preventDefault();
    event.stopPropagation();
    this.open.set(true);
  }

  close(): void {
    this.open.set(false);
  }

  onBackdrop(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.close();
    }
  }

  zoomIn(): void {
    this.zoom()?.zoomIn();
  }

  zoomOut(): void {
    this.zoom()?.zoomOut();
  }

  resetZoom(): void {
    this.zoom()?.reset();
  }

  async download(event?: Event): Promise<void> {
    event?.preventDefault();
    event?.stopPropagation();
    if (!this.isBrowser || !this.src() || this.downloading()) return;

    this.downloading.set(true);
    try {
      const response = await fetch(this.src());
      if (!response.ok) throw new Error('Download failed');
      const blob = await response.blob();
      const objectUrl = URL.createObjectURL(blob);
      const anchor = this.document.createElement('a');
      anchor.href = objectUrl;
      anchor.download = this.downloadName();
      anchor.rel = 'noopener';
      this.document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      URL.revokeObjectURL(objectUrl);
    } catch {
      window.open(this.src(), '_blank', 'noopener,noreferrer');
    } finally {
      this.downloading.set(false);
    }
  }

  private slugify(value: string): string {
    return (
      value
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '') || 'image'
    );
  }
}
