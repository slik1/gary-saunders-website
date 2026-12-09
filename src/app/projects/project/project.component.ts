import { Component, input, ViewEncapsulation } from '@angular/core';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { AnimateDirective } from '../../animate/animate.directive';

@Component({
  selector: 'app-project',
  imports: [AnimateDirective, MatChipsModule, MatIconModule],
  templateUrl: './project.component.html',
  styleUrl: './project.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class ProjectComponent {
  readonly type = input.required<string>();
  readonly title = input.required<string>();
  readonly description = input.required<string>();
  readonly skills = input.required<string[]>();
  readonly link = input.required<string>();
  readonly image = input.required<string>();
  readonly layout = input.required<string>();
  readonly screenshotType = input.required<string>();
}
