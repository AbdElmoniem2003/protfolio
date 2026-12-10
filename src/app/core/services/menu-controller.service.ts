import { Injectable, computed, signal } from '@angular/core';

/**
 * Angular stand-in for Ionic's MenuController — open / close / toggle by menuId.
 */
@Injectable({ providedIn: 'root' })
export class MenuController {
  private readonly openIds = signal<ReadonlySet<string>>(new Set());

  readonly anyOpen = computed(() => this.openIds().size > 0);

  /** Reads the open-ids signal — safe inside other computeds / templates. */
  isOpen(menuId = 'main'): boolean {
    return this.openIds().has(menuId);
  }

  open(menuId = 'main'): void {
    this.openIds.update((ids) => new Set([...ids, menuId]));
  }

  close(menuId = 'main'): void {
    this.openIds.update((ids) => {
      const next = new Set(ids);
      next.delete(menuId);
      return next;
    });
  }

  toggle(menuId = 'main'): void {
    if (this.isOpen(menuId)) this.close(menuId);
    else this.open(menuId);
  }

  closeAll(): void {
    this.openIds.set(new Set());
  }
}
