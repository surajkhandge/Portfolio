import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';
import { ProjectCardComponent } from '../project-card/project-card.component';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, ProjectCardComponent],
  template: `
    <section id="projects" class="projects-section">
      <!-- Background Ambient Glow -->
      <div class="glow-effect glow-blue projects-glow animate-pulse-glow"></div>

      <div class="container relative z-10">
        <!-- Section Header -->
        <div class="section-header">
          <div class="section-badge">PORTFOLIO WORK</div>
          <h2 class="section-title text-gradient">Featured Projects</h2>
          <p class="section-subtitle">
            Selected full-stack enterprise applications showcasing .NET Core Web API, ASP.NET MVC, Angular, and WinForms architectures.
          </p>
        </div>

        <!-- Projects Grid Layout inspired by Figma portfolio grid -->
        <div class="projects-grid">
          @for (proj of projects; track proj.id) {
            <div class="project-grid-item" [class.featured-item]="proj.featured">
              <app-project-card [project]="proj"></app-project-card>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styleUrls: ['./projects.component.scss']
})
export class ProjectsComponent {
  private portfolioService = inject(PortfolioService);
  projects = this.portfolioService.projects;
}
