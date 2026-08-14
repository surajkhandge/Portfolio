import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';

@Component({
  selector: 'app-hero-stats',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="stats-container">
      @for (stat of stats; track stat.label) {
        <div class="stat-card">
          <div class="stat-value">{{ stat.value }}</div>
          <div class="stat-label">{{ stat.label }}</div>
        </div>
      }
    </div>
  `,
  styleUrls: ['./hero-stats.component.scss']
})
export class HeroStatsComponent {
  private portfolioService = inject(PortfolioService);
  stats = this.portfolioService.stats;
}
