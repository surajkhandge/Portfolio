import { Component, HostListener, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';

@Component({
  selector: 'app-project-details',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (selectedProject(); as project) {
      <div class="modal-backdrop" (click)="closeModal()">
        <div class="modal-container" (click)="$event.stopPropagation()">
          <!-- Modal Header -->
          <div class="modal-header">
            <div>
              <div class="modal-category">{{ project.category }}</div>
              <h2 class="modal-title">{{ project.title }}</h2>
              <div class="modal-tagline">{{ project.tagline }}</div>
            </div>

            <button class="close-btn" (click)="closeModal()" aria-label="Close modal">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>

          <!-- Modal Body Content -->
          <div class="modal-body">
            <!-- Tech Stack Bar -->
            <div class="modal-section">
              <h3 class="section-heading">Technologies Used</h3>
              <div class="tech-badge-container">
                @for (tech of project.technologies; track tech) {
                  <span class="modal-tech-badge">{{ tech }}</span>
                }
              </div>
            </div>

            <!-- Description -->
            <div class="modal-section">
              <h3 class="section-heading">Overview</h3>
              <p class="project-desc">{{ project.description }}</p>
            </div>

            <!-- Key Features -->
            <div class="modal-section">
              <h3 class="section-heading">Key Features &amp; Modules</h3>
              <ul class="feature-list">
                @for (feat of project.features; track feat) {
                  <li>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="check-icon">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    <span>{{ feat }}</span>
                  </li>
                }
              </ul>
            </div>

            <!-- Architecture (if exists) -->
            @if (project.architecture && project.architecture.length > 0) {
              <div class="modal-section">
                <h3 class="section-heading">Architecture &amp; Design Patterns</h3>
                <ul class="feature-list">
                  @for (arch of project.architecture; track arch) {
                    <li>
                      <span class="arch-dot"></span>
                      <span>{{ arch }}</span>
                    </li>
                  }
                </ul>
              </div>
            }

            <!-- Key Responsibilities (if exists) -->
            @if (project.responsibilities && project.responsibilities.length > 0) {
              <div class="modal-section">
                <h3 class="section-heading">Developer Responsibilities</h3>
                <ul class="feature-list">
                  @for (resp of project.responsibilities; track resp) {
                    <li>
                      <span class="resp-dot"></span>
                      <span>{{ resp }}</span>
                    </li>
                  }
                </ul>
              </div>
            }
          </div>

          <!-- Modal Footer -->
          <div class="modal-footer">
            <button class="btn btn-secondary" (click)="closeModal()">Close Window</button>
          </div>
        </div>
      </div>
    }
  `,
  styleUrls: ['./project-details.component.scss']
})
export class ProjectDetailsComponent {
  private portfolioService = inject(PortfolioService);
  selectedProject = this.portfolioService.selectedProject;

  closeModal() {
    this.portfolioService.closeProjectModal();
  }

  @HostListener('document:keydown.escape')
  onEscape() {
    if (this.selectedProject()) {
      this.closeModal();
    }
  }
}
