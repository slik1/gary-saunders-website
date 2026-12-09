import { Component } from '@angular/core';
import { AnimateDirective } from '../animate/animate.directive';
import { projectsData } from '../projectsData';
import { ProjectComponent } from './project/project.component';

@Component({
  selector: 'app-projects',
  imports: [AnimateDirective, ProjectComponent],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
})
export class ProjectsComponent {
  protected readonly projects = projectsData;
}
