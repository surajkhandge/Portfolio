import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="experience" class="experience-section">
      <div class="container">
        <!-- Section Header -->
        <div class="section-header">
          <div class="section-badge">CAREER JOURNEY</div>
          <h2 class="section-title text-gradient">My Experience</h2>
          <p class="section-subtitle">
            Hands-on professional software engineering experience building web &amp; desktop applications.
          </p>
        </div>

        <!-- Experience Timeline Container -->
        <div class="timeline-wrapper">
          <div class="timeline-card glass-card">
            <!-- Header Row -->
            <div class="exp-header">
              <div class="company-badge">
                <div class="company-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
                    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
                  </svg>
                </div>
                <div>
                  <h3 class="role-title">{{ exp.role }}</h3>
                  <div class="company-name">{{ exp.company }} &bull; {{ exp.location }}</div>
                </div>
              </div>

              <div class="exp-period">
                <span class="period-badge">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                    <line x1="16" y1="2" x2="16" y2="6"/>
                    <line x1="8" y1="2" x2="8" y2="6"/>
                    <line x1="3" y1="10" x2="21" y2="10"/>
                  </svg>
                  {{ exp.period }}
                </span>
              </div>
            </div>

            <!-- Key Highlight Pills -->
            <div class="highlights-row">
              @for (h of exp.highlights; track h) {
                <span class="highlight-tag">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                  {{ h }}
                </span>
              }
            </div>

            <!-- Detailed Responsibilities Bullet List -->
            <div class="responsibilities-block">
              <h4>Roles &amp; Responsibilities</h4>
              <ul class="resp-list">
                @for (resp of exp.responsibilities; track resp) {
                  <li>
                    <span class="bullet-point"></span>
                    <span>{{ resp }}</span>
                  </li>
                }
              </ul>
            </div>

            <!-- Tech Badges Bar -->
            <div class="exp-tech-bar">
              <span class="tech-label">Core Technologies:</span>
              <div class="tech-tags">
                @for (t of exp.technologies; track t) {
                  <span class="tech-tag">{{ t }}</span>
                }
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styleUrls: ['./experience.component.scss']
})
export class ExperienceComponent {
  private portfolioService = inject(PortfolioService);
  exp = this.portfolioService.experience;
}
