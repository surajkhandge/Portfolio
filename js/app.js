/* ================================================
   SURAJ KHANDGE — PORTFOLIO VANILLA JAVASCRIPT ENGINE
   Includes: Dark/Light Mode Switch, Scroll Reveal, Project Modal, Contact Form
================================================ */

document.addEventListener('DOMContentLoaded', () => {
  initThemeEngine();
  initScrollReveal();
  initActiveNavHighlight();
  initMobileDrawer();
  initContactForm();
});

/* ------------------------------------------------
   1. DARK / LIGHT THEME SWITCHER ENGINE
------------------------------------------------ */
function initThemeEngine() {
  const toggleBtn = document.getElementById('themeToggleBtn');
  const themeIcon = document.getElementById('themeIcon');
  
  // Check stored theme or system preference
  const savedTheme = localStorage.getItem('portfolio-theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  let currentTheme = savedTheme || (systemPrefersDark ? 'dark' : 'dark'); // Default to dark for premium aesthetic
  document.documentElement.setAttribute('data-theme', currentTheme);
  updateThemeIcon(currentTheme, themeIcon);

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const activeTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = activeTheme === 'dark' ? 'light' : 'dark';
      
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('portfolio-theme', newTheme);
      updateThemeIcon(newTheme, themeIcon);
    });
  }
}

function updateThemeIcon(theme, iconEl) {
  if (!iconEl) return;
  if (theme === 'dark') {
    iconEl.className = 'bi bi-sun-fill';
    iconEl.parentElement.setAttribute('title', 'Switch to Light Theme');
  } else {
    iconEl.className = 'bi bi-moon-stars-fill';
    iconEl.parentElement.setAttribute('title', 'Switch to Dark Theme');
  }
}

/* ------------------------------------------------
   2. SCROLL REVEAL INTERSECTION OBSERVER
------------------------------------------------ */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
  
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.12 });
    
    elements.forEach(el => observer.observe(el));
  } else {
    elements.forEach(el => el.classList.add('visible'));
  }
}

/* ------------------------------------------------
   3. ACTIVE NAV LINK HIGHLIGHT & SCROLLING
------------------------------------------------ */
function initActiveNavHighlight() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link-item');

  window.addEventListener('scroll', () => {
    let current = '';
    const scrollPos = window.scrollY + 180;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

/* ------------------------------------------------
   4. MOBILE NAV DRAWER TOGGLE
------------------------------------------------ */
function initMobileDrawer() {
  const toggleBtn = document.getElementById('mobileToggleBtn');
  const drawer = document.getElementById('mobileDrawer');
  const mobileLinks = document.querySelectorAll('.mobile-link-item');

  if (!toggleBtn || !drawer) return;

  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    drawer.classList.toggle('open');
  });

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      drawer.classList.remove('open');
    });
  });

  document.addEventListener('click', (e) => {
    if (!drawer.contains(e.target) && !toggleBtn.contains(e.target)) {
      drawer.classList.remove('open');
    }
  });
}

/* ------------------------------------------------
   5. PROJECT CASE STUDY MODALS DATA & TRIGGER
------------------------------------------------ */
const projectsData = {
  taskflow: {
    id: 'taskflow',
    title: 'TaskFlow',
    subtitle: 'Task Management System',
    description: 'TaskFlow is a task management application developed using ASP.NET Core Web API and Angular to manage tasks, users, priorities and statuses. The application follows a structured architecture with separation of responsibilities between the API, business logic and data access layers.',
    technologies: ['ASP.NET Core Web API', 'C#', 'Entity Framework Core', 'SQL Server', 'Angular', 'Angular Material', 'TypeScript'],
    features: [
      'Task CRUD operations',
      'User and task management',
      'Priority and status management',
      'RESTful Web APIs',
      'Entity Framework Core Code First',
      'Angular Material UI',
      'Reactive Forms',
      'API integration',
      'DTO-based request and response models',
      'Dependency Injection',
      'Repository Pattern',
      'SQL Server database'
    ],
    contribution: 'Worked on API development, database integration, CRUD functionality, Angular UI development, API integration, validation and application-level architecture.'
  },
  agrotourism: {
    id: 'agrotourism',
    title: 'AgroTourism Portal',
    subtitle: 'Tourism Management System',
    description: 'AgroTourism is a tourism management application developed using ASP.NET MVC for managing farms, visitors, bookings and FarmOwner-related operations. The application uses SQL Server and ADO.NET for database-driven functionality.',
    technologies: ['ASP.NET MVC', 'C#', 'ADO.NET', 'SQL Server', 'HTML5', 'CSS3', 'Bootstrap', 'JavaScript', 'jQuery', 'AJAX'],
    features: [
      'Farm listing',
      'Farm search',
      'Visitor-related functionality',
      'Booking management',
      'FarmOwner module',
      'CRUD operations',
      'SQL Server Stored Procedures',
      'Responsive Razor Views',
      'AJAX-based operations',
      'Client-side validation',
      'Server-side validation',
      'Error handling'
    ],
    contribution: 'Worked on MVC-based application development, database operations using ADO.NET, SQL Server Stored Procedures, UI development, AJAX functionality, validation, debugging and module-level enhancements.'
  },
  gstcrmtrainer: {
    id: 'gstcrmtrainer',
    title: 'GSTCRMTrainer',
    subtitle: 'Desktop CRM Application',
    description: 'GSTCRMTrainer is a Windows Forms based CRM application developed using C#, ADO.NET and SQL Server for managing student-related information and notification functionality.',
    technologies: ['C#', 'Windows Forms', 'ADO.NET', 'SQL Server'],
    features: [
      'Student management',
      'Notification management',
      'CRUD operations',
      'Search functionality',
      'Filtering',
      'Reporting',
      'Data validation',
      'Parameterized SQL queries',
      'Exception handling',
      'Reusable WinForms components'
    ],
    contribution: 'Worked on Windows Forms UI development, database operations using ADO.NET, CRUD functionality, SQL queries, validation, search/filter functionality and debugging.'
  }
};

function openProjectModal(projectId) {
  const project = projectsData[projectId];
  if (!project) return;

  const modalTitle = document.getElementById('projectModalTitle');
  const modalSub = document.getElementById('projectModalSub');
  const modalDesc = document.getElementById('projectModalDesc');
  const modalTech = document.getElementById('projectModalTech');
  const modalFeatures = document.getElementById('projectModalFeatures');
  const modalContribution = document.getElementById('projectModalContribution');

  if (modalTitle) modalTitle.textContent = project.title;
  if (modalSub) modalSub.textContent = project.subtitle;
  if (modalDesc) modalDesc.textContent = project.description;

  if (modalTech) {
    modalTech.innerHTML = project.technologies.map(t => 
      `<span class="tech-badge me-1 mb-1"><i class="bi bi-cpu-fill text-primary"></i> ${t}</span>`
    ).join('');
  }

  if (modalFeatures) {
    modalFeatures.innerHTML = project.features.map(f => 
      `<li class="mb-2 d-flex align-items-start gap-2">
        <i class="bi bi-check-circle-fill text-success mt-1"></i>
        <span>${f}</span>
      </li>`
    ).join('');
  }

  if (modalContribution) {
    modalContribution.textContent = project.contribution || '';
  }

  const modalEl = document.getElementById('projectModal');
  if (modalEl && window.bootstrap && window.bootstrap.Modal) {
    const bsModal = new bootstrap.Modal(modalEl);
    bsModal.show();
  }
}

/* ------------------------------------------------
   6. CONTACT FORM SUBMISSION & FEEDBACK
------------------------------------------------ */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const formAlert = document.getElementById('contactFormAlert');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('contactName')?.value;
    const email = document.getElementById('contactEmail')?.value;
    const subject = document.getElementById('contactSubject')?.value;
    const message = document.getElementById('contactMessage')?.value;

    if (!name || !email || !message) {
      showFormAlert('Please fill out all required fields.', 'danger');
      return;
    }

    // Show temporary success state
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<span class="spinner-border spinner-border-sm me-2"></span>Sending...`;

    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = `<i class="bi bi-check-circle-fill"></i> Message Sent!`;
      showFormAlert('Thank you! Your message has been sent successfully. I will get back to you shortly.', 'success');
      form.reset();

      setTimeout(() => {
        submitBtn.innerHTML = originalText;
      }, 3000);
    }, 1000);
  });
}

function showFormAlert(message, type) {
  const alertEl = document.getElementById('contactFormAlert');
  if (!alertEl) return;
  
  alertEl.className = `alert alert-${type} alert-dismissible fade show rounded-3 mb-4`;
  alertEl.innerHTML = `
    <span>${message}</span>
    <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
  `;
  alertEl.classList.remove('d-none');
}

// Global helper for opening modal from HTML inline onclick
window.openProjectModal = openProjectModal;
