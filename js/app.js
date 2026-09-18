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
  gstagroconnect: {
    id: 'gstagroconnect',
    title: 'GSTAgroConnect',
    subtitle: 'AgroTourism Platform',
    role: 'Team Lead',
    description: 'An AgroTourism platform containing Visitor and FarmOwner modules for farmhouse search, listings, booking management, and related functionality.',
    technologies: ['C#', 'ASP.NET Core', 'Entity Framework Core', 'SQL Server', 'Angular', 'REST API', 'Bootstrap', 'jQuery', 'AJAX'],
    features: [
      'Farmhouse search',
      'Farmhouse listings',
      'Farmhouse details',
      'Wishlist',
      'Booking management',
      'Room selection',
      'Activities',
      'Food services',
      'Guest details',
      'Booking summary',
      'Payment-related functionality'
    ],
    contribution: 'Developed Visitor and FarmOwner modules. Developed and integrated RESTful Web APIs. Implemented CRUD operations using ASP.NET Core Web API and Entity Framework Core. Used LINQ, DTOs and SQL Server for database operations. Implemented booking workflows and business validations. Implemented exception handling, dependency injection and repository pattern. Integrated Angular frontend with RESTful APIs. Worked on responsive UI using Angular, HTML5, CSS3, Bootstrap, JavaScript, jQuery and AJAX. Performed debugging, API testing, SQL query optimization and defect fixing.'
  },
  gstexamengine: {
    id: 'gstexamengine',
    title: 'GSTExamEngine',
    subtitle: 'Test Management System',
    role: 'Team Member',
    description: 'A Test Management System for different types of assessments including psychological tests, aptitude tests, IQ tests, and personality-based assessments.',
    technologies: ['ASP.NET MVC', 'C#', 'ADO.NET', 'SQL Server', 'HTML5', 'CSS3', 'Bootstrap', 'JavaScript', 'jQuery', 'AJAX'],
    features: [
      'Psychological tests',
      'Aptitude tests',
      'IQ tests',
      'Personality-based assessments',
      'Test selection',
      'Question navigation',
      'Timer handling',
      'Answer submission',
      'Test completion',
      'Result management',
      'Score and percentage calculation/display',
      'Section-wise performance',
      'Assessment reports',
      'Test history',
      'Search and filtering'
    ],
    contribution: 'Developed User Test Management module. Implemented test workflows. Implemented result and test history functionality. Developed search and filtering. Performed CRUD operations, database integration, validation, exception handling and debugging.'
  },
  gstsoullink: {
    id: 'gstsoullink',
    title: 'GSTSoulLink',
    subtitle: 'Matrimony & Matchmaking',
    role: 'Team Member',
    description: 'A matrimony and matchmaking web application for user registration, profile management, partner search, and matching functionality.',
    technologies: ['ASP.NET MVC', 'C#', 'ADO.NET', 'SQL Server', 'HTML5', 'CSS3', 'Bootstrap', 'JavaScript', 'jQuery', 'AJAX'],
    features: [
      'User registration',
      'Login',
      'Profile management',
      'Partner search',
      'Matchmaking',
      'Communication',
      'OTP verification',
      'Forgot password',
      'Password reset',
      'Multi-step profile creation',
      'Partner preferences',
      'Profile gallery',
      'Interests',
      'Basic search',
      'Advanced search',
      'Matching functionality'
    ],
    contribution: 'Developed matrimony workflows. Implemented authentication workflows. Developed profile and partner preference functionality. Implemented CRUD operations and database functionality. Worked with SQL Server and Stored Procedures. Developed responsive interfaces. Performed validation, exception handling, debugging and defect fixing.'
  },
  gstvisitflow: {
    id: 'gstvisitflow',
    title: 'GSTVisitFlow',
    subtitle: 'Visitor Management System',
    role: 'Team Member',
    description: 'A desktop-based Visitor Management System for visitor registration, appointment management, approval, check-in, and reporting.',
    technologies: ['C#', 'WinForms', 'ADO.NET', 'SQL Server'],
    features: [
      'Receptionist module',
      'Administrator module',
      'Admin module',
      'Visitor registration',
      'Appointment management',
      'Approval',
      'Rejection',
      'Check-in',
      'Cancellation',
      'Dashboard',
      'Calendar',
      'Search',
      'Filtering',
      'Reporting',
      'Visitor tracking'
    ],
    contribution: 'Developed desktop functionality using C# and WinForms. Implemented visitor registration and appointment workflows. Implemented CRUD operations and database integration. Added validation and exception handling. Developed reusable WinForms components. Worked on debugging and application maintenance.'
  }
};

function openProjectModal(projectId) {
  const project = projectsData[projectId];
  if (!project) return;

  const modalTitle = document.getElementById('projectModalTitle');
  const modalSub = document.getElementById('projectModalSub');
  const modalDesc = document.getElementById('projectModalDesc');
  const modalRole = document.getElementById('projectModalRole');
  const modalTech = document.getElementById('projectModalTech');
  const modalFeatures = document.getElementById('projectModalFeatures');
  const modalContribution = document.getElementById('projectModalContribution');

  if (modalTitle) modalTitle.textContent = project.title;
  if (modalSub) modalSub.textContent = project.subtitle;
  if (modalDesc) modalDesc.textContent = project.description;
  if (modalRole) modalRole.textContent = project.role;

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
