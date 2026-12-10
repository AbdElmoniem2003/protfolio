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
  /**
   * CSS aspect-ratio, or `auto` to match the loaded image (tall or wide).
   * Icon / empty placeholders fall back to 16 / 10 when `auto`.
   */
  readonly aspect = input('auto');
  /** `cover` crops to the frame; `contain` shows the full shot. */
  readonly fit = input<'cover' | 'contain'>('contain');
  /** When false, click does not open the lightbox. */
  readonly lightbox = input(true);

  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);
  private readonly isBrowser = isPlatformBrowser(this.platformId);

  private readonly lightboxEl = viewChild<ElementRef<HTMLElement>>('lightbox');
  private readonly shotEl = viewChild<ElementRef<HTMLImageElement>>('shot');
  private readonly zoom = viewChild(ImageZoomDirective);

  readonly open = signal(false);
  readonly downloading = signal(false);
  /** Set from the image's natural size when aspect is `auto`. */
  private readonly naturalAspect = signal<string | null>(null);

  /** Absolute asset path so nested routes like /projects still resolve correctly. */
  readonly src = computed(() => {
    const value = this.image().trim();
    if (!value) return '';
    if (/^(https?:|data:|\/)/i.test(value)) return value;
    return `/${value}`;
  });

  readonly hasImage = computed(() => !!this.src());
  readonly hasIcon = computed(() => !this.hasImage() && !!this.icon().trim());
  readonly isAutoAspect = computed(() => this.aspect().trim().toLowerCase() === 'auto');

  /**
   * Frame ratio for the box. `auto` follows the bitmap once loaded so portrait
   * phone shots and landscape intros both keep their real proportions.
   */
  readonly aspectRatio = computed(() => {
    if (!this.hasImage()) {
      return this.isAutoAspect() ? '16 / 10' : this.aspect();
    }

    if (this.isAutoAspect()) {
      return this.naturalAspect();
    }

    // Explicit 1 / 1 + contain: prefer natural size when known, else fluid.
    if (this.fit() === 'contain' && this.aspect().trim() === '1 / 1') {
      return this.naturalAspect();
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
    // Reset measured ratio (and close lightbox) when the bound image changes.
    effect(() => {
      this.src();
      this.label();
      untracked(() => {
        this.naturalAspect.set(null);
        if (this.open()) this.open.set(false);
      });
    });

    // Cached bitmaps can be `complete` before `(load)` binds — still measure them.
    afterRenderEffect(() => {
      const img = this.shotEl()?.nativeElement;
      if (img?.complete && img.naturalWidth && img.naturalHeight) {
        this.measureImage(img);
      }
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

  onImageLoad(event: Event): void {
    this.measureImage(event.target as HTMLImageElement);
  }

  private measureImage(img: HTMLImageElement | null | undefined): void {
    if (!img?.naturalWidth || !img.naturalHeight) return;
    const next = `${img.naturalWidth} / ${img.naturalHeight}`;
    if (this.naturalAspect() === next) return;
    this.naturalAspect.set(next);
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
