import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-avatar-initials',
  standalone: true,
  templateUrl: './avatar-initials.html',
  styleUrl: './avatar-initials.scss',
})
export class AvatarInitials {
  readonly initials = input('AI');
  readonly label = input('Abdelmoniem Ibrahim');
  /**
   * Portrait path. Named `photo` (not `src`) because Angular treats a `src`
   * input on a non-img host as a native DOM binding and never sets the input —
   * so the template kept falling back to the "AI" initials.
   */
  readonly photo = input<string>('');

  /** Absolute asset path so nested routes still resolve correctly. */
  readonly photoSrc = computed(() => {
    const value = this.photo().trim();
    if (!value) return '';
    if (/^(https?:|data:|\/)/i.test(value)) return value;
    return `/${value}`;
  });
}
