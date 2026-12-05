import { Component, OnInit, computed, inject, signal } from '@angular/core';
import {
  SKILLS,
  SKILL_CATEGORY_LABELS,
  Skill,
  SkillCategory,
} from '../../core/shared';
import { SITE_NAME } from '../../core/config/site';
import { SeoService } from '../../core/services/seo.service';
import { RevealDirective } from '../../core/directives/reveal.directive';
import { SkillCard } from '../../shared/components/skill-card/skill-card';
import { SkillDetail } from '../../shared/components/skill-detail/skill-detail';

@Component({
  selector: 'app-skills-page',
  standalone: true,
  imports: [RevealDirective, SkillCard, SkillDetail],
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
})
export class SkillsPage implements OnInit {
  private readonly seo = inject(SeoService);

  readonly learning = SKILLS.filter((skill) => skill.status === 'learning');
  readonly selectedSkill = signal<Skill | null>(null);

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

  openSkill(skill: Skill): void {
    this.selectedSkill.set(skill);
  }

  closeSkill(): void {
    this.selectedSkill.set(null);
  }

  ngOnInit(): void {
    this.seo.set({
      title: `Skills — ${SITE_NAME}`,
      description:
        'Skills across Angular, Ionic, NestJS, Express, MongoDB and Cloudflare Workers — from mobile storefronts to hardened REST APIs and DevOps.',
      path: '/skills',
    });
  }
}
