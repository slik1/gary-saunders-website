import { Component, inject, input } from '@angular/core';
import { BreakpointObserver } from '@angular/cdk/layout';
import { MatChipsModule } from '@angular/material/chips';
import { AnimateDirective } from '../../animate/animate.directive';

@Component({
  selector: 'app-job-position',
  imports: [AnimateDirective, MatChipsModule],
  templateUrl: './job-position.component.html',
  styleUrl: './job-position.component.scss',
})
export class JobPositionComponent {
  readonly date = input.required<string>();
  readonly company = input.required<string>();
  readonly description = input.required<string>();
  readonly title = input.required<string>();

  protected readonly isMobile = inject(BreakpointObserver).isMatched('(max-width: 480px)');
}
