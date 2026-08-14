import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Project } from '../../models/portfolio.model';
import { PortfolioService } from '../../services/portfolio.service';

@Component({
  selector: 'app-project-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="glass-card project-card" [class.featured-card]="project.featured">
      <!-- Top Project Mockup Visual Container -->
      <div class="mockup-container" [style.background]="project.gradientBg">
        @if (project.featured) {
          <div class="featured-badge">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="12" height="12">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
            </svg>
            Featured Full Stack Architecture
          </div>
        }

        <!-- Abstract Developer UI Mockup representation based on project type -->
        <div class="abstract-ui">
          @if (project.type === 'web-api-angular') {
            <!-- TaskFlow Modern Dashboard UI Mockup -->
            <div class="ui-frame web-frame">
              <div class="ui-bar">
                <div class="ui-dots"><span></span><span></span><span></span></div>
                <div class="ui-url">https://taskflow.app/dashboard</div>
              </div>
              <div class="ui-content dashboard-grid">
                <div class="sidebar-stub"></div>
                <div class="main-stub">
                  <div class="kanban-cols">
                    <div class="col-stub"><span class="card-stub"></span><span class="card-stub"></span></div>
                    <div class="col-stub"><span class="card-stub active"></span></div>
                    <div class="col-stub"><span class="card-stub"></span></div>
                  </div>
                </div>
              </div>
            </div>
          } @else if (project.type === 'mvc') {
            <!-- AgroTourism Razor Portal UI Mockup -->
            <div class="ui-frame portal-frame">
              <div class="ui-bar">
                <div class="ui-dots"><span></span><span></span><span></span></div>
                <div class="ui-url">https://agrotourism.com/farms</div>
              </div>
              <div class="ui-content portal-layout">
                <div class="hero-banner-stub"></div>
                <div class="farm-cards-stub">
                  <div class="farm-stub"></div>
                  <div class="farm-stub"></div>
                </div>
              </div>
            </div>
          } @else {
            <!-- Desktop CRM WinForms Frame Mockup -->
            <div class="ui-frame winforms-frame">
              <div class="ui-bar win-bar">
                <span class="win-title">GSTCRMTrainer - Desktop CRM</span>
                <div class="win-controls"><span></span><span></span><span></span></div>
              </div>
              <div class="ui-content desktop-layout">
                <div class="table-stub">
                  <div class="row-stub header-row"></div>
                  <div class="row-stub"></div>
                  <div class="row-stub"></div>
                  <div class="row-stub"></div>
                </div>
              </div>
            </div>
          }
        </div>
      </div>

      <!-- Card Body Content -->
      <div class="card-body">
        <div class="category-tag">{{ project.category }}</div>
        <h3 class="project-title">{{ project.title }}</h3>
        <p class="project-tagline">{{ project.tagline }}</p>

        <!-- Tech Badges -->
        <div class="tech-tags">
          @for (tech of project.technologies.slice(0, 4); track tech) {
            <span class="tech-badge">{{ tech }}</span>
          }
          @if (project.technologies.length > 4) {
            <span class="tech-badge more">+{{ project.technologies.length - 4 }}</span>
          }
        </div>

        <!-- Action Button -->
        <div class="card-action">
          <button class="btn btn-outline-glow view-btn" (click)="openDetails()">
            <span>View Project</span>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
              <polyline points="15 3 21 3 21 9"></polyline>
              <line x1="10" y1="14" x2="21" y2="3"></line>
            </svg>
          </button>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./project-card.component.scss']
})
export class ProjectCardComponent {
  @Input({ required: true }) project!: Project;
  private portfolioService = inject(PortfolioService);

  openDetails() {
    this.portfolioService.openProjectModal(this.project);
  }
}
