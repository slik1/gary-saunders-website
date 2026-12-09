import { Component } from '@angular/core';
import { AnimateDirective } from '../animate/animate.directive';
import { praisesData } from '../praisesData';
import { PraiseComponent } from './praise/praise.component';

@Component({
  selector: 'app-praises',
  imports: [AnimateDirective, PraiseComponent],
  templateUrl: './praises.component.html',
  styleUrl: './praises.component.scss',
})
export class PraisesComponent {
  protected readonly praises = praisesData;
}
