import {
  Directive,
  ElementRef,
  HostListener,
  OnInit,
  PLATFORM_ID,
  inject,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Directive({
  selector: '[appTilt]',
  standalone: true,
})
export class TiltDirective implements OnInit {
  private readonly el = inject(ElementRef<HTMLElement>);
  private readonly platformId = inject(PLATFORM_ID);
  private enabled = false;
  private readonly maxTilt = 6;

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.enabled = canHover && !reduceMotion;

    if (this.enabled) {
      this.el.nativeElement.style.transformStyle = 'preserve-3d';
      this.el.nativeElement.style.willChange = 'transform';
    }
  }

  @HostListener('pointermove', ['$event'])
  onMove(event: PointerEvent): void {
    if (!this.enabled) return;

    const node = this.el.nativeElement;
    const rect = node.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * this.maxTilt * 2;
    const rotateX = (0.5 - y) * this.maxTilt * 2;

    node.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  }

  @HostListener('pointerleave')
  onLeave(): void {
    if (!this.enabled) return;
    this.el.nativeElement.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)';
  }
}
