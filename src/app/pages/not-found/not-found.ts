import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE_NAME } from '../../core/config/site';
import { SeoService } from '../../core/services/seo.service';

@Component({
  selector: 'app-not-found-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './not-found.html',
  styleUrl: './not-found.scss',
})
export class NotFoundPage implements OnInit {
  private readonly seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.set({
      title: `Page not found — ${SITE_NAME}`,
      description:
        "That page does not exist on Abdelmoniem Ibrahim's portfolio. Head home or browse Angular, Ionic and NestJS projects instead.",
      path: '/404',
      robots: 'noindex, nofollow',
    });
  }
}
