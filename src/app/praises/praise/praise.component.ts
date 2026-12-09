import { Component, input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { AnimateDirective } from '../../animate/animate.directive';

@Component({
  selector: 'app-praise',
  imports: [AnimateDirective, MatIconModule],
  templateUrl: './praise.component.html',
  styleUrl: './praise.component.scss',
})
export class PraiseComponent {
  readonly content = input.required<string>();
  readonly type = input.required<string>();
  readonly person = input.required<string>();
  readonly personTitle = input.required<string>();
  readonly position = input.required<string>();
}
