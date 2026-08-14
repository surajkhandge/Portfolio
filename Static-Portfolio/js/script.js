/* ================================================
   MASTER JAVASCRIPT - SURAJ KHANDGE PORTFOLIO
   Features: Theme Switcher, Scroll Reveal, Tech Stack Filters,
   Dynamic Project Modals, Experience Renderer, Form Validation Toast
================================================ */

// 1. CV DATA SOURCE OF TRUTH
const profileInfo = {
    name: "Suraj Khandge",
    title: "Full Stack .NET Developer",
    experience: "1.8+ Years",
    company: "GayaSoft Technologies PVT. LTD, Pune",
    role: "Software Developer",
    duration: "Dec 2024 – Present",
    email: "surajkhandge1@gmail.com",
    phone: "9022477695",
    linkedin: "https://linkedin.com/in/suraj-khandge-452732258",
    resumePath: "assets/resume/Suraj-Khandge-Resume.pdf",
    photoPath: "assets/suraj-photo.jpg"
};

const skillsCategories = [
    {
        category: "Languages",
        icon: "bi-code-slash",
        skills: ["C#", "JavaScript", "TypeScript", "SQL"]
    },
    {
        category: "Frameworks",
        icon: "bi-layers-half",
        skills: ["ASP.NET Core Web API", "ASP.NET MVC", "Angular", "Entity Framework Core", "WinForms"]
    },
    {
        category: "Frontend",
        icon: "bi-window-sidebar",
        skills: ["HTML5", "CSS3", "Bootstrap", "jQuery", "AJAX"]
    },
    {
        category: "Backend & Tech",
        icon: "bi-gear-wide-connected",
        skills: ["ADO.NET", "RESTful APIs", "Web API"]
    },
    {
        category: "Database",
        icon: "bi-database",
        skills: ["Microsoft SQL Server", "Stored Procedures", "Views", "Triggers"]
    },
    {
        category: "Dev Tools",
        icon: "bi-tools",
        skills: ["Visual Studio", "VS Code", "SQL Server Management Studio", "Git"]
    },
    {
        category: "Core Concepts",
        icon: "bi-cpu",
        skills: ["OOP", "SOLID Principles", "MVC Pattern", "REST Architecture", "Agile/Scrum"]
    }
];

const techWallData = [
    { name: "C#", category: "backend", icon: "bi-filetype-cs" },
    { name: "ASP.NET Core", category: "backend", icon: "bi-lightning-charge-fill" },
    { name: "ASP.NET MVC", category: "backend", icon: "bi-layers-fill" },
    { name: "Web API", category: "backend", icon: "bi-diagram-3-fill" },
    { name: "EF Core", category: "backend", icon: "bi-cpu-fill" },
    { name: "ADO.NET", category: "backend", icon: "bi-hdd-stack-fill" },
    { name: "Angular", category: "frontend", icon: "bi-shield-check" },
    { name: "TypeScript", category: "frontend", icon: "bi-code" },
    { name: "JavaScript", category: "frontend", icon: "bi-filetype-js" },
    { name: "HTML5", category: "frontend", icon: "bi-filetype-html" },
    { name: "CSS3", category: "frontend", icon: "bi-filetype-css" },
    { name: "Bootstrap", category: "frontend", icon: "bi-bootstrap-fill" },
    { name: "jQuery", category: "frontend", icon: "bi-code-slash" },
    { name: "AJAX", category: "frontend", icon: "bi-arrow-repeat" },
    { name: "SQL Server", category: "database", icon: "bi-database-fill" },
    { name: "Git", category: "tools", icon: "bi-git" },
    { name: "Visual Studio", category: "tools", icon: "bi-terminal-fill" },
    { name: "VS Code", category: "tools", icon: "bi-code-square" }
];

const experienceData = {
    company: "GayaSoft Technologies PVT. LTD, Pune",
    role: "Software Developer",
    date: "Dec 2024 – Present",
    responsibilities: [
        "Developed and maintained web and desktop applications using ASP.NET MVC, ASP.NET Core Web API, C#, Angular, and SQL Server.",
        "Designed and implemented RESTful APIs for seamless integration between frontend and backend systems.",
        "Developed responsive and user-friendly interfaces using HTML5, CSS3, Bootstrap, JavaScript, jQuery, and Angular.",
        "Implemented secure CRUD operations using ADO.NET and Entity Framework Core with SQL Server.",
        "Created and optimized complex SQL queries, Stored Procedures, Views, and database objects for high performance.",
        "Applied Object-Oriented Programming (OOP), SOLID Principles, and MVC Architecture to build clean, maintainable codebases.",
        "Performed debugging, bug fixing, code enhancements, and application performance optimization.",
        "Participated in requirement analysis, feature development, testing, and deployment activities.",
        "Collaborated with developers, testers, and team leads in an Agile/Scrum environment.",
        "Managed source code using Git and adhered to software engineering standards."
    ]
};

const projectsData = [
    {
        id: "taskflow",
        number: "01",
        title: "TaskFlow",
        category: "Task Management System",
        isFeatured: true,
        iconClass: "bi-check2-square",
        description: "A comprehensive task management web application engineered using ASP.NET Core Web API and Angular following Clean Architecture principles.",
        technologies: ["ASP.NET Core Web API", "C#", "Entity Framework Core", "SQL Server", "Angular", "Angular Material"],
        features: [
            "Engineered RESTful Web APIs using Clean Architecture and Repository Pattern",
            "Implemented Dependency Injection and EF Core (Code-First approach)",
            "Integrated secure JWT authentication and role-based authorization",
            "Built responsive Angular UI using Angular Material and Reactive Forms",
            "Developed standardized API response models with DTOs",
            "Centralized exception handling, validation, and logging mechanisms"
        ]
    },
    {
        id: "agrotourism",
        number: "02",
        title: "AgroTourism Portal",
        category: "Tourism Management System",
        isFeatured: false,
        iconClass: "bi-tree-fill",
        description: "A full-fledged tourism management platform serving Visitor and FarmOwner modules with interactive booking & farm listing management.",
        technologies: ["ASP.NET MVC", "C#", "ADO.NET", "SQL Server", "HTML5", "CSS3", "Bootstrap", "jQuery", "AJAX"],
        features: [
            "Architected scalable Visitor and FarmOwner modules in ASP.NET MVC",
            "Implemented farm search, listing management, and visitor booking engines",
            "Rendered responsive Razor Views utilizing Bootstrap, jQuery, and AJAX",
            "Executed high-performance CRUD operations using ADO.NET & SQL Stored Procedures",
            "Applied client-side and server-side validations with robust exception handling",
            "Optimized SQL query performance for rapid data retrieval"
        ]
    },
    {
        id: "gstcrmtrainer",
        number: "03",
        title: "GSTCRMTrainer",
        category: "Desktop CRM Application",
        isFeatured: false,
        iconClass: "bi-display-fill",
        description: "An enterprise desktop CRM solution built with C# Windows Forms and ADO.NET for student placement and notification tracking.",
        technologies: ["C#", "Windows Forms", "ADO.NET", "SQL Server"],
        features: [
            "Designed Placed Student Management and Notification Management modules",
            "Engineered secure CRUD operations utilizing parameterized SQL queries",
            "Implemented search, filtering, reporting, and data validation features",
            "Applied exception handling and input validation for data reliability",
            "Architected reusable WinForms controls following layered architecture standards"
        ]
    }
];

// 2. DOM CONTENT LOAD INITIALIZATION
document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    renderSkills();
    renderTechWall('all');
    setupTechWallFilters();
    renderExperience();
    renderProjects();
    setupNavbarScroll();
    setupScrollReveal();
    setupContactForm();
});

// 3. THEME SWITCHER
function initTheme() {
    const toggleBtn = document.getElementById("theme-toggle-btn");
    const storedTheme = localStorage.getItem("theme") || "light";
    setTheme(storedTheme);

    if (toggleBtn) {
        toggleBtn.addEventListener("click", () => {
            const currentTheme = document.documentElement.getAttribute("data-theme");
            const newTheme = currentTheme === "dark" ? "light" : "dark";
            setTheme(newTheme);
        });
    }
}

function setTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
    const toggleBtn = document.getElementById("theme-toggle-btn");
    if (toggleBtn) {
        toggleBtn.innerHTML = theme === "dark" 
            ? `<i class="bi bi-sun-fill text-warning"></i>` 
            : `<i class="bi bi-moon-stars-fill"></i>`;
    }
}

// 4. RENDER FUNCTIONS

function renderSkills() {
    const container = document.getElementById("skills-container");
    if (!container) return;

    container.innerHTML = skillsCategories.map((cat, idx) => `
        <div class="col-lg-4 col-md-6 mb-4 reveal reveal-d${(idx % 4) + 1}">
            <div class="card-custom">
                <div class="d-flex align-items-center gap-2.5 mb-3">
                    <i class="bi ${cat.icon} fs-4 text-primary"></i>
                    <h3 class="h5 fw-bold mb-0">${cat.category}</h3>
                </div>
                <div class="d-flex flex-wrap gap-2">
                    ${cat.skills.map(s => `<span class="stack-pill"><span class="pill-dot"></span>${s}</span>`).join('')}
                </div>
            </div>
        </div>
    `).join('');
}

function renderTechWall(filter = 'all') {
    const container = document.getElementById("tech-wall-container");
    if (!container) return;

    const filtered = filter === 'all' 
        ? techWallData 
        : techWallData.filter(t => t.category === filter);

    container.innerHTML = filtered.map(t => `
        <div class="tech-grid-item">
            <i class="bi ${t.icon} tech-grid-icon"></i>
            <div class="tech-grid-name">${t.name}</div>
        </div>
    `).join('');
}

function setupTechWallFilters() {
    const filterBtns = document.querySelectorAll(".tech-filter-btn");
    filterBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            filterBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            const filter = btn.getAttribute("data-filter");
            renderTechWall(filter);
        });
    });
}

function renderExperience() {
    const container = document.getElementById("experience-container");
    if (!container) return;

    container.innerHTML = `
        <div class="exp-card-master reveal reveal-scale">
            <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
                <div>
                    <h3 class="h4 fw-bold mb-1">${experienceData.role}</h3>
                    <div class="text-primary fw-semibold fs-5"><i class="bi bi-building me-1"></i> ${experienceData.company}</div>
                </div>
                <span class="exp-badge"><i class="bi bi-calendar3"></i> ${experienceData.date}</span>
            </div>

            <hr style="border-color: var(--border-color); margin: 1.2rem 0;" />

            <h5 class="fw-bold fs-6 text-uppercase tracking-wider mb-3 text-muted">Roles & Key Responsibilities</h5>

            <ul class="exp-responsibilities-list">
                ${experienceData.responsibilities.map(r => `<li>${r}</li>`).join('')}
            </ul>

            <div class="d-flex flex-wrap gap-2 mt-4">
                <span class="stack-pill"><span class="pill-dot"></span>ASP.NET Core Web API</span>
                <span class="stack-pill"><span class="pill-dot"></span>ASP.NET MVC</span>
                <span class="stack-pill"><span class="pill-dot"></span>Angular</span>
                <span class="stack-pill"><span class="pill-dot"></span>C#</span>
                <span class="stack-pill"><span class="pill-dot"></span>Entity Framework Core</span>
                <span class="stack-pill"><span class="pill-dot"></span>SQL Server</span>
                <span class="stack-pill"><span class="pill-dot"></span>WinForms</span>
            </div>
        </div>
    `;
}

function renderProjects() {
    const container = document.getElementById("projects-container");
    if (!container) return;

    container.innerHTML = projectsData.map((p, idx) => `
        <div class="col-lg-4 col-md-6 reveal reveal-d${idx + 1}">
            <div class="project-card-master">
                <div class="project-preview-header">
                    <i class="bi ${p.iconClass} project-preview-icon"></i>
                    ${p.isFeatured ? `<span class="project-featured-tag"><i class="bi bi-star-fill me-1"></i> Featured</span>` : ''}
                </div>

                <div class="project-card-body">
                    <div class="text-uppercase text-primary fw-bold small mb-1">${p.number} — ${p.category}</div>
                    <h3 class="h4 fw-bold mb-2">${p.title}</h3>
                    <p class="text-muted small mb-3 flex-grow-1">${p.description}</p>

                    <div class="d-flex flex-wrap gap-1.5 mb-4">
                        ${p.technologies.slice(0, 4).map(t => `<span class="stack-pill py-1 px-2" style="font-size: 0.7rem;">${t}</span>`).join('')}
                        ${p.technologies.length > 4 ? `<span class="stack-pill py-1 px-2" style="font-size: 0.7rem;">+${p.technologies.length - 4} more</span>` : ''}
                    </div>

                    <button class="btn btn-hero-outline w-100 py-2 fs-6" onclick="openProjectModal('${p.id}')">
                        View Project Details <i class="bi bi-arrow-right ms-1"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// 5. PROJECT MODAL POPUP
window.openProjectModal = function(projectId) {
    const project = projectsData.find(p => p.id === projectId);
    if (!project) return;

    document.getElementById("modalProjectCategory").innerText = `${project.number} — ${project.category}`;
    document.getElementById("modalProjectTitle").innerText = project.title;
    document.getElementById("modalProjectDescription").innerText = project.description;

    document.getElementById("modalProjectTech").innerHTML = project.technologies.map(t => 
        `<span class="stack-pill">${t}</span>`
    ).join('');

    document.getElementById("modalProjectFeatures").innerHTML = project.features.map(f => 
        `<li class="mb-2 text-muted"><i class="bi bi-check2-circle text-primary me-2 fs-6"></i>${f}</li>`
    ).join('');

    const modal = new bootstrap.Modal(document.getElementById("projectModal"));
    modal.show();
};

// 6. NAVBAR & SCROLLSPY
function setupNavbarScroll() {
    const nav = document.getElementById("mainNav");
    const navLinks = document.querySelectorAll(".nav-link");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 40) {
            nav.classList.add("scrolled");
        } else {
            nav.classList.remove("scrolled");
        }

        // Active Section ScrollSpy
        const sections = document.querySelectorAll("section[id]");
        const scrollY = window.pageYOffset;

        sections.forEach(sec => {
            const secHeight = sec.offsetHeight;
            const secTop = sec.offsetTop - 120;
            const secId = sec.getAttribute("id");

            if (scrollY > secTop && scrollY <= secTop + secHeight) {
                navLinks.forEach(link => {
                    link.classList.remove("active-link");
                    if (link.getAttribute("href") === `#${secId}`) {
                        link.classList.add("active-link");
                    }
                });
            }
        });
    });
}

// 7. SCROLL REVEAL OBSERVER
function setupScrollReveal() {
    const revealElements = document.querySelectorAll(".reveal, .reveal-left, .reveal-right, .reveal-scale");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    }, { threshold: 0.12 });

    revealElements.forEach(el => observer.observe(el));
}

// 8. CONTACT FORM HANDLER
function setupContactForm() {
    const form = document.getElementById("contact-form");
    if (!form) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const name = document.getElementById("contactName").value;
        const email = document.getElementById("contactEmail").value;
        const subject = document.getElementById("contactSubject").value;

        // Show Toast Notification
        const toast = document.getElementById("toast-alert");
        document.getElementById("toast-title").innerText = `Thank you, ${name}!`;
        document.getElementById("toast-body").innerText = `Your message regarding "${subject}" has been noted. Suraj will email you back at ${email}.`;

        toast.classList.add("show");
        form.reset();

        setTimeout(() => {
            toast.classList.remove("show");
        }, 5000);
    });
}
