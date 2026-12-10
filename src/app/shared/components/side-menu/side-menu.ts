import { isPlatformBrowser } from '@angular/common';
import {
  Component,
  DestroyRef,
  ElementRef,
  OnDestroy,
  PLATFORM_ID,
  afterNextRender,
  computed,
  effect,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { NavigationStart, Router } from '@angular/router';
import { filter } from 'rxjs';
import { MenuController } from '../../../core/services/menu-controller.service';

type MenuSide = 'start' | 'end';

/**
 * Pure-Angular ion-menu stand-in: overlay side panel, backdrop, swipe gestures.
 */
@Component({
  selector: 'app-side-menu',
  standalone: true,
  templateUrl: './side-menu.html',
  styleUrl: './side-menu.scss',
  host: {
    '[class.side-menu--end]': 'side() === "end"',
    '[class.side-menu--start]': 'side() === "start"',
    '[class.is-open]': 'isOpen()',
    '[class.is-dragging]': 'dragging()',
    '[style.--menu-progress]': 'progress()',
    '[attr.data-menu-id]': 'menuId()',
  },
})
export class SideMenu implements OnDestroy {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);
  private readonly router = inject(Router);
  readonly menus = inject(MenuController);

  readonly menuId = input('main');
  readonly contentId = input('main');
  readonly side = input<MenuSide>('end');
  readonly swipeGesture = input(true);
  /** Max panel width (CSS length). */
  readonly maxWidth = input('20.5rem');

  private readonly panel = viewChild<ElementRef<HTMLElement>>('panel');

  readonly isOpen = computed(() => this.menus.isOpen(this.menuId()));
  readonly dragging = signal(false);
  /** 0 = closed, 1 = open — drives transform + backdrop like ion-menu overlay. */
  readonly progress = signal(0);

  private pointerId: number | null = null;
  private startX = 0;
  private startProgress = 0;
  private widthPx = 320;
  private readonly edgeZone = 28;
  private readonly openThreshold = 0.35;
  private unlisten: Array<() => void> = [];

  constructor() {
    const browser = isPlatformBrowser(this.platformId);

    effect(() => {
      const open = this.isOpen();
      if (!this.dragging()) {
        this.progress.set(open ? 1 : 0);
      }
      if (browser) this.syncContent(open);
    });

    if (!browser) return;

    afterNextRender(() => this.bindGestures());

    const sub = this.router.events
      .pipe(filter((e): e is NavigationStart => e instanceof NavigationStart))
      .subscribe(() => this.menus.close(this.menuId()));
    this.destroyRef.onDestroy(() => sub.unsubscribe());

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && this.isOpen()) this.menus.close(this.menuId());
    };
    document.addEventListener('keydown', onKey);
    this.destroyRef.onDestroy(() => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      this.clearContentState();
    });
  }

  ngOnDestroy(): void {
    this.unlisten.forEach((fn) => fn());
    this.unlisten = [];
  }

  close(): void {
    this.menus.close(this.menuId());
  }

  onBackdropClick(): void {
    if (!this.dragging()) this.close();
  }

  private bindGestures(): void {
    if (!this.swipeGesture()) return;

    const onPointerDown = (event: PointerEvent) => this.onPointerDown(event);
    const onPointerMove = (event: PointerEvent) => this.onPointerMove(event);
    const onPointerUp = (event: PointerEvent) => this.onPointerUp(event);

    document.addEventListener('pointerdown', onPointerDown, { passive: true });
    document.addEventListener('pointermove', onPointerMove, { passive: false });
    document.addEventListener('pointerup', onPointerUp);
    document.addEventListener('pointercancel', onPointerUp);

    this.unlisten.push(
      () => document.removeEventListener('pointerdown', onPointerDown),
      () => document.removeEventListener('pointermove', onPointerMove),
      () => document.removeEventListener('pointerup', onPointerUp),
      () => document.removeEventListener('pointercancel', onPointerUp),
    );
  }

  private onPointerDown(event: PointerEvent): void {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    if (window.matchMedia('(min-width: 960px)').matches) return;

    const x = event.clientX;
    const viewW = window.innerWidth;
    const endSide = this.side() === 'end';
    const open = this.isOpen();
    const panelEl = this.panel()?.nativeElement;

    this.measureWidth();

    if (open) {
      const onPanel = !!panelEl?.contains(event.target as Node);
      const onBackdrop = (event.target as HTMLElement)?.classList?.contains('side-menu__backdrop');
      if (!onPanel && !onBackdrop) return;
      this.beginDrag(event, open);
      return;
    }

    // Edge swipe to open (ion-menu style).
    const nearEnd = endSide && x >= viewW - this.edgeZone;
    const nearStart = !endSide && x <= this.edgeZone;
    if (nearEnd || nearStart) this.beginDrag(event, open);
  }

  private beginDrag(event: PointerEvent, open: boolean): void {
    this.pointerId = event.pointerId;
    this.startX = event.clientX;
    this.startProgress = open ? 1 : 0;
    this.dragging.set(true);
  }

  private onPointerMove(event: PointerEvent): void {
    if (this.pointerId !== event.pointerId || !this.dragging()) return;

    const endSide = this.side() === 'end';
    const delta = event.clientX - this.startX;
    // Dragging toward center opens: end-side → drag left (negative); start-side → drag right.
    const openedBy = endSide ? -delta : delta;
    const next = this.clamp(this.startProgress + openedBy / this.widthPx, 0, 1);
    this.progress.set(next);

    if (Math.abs(delta) > 6) event.preventDefault();
  }

  private onPointerUp(event: PointerEvent): void {
    if (this.pointerId !== event.pointerId || !this.dragging()) return;

    this.pointerId = null;
    this.dragging.set(false);

    const p = this.progress();
    const shouldOpen = p >= this.openThreshold;
    if (shouldOpen) {
      this.menus.open(this.menuId());
      this.progress.set(1);
    } else {
      this.menus.close(this.menuId());
      this.progress.set(0);
    }
  }

  private measureWidth(): void {
    const w = this.panel()?.nativeElement.getBoundingClientRect().width;
    if (w && w > 0) this.widthPx = w;
  }

  private syncContent(open: boolean): void {
    document.body.style.overflow = open ? 'hidden' : '';
    const content = document.getElementById(this.contentId());
    if (!content) return;

    content.classList.toggle('menu-content-open', open);
    if (open) content.setAttribute('inert', '');
    else content.removeAttribute('inert');
  }

  private clearContentState(): void {
    const content = document.getElementById(this.contentId());
    content?.classList.remove('menu-content-open');
    content?.removeAttribute('inert');
  }

  private clamp(value: number, min: number, max: number): number {
    return Math.min(max, Math.max(min, value));
  }
}
