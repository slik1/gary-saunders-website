import { Component } from '@angular/core';
import { MatChipsModule } from '@angular/material/chips';
import { AnimateDirective } from '../animate/animate.directive';
import { skillsData } from '../skillsData';

@Component({
  selector: 'app-skills',
  imports: [AnimateDirective, MatChipsModule],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss',
})
export class SkillsComponent {
  protected readonly groups = skillsData;
}
