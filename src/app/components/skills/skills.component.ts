import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';
import { TechBadge } from '../../models/portfolio.model';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="skills" class="skills-section">
      <!-- Background Ambient Glow -->
      <div class="glow-effect glow-purple skills-glow animate-pulse-glow"></div>

      <div class="container relative z-10">
        <!-- Section Header -->
        <div class="section-header">
          <div class="section-badge">TECHNICAL EXPERTISE</div>
          <h2 class="section-title text-gradient">What I Work With</h2>
          <p class="section-subtitle">
            Comprehensive full-stack tech stack spanning backend .NET ecosystems, modern Angular frontend architectures, and optimized SQL Server databases.
          </p>
        </div>

        <!-- 6 Expertise Category Cards Grid (Requirement 8) -->
        <div class="expertise-grid">
          @for (cat of skillCategories; track cat.title) {
            <div class="glass-card expertise-card">
              <div class="card-header">
                <div class="card-icon">
                  <svg [ngSwitch]="cat.icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <ng-container *ngSwitchCase="'code-2'">
                      <polyline points="16 18 22 12 16 6"/>
                      <polyline points="8 6 2 12 8 18"/>
                    </ng-container>
                    <ng-container *ngSwitchCase="'layout'">
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                      <line x1="3" y1="9" x2="21" y2="9"/>
                      <line x1="9" y1="21" x2="9" y2="9"/>
                    </ng-container>
                    <ng-container *ngSwitchCase="'database'">
                      <ellipse cx="12" cy="5" rx="9" ry="3"/>
                      <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/>
                      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
                    </ng-container>
                    <ng-container *ngSwitchCase="'server'">
                      <rect x="2" y="2" width="20" height="8" rx="2" ry="2"/>
                      <rect x="2" y="14" width="20" height="8" rx="2" ry="2"/>
                      <line x1="6" y1="6" x2="6.01" y2="6"/>
                      <line x1="6" y1="18" x2="6.01" y2="18"/>
                    </ng-container>
                    <ng-container *ngSwitchCase="'monitor'">
                      <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
                      <line x1="8" y1="21" x2="16" y2="21"/>
                      <line x1="12" y1="17" x2="12" y2="21"/>
                    </ng-container>
                    <ng-container *ngSwitchDefault>
                      <circle cx="12" cy="12" r="10"/>
                      <path d="M12 8v4l3 3"/>
                    </ng-container>
                  </svg>
                </div>
                <h3>{{ cat.title }}</h3>
              </div>

              <div class="skills-list">
                @for (skill of cat.skills; track skill) {
                  <div class="skill-item">
                    <span class="skill-dot"></span>
                    <span class="skill-name">{{ skill }}</span>
                  </div>
                }
              </div>
            </div>
          }
        </div>

        <!-- Technology Showcase Badges Grid (Requirement 9) -->
        <div class="tech-showcase-container">
          <div class="showcase-header">
            <h3>Technology Showcase</h3>
            <div class="category-filters">
              <button 
                class="filter-btn" 
                [class.active]="selectedCategory() === 'All'"
                (click)="setCategory('All')">
                All Stack
              </button>
              <button 
                class="filter-btn" 
                [class.active]="selectedCategory() === 'Backend'"
                (click)="setCategory('Backend')">
                Backend
              </button>
              <button 
                class="filter-btn" 
                [class.active]="selectedCategory() === 'Frontend'"
                (click)="setCategory('Frontend')">
                Frontend
              </button>
              <button 
                class="filter-btn" 
                [class.active]="selectedCategory() === 'Database'"
                (click)="setCategory('Database')">
                Database
              </button>
              <button 
                class="filter-btn" 
                [class.active]="selectedCategory() === 'Tools & Concepts'"
                (click)="setCategory('Tools & Concepts')">
                Tools
              </button>
            </div>
          </div>

          <div class="badges-grid">
            @for (badge of filteredBadges(); track badge.name) {
              <div class="tech-badge-card" [class.highlight]="badge.highlight">
                <i [class]="badge.icon + ' badge-icon colored'"></i>
                <span class="badge-title">{{ badge.name }}</span>
                <span class="badge-cat">{{ badge.category }}</span>
              </div>
            }
          </div>
        </div>
      </div>
    </section>
  `,
  styleUrls: ['./skills.component.scss']
})
export class SkillsComponent {
  private portfolioService = inject(PortfolioService);
  skillCategories = this.portfolioService.skillCategories;
  allBadges = this.portfolioService.techBadges;

  selectedCategory = signal<string>('All');

  setCategory(cat: string) {
    this.selectedCategory.set(cat);
  }

  filteredBadges(): TechBadge[] {
    const cat = this.selectedCategory();
    if (cat === 'All') return this.allBadges;
    return this.allBadges.filter(b => b.category === cat);
  }
}
