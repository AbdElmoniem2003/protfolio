import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PROFILE, SOCIAL_LINKS } from '../../core/shared';
import { RevealDirective } from '../../core/directives/reveal.directive';
import { ImagePlaceholder } from '../../shared/components/image-placeholder/image-placeholder';

@Component({
  selector: 'app-about-page',
  standalone: true,
  imports: [RouterLink, RevealDirective, ImagePlaceholder],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class AboutPage {
  readonly profile = PROFILE;
  readonly socials = SOCIAL_LINKS;
}
