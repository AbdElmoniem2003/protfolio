import { Component, OnInit, computed, inject } from '@angular/core';
import {
  SKILLS,
  SKILL_CATEGORY_LABELS,
  SkillCategory,
} from '../../core/shared';
import { SITE_NAME } from '../../core/config/site';
import { SeoService } from '../../core/services/seo.service';
import { RevealDirective } from '../../core/directives/reveal.directive';

@Component({
  selector: 'app-skills-page',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
})
export class SkillsPage implements OnInit {
  private readonly seo = inject(SeoService);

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

  ngOnInit(): void {
    this.seo.set({
      title: `Skills — ${SITE_NAME}`,
      description:
        'Skills across Angular, Ionic, NestJS, Express, MongoDB and Cloudflare Workers — from mobile storefronts to hardened REST APIs and DevOps.',
      path: '/skills',
    });
  }
}
