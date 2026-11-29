import { Component, input } from '@angular/core';

@Component({
  selector: 'app-avatar-initials',
  standalone: true,
  templateUrl: './avatar-initials.html',
  styleUrl: './avatar-initials.scss',
})
export class AvatarInitials {
  readonly initials = input('AI');
  readonly label = input('Abdelmoniem Ibrahim');
}
