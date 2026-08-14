import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';
import { HeroStatsComponent } from '../hero-stats/hero-stats.component';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule, HeroStatsComponent],
  template: `
    <section id="hero" class="hero-section">
      <!-- Background Ambient Glows -->
      <div class="glow-effect glow-blue hero-glow-1 animate-pulse-glow"></div>
      <div class="glow-effect glow-purple hero-glow-2 animate-pulse-glow"></div>

      <div class="container hero-container">
        <!-- Left Content Area -->
        <div class="hero-content">
          <div class="section-badge">FULL STACK DEVELOPER</div>
          
          <h1 class="hero-title">
            Hi, I'm <span class="text-gradient-accent">Suraj Khandge</span>
          </h1>

          <div class="hero-designation text-gradient-blue">
            Full Stack .NET Developer
          </div>

          <p class="hero-description">
            I build scalable web and desktop applications using <strong>.NET</strong>, <strong>Angular</strong>, and <strong>SQL Server</strong> with clean architecture and high performance.
          </p>

          <div class="hero-ctas">
            <a href="#projects" class="btn btn-primary">
              <span>View My Projects</span>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </a>

            <a [href]="profile.cvPath" download="Suraj_Khandge_CV.pdf" target="_blank" class="btn btn-secondary">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="7 10 12 15 17 10"/>
                <line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
              <span>Download CV</span>
            </a>
          </div>

          <!-- Quick Tech Stack Highlights -->
          <div class="hero-tech-pills">
            <span class="tech-pill"><i class="devicon-csharp-plain colored"></i> C#</span>
            <span class="tech-pill"><i class="devicon-dotnetcore-plain colored"></i> ASP.NET Core</span>
            <span class="tech-pill"><i class="devicon-angularjs-plain colored"></i> Angular</span>
            <span class="tech-pill"><i class="devicon-microsoftsqlserver-plain colored"></i> SQL Server</span>
          </div>
        </div>

        <!-- Center Clean Developer Visual Card (No Code) -->
        <div class="hero-visual-wrapper">
          <div class="developer-card animate-float">
            <!-- Sleek Header Badge -->
            <div class="card-top">
              <div class="emblem-wrapper">
                <div class="emblem-ring"></div>
                <span class="emblem-text">SK</span>
              </div>
              <div class="dev-title-wrap">
                <span class="dev-name">Suraj Khandge</span>
                <span class="dev-role">Full Stack Software Developer</span>
              </div>
            </div>

            <!-- Tech Ecosystem Visual Nodes -->
            <div class="tech-nodes-container">
              <div class="node-card">
                <div class="node-icon bg-blue">
                  <i class="devicon-dotnetcore-plain"></i>
                </div>
                <div class="node-info">
                  <span class="node-title">.NET Core &amp; Web API</span>
                  <span class="node-sub">Backend REST Architecture</span>
                </div>
              </div>

              <div class="node-card">
                <div class="node-icon bg-purple">
                  <i class="devicon-angularjs-plain"></i>
                </div>
                <div class="node-info">
                  <span class="node-title">Angular &amp; TypeScript</span>
                  <span class="node-sub">Reactive Frontend UI</span>
                </div>
              </div>

              <div class="node-card">
                <div class="node-icon bg-cyan">
                  <i class="devicon-microsoftsqlserver-plain"></i>
                </div>
                <div class="node-info">
                  <span class="node-title">SQL Server &amp; EF Core</span>
                  <span class="node-sub">Optimized Database Engine</span>
                </div>
              </div>
            </div>

            <!-- Minimal Architecture Flow -->
            <div class="arch-flow">
              <div class="flow-pill">Angular UI</div>
              <span class="flow-arrow">&bull;&bull;&bull;</span>
              <div class="flow-pill highlight">.NET Core API</div>
              <span class="flow-arrow">&bull;&bull;&bull;</span>
              <div class="flow-pill">SQL Server</div>
            </div>

            <!-- Floating Badge Overlays -->
            <div class="floating-badge badge-top-right">
              <span class="status-indicator"></span>
              <span>Available for Hire</span>
            </div>

            <div class="floating-badge badge-bottom-left">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16" class="text-blue">
                <polygon points="12 2 2 7 12 12 22 7 12 2"/>
                <polyline points="2 17 12 22 22 17"/>
                <polyline points="2 12 12 17 22 12"/>
              </svg>
              <span>Clean Architecture &amp; SOLID</span>
            </div>
          </div>
        </div>

        <!-- Right Side Factual Statistics (matching Figma layout) -->
        <div class="hero-stats-wrapper">
          <app-hero-stats></app-hero-stats>
        </div>
      </div>
    </section>
  `,
  styleUrls: ['./hero.component.scss']
})
export class HeroComponent {
  private portfolioService = inject(PortfolioService);
  profile = this.portfolioService.profile;
}
