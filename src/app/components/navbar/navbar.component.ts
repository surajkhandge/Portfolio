import { Component, HostListener, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="navbar" [class.navbar-scrolled]="isScrolled()">
      <div class="container navbar-container">
        <!-- Simple Clean Navbar Brand -->
        <a href="#hero" class="nav-brand">
          <span>Suraj Khandge</span>
        </a>

        <!-- Desktop Navigation Links -->
        <nav class="nav-menu">
          <a href="#hero" class="nav-link" (click)="closeMobileMenu()">Home</a>
          <a href="#about" class="nav-link" (click)="closeMobileMenu()">About</a>
          <a href="#skills" class="nav-link" (click)="closeMobileMenu()">Skills</a>
          <a href="#experience" class="nav-link" (click)="closeMobileMenu()">Experience</a>
          <a href="#projects" class="nav-link" (click)="closeMobileMenu()">Projects</a>
          <a href="#education" class="nav-link" (click)="closeMobileMenu()">Education</a>
          <a href="#contact" class="nav-link" (click)="closeMobileMenu()">Contact</a>
        </nav>

        <!-- Right Side Action -->
        <div class="nav-actions">
          <a href="assets/resume/Suraj-Khandge-Resume.pdf" download="Suraj_Khandge_CV.pdf" target="_blank" class="btn btn-outline-glow cv-btn">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="7 10 12 15 17 10"/>
              <line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
            <span>Download CV</span>
          </a>

          <!-- Mobile Toggle Hamburger -->
          <button class="mobile-toggle" (click)="toggleMobileMenu()" [class.is-active]="mobileMenuOpen()" aria-label="Toggle Navigation">
            <span class="bar"></span>
            <span class="bar"></span>
            <span class="bar"></span>
          </button>
        </div>
      </div>

      <!-- Mobile Navigation Drawer -->
      <div class="mobile-drawer" [class.is-open]="mobileMenuOpen()">
        <nav class="mobile-nav-links">
          <a href="#hero" class="mobile-link" (click)="closeMobileMenu()">Home</a>
          <a href="#about" class="mobile-link" (click)="closeMobileMenu()">About</a>
          <a href="#skills" class="mobile-link" (click)="closeMobileMenu()">Skills</a>
          <a href="#experience" class="mobile-link" (click)="closeMobileMenu()">Experience</a>
          <a href="#projects" class="mobile-link" (click)="closeMobileMenu()">Projects</a>
          <a href="#education" class="mobile-link" (click)="closeMobileMenu()">Education</a>
          <a href="#contact" class="mobile-link" (click)="closeMobileMenu()">Contact</a>
          <a href="assets/resume/Suraj-Khandge-Resume.pdf" download="Suraj_Khandge_CV.pdf" target="_blank" class="btn btn-primary mobile-cv-btn" (click)="closeMobileMenu()">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="7 10 12 15 17 10"/>
              <line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
            <span>Download CV</span>
          </a>
        </nav>
      </div>
    </header>
  `,
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent {
  isScrolled = signal(false);
  mobileMenuOpen = signal(false);

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled.set(window.scrollY > 30);
  }

  toggleMobileMenu() {
    this.mobileMenuOpen.update(val => !val);
  }

  closeMobileMenu() {
    this.mobileMenuOpen.set(false);
  }
}
