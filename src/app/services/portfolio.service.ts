import { Injectable, signal } from '@angular/core';
import { Project, SkillCategory, TechBadge, Experience, Education } from '../models/portfolio.model';

@Injectable({
  providedIn: 'root'
})
export class PortfolioService {
  readonly profile = {
    name: 'Suraj Khandge',
    title: 'Full Stack .NET Developer',
    experience: '1.8+ Years',
    currentCompany: 'GayaSoft Technologies PVT. LTD, Pune',
    currentRole: 'Software Developer',
    period: 'Dec 2024 – Present',
    email: 'surajkhandge1@gmail.com',
    phone: '+91 9022477695',
    linkedin: 'https://linkedin.com/in/suraj-khandge-452732258',
    linkedinHandle: 'suraj-khandge-452732258',
    location: 'Pune, Maharashtra, India',
    cvPath: 'assets/resume/Suraj-Khandge-Resume.pdf',
    summary: `Full Stack Software Developer with 1.8+ years of hands-on experience building web and desktop applications using C#, ASP.NET Core, Web API, Angular, SQL Server, and WinForms. I focus on developing reliable applications, RESTful APIs, database-driven solutions, responsive interfaces, and maintainable software using object-oriented and clean coding practices.`
  };

  readonly stats = [
    { label: 'Years Experience', value: '1.8+' },
    { label: 'Featured Projects', value: '3' },
    { label: 'Backend', value: 'ASP.NET Core' },
    { label: 'Frontend', value: 'Angular' }
  ];

  readonly projects: Project[] = [
    {
      id: 'taskflow',
      title: 'TaskFlow',
      category: 'Task Management System',
      tagline: 'Structured & Maintainable Task Management Platform',
      description: 'A task management application built using ASP.NET Core Web API and Angular for managing tasks, users, priorities and statuses through a structured and maintainable application architecture.',
      technologies: [
        'ASP.NET Core Web API',
        'C#',
        'Entity Framework Core',
        'SQL Server',
        'Angular',
        'Angular Material',
        'TypeScript'
      ],
      featured: true,
      type: 'web-api-angular',
      gradientBg: 'linear-gradient(135deg, rgba(59, 130, 246, 0.25) 0%, rgba(139, 92, 246, 0.25) 100%)',
      features: [
        'Developed RESTful Web APIs for task and user management.',
        'Implemented CRUD operations using Entity Framework Core Code First.',
        'Used Repository Pattern and Dependency Injection for separation of concerns.',
        'Applied Clean Architecture principles for organizing application layers.',
        'Implemented DTOs for request and response models.',
        'Created standardized API response handling.',
        'Developed Angular UI using standalone components and Angular Material.',
        'Implemented Reactive Forms for data entry and validation.',
        'Integrated Angular frontend with ASP.NET Core Web API.',
        'Used SQL Server for application data management.'
      ],
      architecture: [
        'Clean Architecture principles for organizing application layers',
        'Repository Pattern & Dependency Injection',
        'Entity Framework Core Code First Migrations',
        'Angular standalone component architecture'
      ],
      responsibilities: [
        'Developed RESTful Web APIs for task and user management',
        'Implemented CRUD operations using EF Core Code First',
        'Applied Repository Pattern and Dependency Injection',
        'Crafted Angular UI with standalone components and Reactive Forms',
        'Integrated Angular frontend with ASP.NET Core backend'
      ]
    },
    {
      id: 'agrotourism-portal',
      title: 'AgroTourism Portal',
      category: 'Tourism Management System',
      tagline: 'Tourism Platform for Farms, Visitors & Bookings',
      description: 'A tourism management platform developed using ASP.NET MVC for managing farms, visitors, bookings and FarmOwner-related operations.',
      technologies: [
        'ASP.NET MVC',
        'C#',
        'ADO.NET',
        'SQL Server',
        'HTML5',
        'CSS3',
        'Bootstrap',
        'JavaScript',
        'jQuery',
        'AJAX'
      ],
      featured: false,
      type: 'mvc',
      gradientBg: 'linear-gradient(135deg, rgba(16, 185, 129, 0.2) 0%, rgba(59, 130, 246, 0.25) 100%)',
      features: [
        'Developed and maintained Visitor and FarmOwner modules.',
        'Implemented farm listing and search functionality.',
        'Worked on booking-related functionality and farm room management.',
        'Developed CRUD operations using ADO.NET.',
        'Used SQL Server Stored Procedures for database operations.',
        'Developed responsive Razor Views using HTML5, CSS3 and Bootstrap.',
        'Used jQuery and AJAX for asynchronous UI operations.',
        'Implemented validation and error handling.',
        'Worked with SQL queries, Stored Procedures and database-driven application functionality.',
        'Improved UI consistency and responsiveness across application modules.'
      ],
      architecture: [
        'ASP.NET MVC pattern',
        'ADO.NET for data access execution',
        'SQL Server Stored Procedures for database operations',
        'jQuery and AJAX for asynchronous UI updates'
      ],
      responsibilities: [
        'Developed Visitor and FarmOwner modules',
        'Implemented farm listing, search, and booking features',
        'Developed ADO.NET CRUD operations and SQL Stored Procedures',
        'Built responsive Razor Views with validation'
      ]
    },
    {
      id: 'gstcrmtrainer',
      title: 'GSTCRMTrainer',
      category: 'Desktop CRM Application',
      tagline: 'Desktop CRM for Student & Notification Management',
      description: 'A desktop CRM application developed using C# Windows Forms, ADO.NET and SQL Server for managing student-related information and notification functionality.',
      technologies: [
        'C#',
        'Windows Forms',
        'ADO.NET',
        'SQL Server'
      ],
      featured: false,
      type: 'desktop',
      gradientBg: 'linear-gradient(135deg, rgba(236, 72, 153, 0.2) 0%, rgba(139, 92, 246, 0.25) 100%)',
      features: [
        'Developed Windows Forms screens for application modules.',
        'Implemented CRUD operations using ADO.NET.',
        'Worked with SQL Server for data storage and retrieval.',
        'Implemented parameterized SQL queries.',
        'Added search and filtering functionality.',
        'Worked on student management functionality.',
        'Worked on notification management functionality.',
        'Implemented data validation and exception handling.',
        'Used reusable components and structured application code.'
      ],
      architecture: [
        'Windows Forms layered application structure',
        'Parameterized ADO.NET data access',
        'SQL Server database integration',
        'Reusable WinForms UI components'
      ],
      responsibilities: [
        'Developed WinForms screens for CRM modules',
        'Implemented ADO.NET CRUD with parameterized queries',
        'Added search, filtering, and notification management',
        'Handled data validation and exception handling'
      ]
    }
  ];

  readonly skillCategories: SkillCategory[] = [
    {
      title: 'Languages',
      skills: ['C#', 'JavaScript', 'TypeScript', 'SQL'],
      icon: 'code-2'
    },
    {
      title: '.NET & Backend',
      skills: ['ASP.NET Core', 'ASP.NET Core Web API', 'ASP.NET MVC', 'C#', 'Entity Framework Core', 'ADO.NET'],
      icon: 'server'
    },
    {
      title: 'Frontend',
      skills: ['Angular', 'TypeScript', 'HTML5', 'CSS3', 'Bootstrap', 'JavaScript', 'jQuery', 'AJAX', 'Angular Material', 'Reactive Forms'],
      icon: 'layout'
    },
    {
      title: 'Database',
      skills: ['Microsoft SQL Server', 'Stored Procedures', 'Views', 'Triggers', 'SQL Queries'],
      icon: 'database'
    },
    {
      title: 'Architecture & Concepts',
      skills: ['OOP', 'SOLID Principles', 'MVC', 'Repository Pattern', 'Dependency Injection', 'REST API', 'Clean Architecture'],
      icon: 'cpu'
    },
    {
      title: 'Tools',
      skills: ['Visual Studio', 'VS Code', 'SQL Server Management Studio', 'Git'],
      icon: 'monitor'
    }
  ];

  readonly techBadges: TechBadge[] = [
    { name: 'C#', category: 'Backend', icon: 'devicon-csharp-plain', highlight: true },
    { name: 'ASP.NET Core', category: 'Backend', icon: 'devicon-dotnetcore-plain', highlight: true },
    { name: 'ASP.NET Core Web API', category: 'Backend', icon: 'devicon-dotnetcore-plain', highlight: true },
    { name: 'ASP.NET MVC', category: 'Backend', icon: 'devicon-dot-net-plain' },
    { name: 'Angular', category: 'Frontend', icon: 'devicon-angularjs-plain', highlight: true },
    { name: 'TypeScript', category: 'Frontend', icon: 'devicon-typescript-plain', highlight: true },
    { name: 'JavaScript', category: 'Frontend', icon: 'devicon-javascript-plain' },
    { name: 'Entity Framework Core', category: 'Backend', icon: 'devicon-dotnetcore-plain', highlight: true },
    { name: 'ADO.NET', category: 'Backend', icon: 'devicon-dot-net-plain' },
    { name: 'SQL Server', category: 'Database', icon: 'devicon-microsoftsqlserver-plain', highlight: true },
    { name: 'HTML5', category: 'Frontend', icon: 'devicon-html5-plain' },
    { name: 'CSS3', category: 'Frontend', icon: 'devicon-css3-plain' },
    { name: 'Bootstrap', category: 'Frontend', icon: 'devicon-bootstrap-plain' },
    { name: 'jQuery', category: 'Frontend', icon: 'devicon-jquery-plain' },
    { name: 'AJAX', category: 'Frontend', icon: 'devicon-javascript-plain' },
    { name: 'Git', category: 'Tools & Concepts', icon: 'devicon-git-plain', highlight: true },
    { name: 'Visual Studio', category: 'Tools & Concepts', icon: 'devicon-visualstudio-plain' },
    { name: 'VS Code', category: 'Tools & Concepts', icon: 'devicon-vscode-plain' }
  ];

  readonly experience: Experience = {
    role: 'Software Developer',
    company: 'GayaSoft Technologies PVT. LTD',
    location: 'Pune',
    period: 'Dec 2024 – Present',
    summary: 'Full Stack Software Developer responsible for web and desktop application development using C#, ASP.NET Core, Angular, and SQL Server.',
    technologies: ['C#', 'ASP.NET Core Web API', 'ASP.NET MVC', 'Angular', 'SQL Server', 'EF Core', 'ADO.NET', 'WinForms', 'Git'],
    highlights: [
      'Web & Desktop Application Development',
      'RESTful API Development',
      'Database Programming & Stored Procedures',
      'OOP & SOLID Principles',
      'Agile/Scrum Team Environment'
    ],
    responsibilities: [
      'Developed and maintained web and desktop applications using C#, ASP.NET MVC, ASP.NET Core Web API, Angular, SQL Server and WinForms.',
      'Developed RESTful Web APIs for communication between frontend applications and backend services.',
      'Built responsive user interfaces using Angular, HTML5, CSS3, Bootstrap, JavaScript, jQuery and AJAX.',
      'Implemented CRUD functionality using Entity Framework Core and ADO.NET with SQL Server.',
      'Designed and worked with SQL queries, Stored Procedures, Views and database objects.',
      'Applied Object-Oriented Programming and SOLID principles to improve code structure and maintainability.',
      'Worked with MVC architecture, Repository Pattern and Dependency Injection in application development.',
      'Implemented form validation, error handling, debugging and bug fixing across application modules.',
      'Worked on performance improvements, code enhancements and application maintenance.',
      'Participated in requirement understanding, development, testing and deployment activities.',
      'Used Git for source-code management and collaborated with team members in an Agile/Scrum environment.'
    ]
  };

  readonly education: Education = {
    degree: 'BCA (Computer Applications)',
    field: 'Bachelor of Computer Applications',
    institution: 'Savitribai Phule Pune University (SPPU)',
    location: 'Pune',
    year: '2024',
    cgpa: '7.08'
  };

  // Active Project Modal Signal
  selectedProject = signal<Project | null>(null);

  openProjectModal(project: Project): void {
    this.selectedProject.set(project);
    document.body.style.overflow = 'hidden';
  }

  closeProjectModal(): void {
    this.selectedProject.set(null);
    document.body.style.overflow = 'auto';
  }
}
