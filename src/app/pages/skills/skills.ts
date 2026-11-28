import { Component, computed } from '@angular/core';
import {
  SKILLS,
  SKILL_CATEGORY_LABELS,
  SkillCategory,
} from '../../core/shared';
import { RevealDirective } from '../../core/directives/reveal.directive';

@Component({
  selector: 'app-skills-page',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
})
export class SkillsPage {
  readonly learning = SKILLS.filter((skill) => skill.status === 'learning');

  readonly groups = computed(() => {
    const order: SkillCategory[] = [
      'frontend',
      'mobile',
      'backend',
      'database',
      'devops',
      'tools',
      'concepts',
    ];

    return order.map((category) => ({
      category,
      label: SKILL_CATEGORY_LABELS[category],
      skills: SKILLS.filter((skill) => skill.category === category),
    }));
  });
}
