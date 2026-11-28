import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PROFILE, SOCIAL_LINKS } from '../../../core/shared';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  readonly profile = PROFILE;
  readonly socials = SOCIAL_LINKS;
  readonly year = new Date().getFullYear();
}
