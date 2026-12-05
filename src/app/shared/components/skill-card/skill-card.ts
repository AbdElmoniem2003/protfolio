import { Component, input, output } from '@angular/core';
import { Skill } from '../../../core/shared';

@Component({
  selector: 'app-skill-card',
  standalone: true,
  templateUrl: './skill-card.html',
  styleUrl: './skill-card.scss',
})
export class SkillCard {
  readonly skill = input.required<Skill>();
  readonly opened = output<Skill>();

  open(): void {
    this.opened.emit(this.skill());
  }
}
