import { Component, input } from '@angular/core';

@Component({
  selector: 'app-image-placeholder',
  standalone: true,
  templateUrl: './image-placeholder.html',
  styleUrl: './image-placeholder.scss',
})
export class ImagePlaceholder {
  readonly label = input('Portrait');
  readonly aspect = input('1 / 1');
}
