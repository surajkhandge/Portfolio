import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="education" class="education-section">
      <div class="container">
        <!-- Section Header -->
        <div class="section-header">
          <div class="section-badge">ACADEMIC BACKGROUND</div>
          <h2 class="section-title text-gradient">Education</h2>
          <p class="section-subtitle">
            Formal qualification in computer applications and software development principles.
          </p>
        </div>

        <div class="education-card-wrapper">
          <div class="glass-card edu-card">
            <div class="edu-icon">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
                <path d="M6 12v5c3 3 9 3 12 0v-5"/>
              </svg>
            </div>

            <div class="edu-info">
              <div class="edu-year">{{ edu.year }}</div>
              <h3 class="edu-degree">{{ edu.degree }}</h3>
              <div class="edu-institution">{{ edu.institution }}, {{ edu.location }}</div>
              <div class="edu-score">
                <span class="score-pill">CGPA: {{ edu.cgpa }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styleUrls: ['./education.component.scss']
})
export class EducationComponent {
  private portfolioService = inject(PortfolioService);
  edu = this.portfolioService.education;
}
