import { Component } from '@angular/core';
import { AnimateDirective } from '../animate/animate.directive';
import { recognitionData } from '../recognitionData';
import { JobPositionComponent } from '../work/job-position/job-position.component';

@Component({
  selector: 'app-recognition',
  imports: [AnimateDirective, JobPositionComponent],
  templateUrl: './recognition.component.html',
  styleUrl: './recognition.component.scss',
})
export class RecognitionComponent {
  protected readonly awards = recognitionData;
}
