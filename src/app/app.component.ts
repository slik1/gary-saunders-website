import { Component, ElementRef, inject, signal, viewChild, ViewEncapsulation } from '@angular/core';
import { BreakpointObserver } from '@angular/cdk/layout';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule, MatIconRegistry } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatToolbarModule } from '@angular/material/toolbar';
import { DomSanitizer } from '@angular/platform-browser';
import { Howl } from 'howler';
import { AboutComponent } from './about/about.component';
import { AnimateDirective } from './animate/animate.directive';
import { ContactComponent } from './contact/contact.component';
import { PraisesComponent } from './praises/praises.component';
import { ProjectsComponent } from './projects/projects.component';
import { RecognitionComponent } from './recognition/recognition.component';
import { SkillsComponent } from './skills/skills.component';
import { WorkComponent } from './work/work.component';

const SVG_ICONS = {
  icon_github: 'assets/icon-github.svg',
  icon_soundcloud: 'assets/icon-soundcloud.svg',
  icon_linkedin: 'assets/icon-linkedin.svg',
  icon_teams: 'assets/icon-teams.svg',
  icon_app_store: 'assets/icon-app-store.svg',
};

@Component({
  selector: 'app-root',
  imports: [
    MatButtonModule,
    MatIconModule,
    MatListModule,
    MatSidenavModule,
    MatSlideToggleModule,
    MatToolbarModule,
    AnimateDirective,
    AboutComponent,
    WorkComponent,
    SkillsComponent,
    ProjectsComponent,
    PraisesComponent,
    RecognitionComponent,
    ContactComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class AppComponent {
  protected readonly opened = signal(false);
  protected readonly checked = signal(false);
  protected readonly showSecret = signal(false);
  protected readonly isMobile = inject(BreakpointObserver).isMatched('(max-width: 850px)');
  protected readonly currentYear = new Date().getFullYear();

  protected readonly hoverSound = new Howl({ src: ['assets/hover.wav'] });
  protected readonly clickSound = new Howl({ src: ['assets/click.wav'] });
  private readonly secretSound = new Howl({ src: ['assets/trumpet.wav'], volume: 0.3 });

  private readonly musicPlayer = viewChild.required<ElementRef<HTMLAudioElement>>('musicPlayer');
  private secretCount = 0;

  constructor() {
    const registry = inject(MatIconRegistry);
    const sanitizer = inject(DomSanitizer);
    // Only trusted, hard-coded local asset paths are passed here.
    for (const [name, url] of Object.entries(SVG_ICONS)) {
      registry.addSvgIcon(name, sanitizer.bypassSecurityTrustResourceUrl(url));
    }
  }

  protected scrollToSection(id: string, event?: Event): void {
    event?.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start', inline: 'nearest' }));
    }
  }

  protected secretCode(): void {
    this.secretCount += 1;
    if (this.secretCount === 5) {
      this.showSecret.set(true);
      this.secretSound.play();
    }
  }

  protected toggleMusic(checked: boolean): void {
    this.checked.set(checked);
    const player = this.musicPlayer().nativeElement;
    if (checked) {
      void player.play();
    } else {
      player.pause();
    }
  }
}
