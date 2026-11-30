import {
  Directive,
  ElementRef,
  OnDestroy,
  PLATFORM_ID,
  inject,
  input,
  signal,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

/**
 * Zoom / pan for an image (or stage) inside a lightbox.
 * Use template ref: `#zoom="appImageZoom"` then call zoom.zoomIn() / zoomOut() / reset().
 */
@Directive({
  selector: '[appImageZoom]',
  exportAs: 'appImageZoom',
  standalone: true,
  host: {
    '(wheel)': 'onWheel($event)',
    '(pointerdown)': 'onPointerDown($event)',
    '(pointermove)': 'onPointerMove($event)',
    '(pointerup)': 'onPointerUp($event)',
    '(pointercancel)': 'onPointerUp($event)',
    '(dblclick)': 'onDblClick($event)',
    '[style.transform]': 'transform()',
    '[style.transformOrigin]': '"center center"',
    '[style.touchAction]': '"none"',
    '[style.cursor]': 'scale() > 1 ? "grab" : "zoom-in"',
    '[class.is-panning]': 'panning()',
  },
})
export class ImageZoomDirective implements OnDestroy {
  readonly minScale = input(1);
  readonly maxScale = input(4);
  readonly step = input(0.25);

  private readonly el = inject(ElementRef<HTMLElement>);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  readonly scale = signal(1);
  readonly translateX = signal(0);
  readonly translateY = signal(0);
  readonly panning = signal(false);

  readonly transform = signal('translate3d(0, 0, 0) scale(1)');

  private pointers = new Map<number, { x: number; y: number }>();
  private panOrigin: { x: number; y: number; tx: number; ty: number } | null = null;
  private pinchStartDist = 0;
  private pinchStartScale = 1;

  zoomIn(): void {
    this.setScale(this.scale() + this.step());
  }

  zoomOut(): void {
    this.setScale(this.scale() - this.step());
  }

  reset(): void {
    this.scale.set(this.minScale());
    this.translateX.set(0);
    this.translateY.set(0);
    this.panning.set(false);
    this.pointers.clear();
    this.panOrigin = null;
    this.apply();
  }

  onWheel(event: WheelEvent): void {
    if (!this.isBrowser) return;
    event.preventDefault();
    const delta = event.deltaY > 0 ? -this.step() : this.step();
    this.setScale(this.scale() + delta);
  }

  onDblClick(event: MouseEvent): void {
    if (!this.isBrowser) return;
    event.preventDefault();
    if (this.scale() > this.minScale()) {
      this.reset();
    } else {
      this.setScale(Math.min(2, this.maxScale()));
    }
  }

  onPointerDown(event: PointerEvent): void {
    if (!this.isBrowser) return;
    const target = this.el.nativeElement;
    target.setPointerCapture?.(event.pointerId);
    this.pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });

    if (this.pointers.size === 2) {
      const [a, b] = [...this.pointers.values()];
      this.pinchStartDist = this.distance(a, b);
      this.pinchStartScale = this.scale();
      this.panOrigin = null;
      this.panning.set(false);
      return;
    }

    if (this.scale() > this.minScale()) {
      this.panning.set(true);
      this.panOrigin = {
        x: event.clientX,
        y: event.clientY,
        tx: this.translateX(),
        ty: this.translateY(),
      };
    }
  }

  onPointerMove(event: PointerEvent): void {
    if (!this.isBrowser || !this.pointers.has(event.pointerId)) return;
    this.pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });

    if (this.pointers.size === 2) {
      const [a, b] = [...this.pointers.values()];
      const dist = this.distance(a, b);
      if (this.pinchStartDist > 0) {
        this.setScale(this.pinchStartScale * (dist / this.pinchStartDist));
      }
      return;
    }

    if (this.panning() && this.panOrigin) {
      this.translateX.set(this.panOrigin.tx + (event.clientX - this.panOrigin.x));
      this.translateY.set(this.panOrigin.ty + (event.clientY - this.panOrigin.y));
      this.apply();
    }
  }

  onPointerUp(event: PointerEvent): void {
    if (!this.isBrowser) return;
    this.pointers.delete(event.pointerId);
    if (this.pointers.size < 2) {
      this.pinchStartDist = 0;
    }
    if (this.pointers.size === 0) {
      this.panning.set(false);
      this.panOrigin = null;
    }
  }

  ngOnDestroy(): void {
    this.pointers.clear();
  }

  private setScale(next: number): void {
    const clamped = Math.min(this.maxScale(), Math.max(this.minScale(), next));
    this.scale.set(Number(clamped.toFixed(2)));
    if (this.scale() <= this.minScale()) {
      this.translateX.set(0);
      this.translateY.set(0);
    }
    this.apply();
  }

  private apply(): void {
    this.transform.set(
      `translate3d(${this.translateX()}px, ${this.translateY()}px, 0) scale(${this.scale()})`,
    );
  }

  private distance(a: { x: number; y: number }, b: { x: number; y: number }): number {
    return Math.hypot(a.x - b.x, a.y - b.y);
  }
}
