import { Component } from '@angular/core';
import { AnimateDirective } from '../animate/animate.directive';
import { jobsData } from '../jobsData';
import { JobPositionComponent } from './job-position/job-position.component';

@Component({
  selector: 'app-work',
  imports: [AnimateDirective, JobPositionComponent],
  templateUrl: './work.component.html',
  styleUrl: './work.component.scss',
})
export class WorkComponent {
  protected readonly jobs = jobsData;
}
