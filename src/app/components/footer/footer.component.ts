import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <footer class="footer">
      <div class="container footer-container">
        <!-- Brand Info -->
        <div class="footer-brand">
          <a href="#hero" class="logo">
            <span class="logo-accent">SUR</span>aj<span class="logo-dot">.</span>
          </a>
          <div class="title-sub">{{ profile.title }}</div>
        </div>

        <!-- Links -->
        <div class="footer-links">
          <a [href]="profile.linkedin" target="_blank" rel="noopener noreferrer" class="footer-link">LinkedIn</a>
          <a [href]="'mailto:' + profile.email" class="footer-link">Email</a>
          <a [href]="'tel:' + profile.phone" class="footer-link">Phone (+91 {{ profile.phone }})</a>
          <a [href]="profile.cvPath" download="Suraj_Khandge_CV.pdf" target="_blank" class="footer-link">Download CV</a>
        </div>

        <!-- Copyright -->
        <div class="footer-copyright">
          &copy; 2026 Suraj Khandge. All rights reserved.
        </div>
      </div>
    </footer>
  `,
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent {
  private portfolioService = inject(PortfolioService);
  profile = this.portfolioService.profile;
}
