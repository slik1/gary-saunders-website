import { Component, inject, input } from '@angular/core';
import { BreakpointObserver } from '@angular/cdk/layout';
import { AnimateDirective } from '../../animate/animate.directive';

@Component({
  selector: 'app-job-position',
  imports: [AnimateDirective],
  templateUrl: './job-position.component.html',
  styleUrl: './job-position.component.scss',
})
export class JobPositionComponent {
  readonly date = input.required<string>();
  readonly heading = input.required<string>();
  readonly subheading = input<string>('');
  readonly description = input.required<string>();

  protected readonly isMobile = inject(BreakpointObserver).isMatched('(max-width: 480px)');
}
