import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="about" class="about-section">
      <div class="container">
        <div class="glass-card about-card">
          <div class="about-grid">
            <!-- Left Info Column -->
            <div class="about-main">
              <div class="section-badge">SUMMARY</div>
              <h2 class="section-title text-gradient">About Me</h2>
              
              <div class="about-paragraphs">
                <p>
                  I am a Full Stack Software Developer with <strong>1.8 years of experience</strong> developing web and desktop applications using <strong>C#</strong>, <strong>ASP.NET Core</strong>, <strong>Web API</strong>, <strong>Angular</strong>, <strong>SQL Server</strong>, and <strong>WinForms</strong>.
                </p>
                <p>
                  I have hands-on experience in end-to-end application development, database design, RESTful API development, CRUD operations, debugging, performance optimization, and Agile/Scrum team development.
                </p>
              </div>

              <!-- Quick Info List -->
              <div class="about-meta">
                <div class="meta-item">
                  <span class="meta-label">Location:</span>
                  <span class="meta-value">{{ profile.location }}</span>
                </div>
                <div class="meta-item">
                  <span class="meta-label">Current Role:</span>
                  <span class="meta-value">{{ profile.currentRole }} at {{ profile.currentCompany }}</span>
                </div>
                <div class="meta-item">
                  <span class="meta-label">Email:</span>
                  <a [href]="'mailto:' + profile.email" class="meta-link">{{ profile.email }}</a>
                </div>
                <div class="meta-item">
                  <span class="meta-label">Phone:</span>
                  <a [href]="'tel:' + profile.phone" class="meta-link">+91 {{ profile.phone }}</a>
                </div>
              </div>
            </div>

            <!-- Right Key Highlights Grid -->
            <div class="about-highlights">
              <div class="highlight-card">
                <div class="highlight-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <polygon points="12 2 2 7 12 12 22 7 12 2"/>
                    <polyline points="2 17 12 22 22 17"/>
                    <polyline points="2 12 12 17 22 12"/>
                  </svg>
                </div>
                <h3>Full Stack .NET &amp; Angular</h3>
                <p>Seamless integration between ASP.NET Core RESTful APIs and Angular single-page applications.</p>
              </div>

              <div class="highlight-card">
                <div class="highlight-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <ellipse cx="12" cy="5" rx="9" ry="3"/>
                    <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/>
                    <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
                  </svg>
                </div>
                <h3>SQL Server &amp; Database Design</h3>
                <p>Expertise in Stored Procedures, Views, Triggers, ADO.NET, and Entity Framework Core optimization.</p>
              </div>

              <div class="highlight-card">
                <div class="highlight-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  </svg>
                </div>
                <h3>Clean Architecture &amp; SOLID</h3>
                <p>Applying OOP, SOLID principles, Repository Pattern, and Dependency Injection for maintainable code.</p>
              </div>

              <div class="highlight-card">
                <div class="highlight-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="12" cy="12" r="10"/>
                    <polyline points="12 6 12 12 16 14"/>
                  </svg>
                </div>
                <h3>Agile &amp; Rapid Delivery</h3>
                <p>Active participation in requirement analysis, testing, debugging, and Git code management.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styleUrls: ['./about.component.scss']
})
export class AboutComponent {
  private portfolioService = inject(PortfolioService);
  profile = this.portfolioService.profile;
}
