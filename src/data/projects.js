// type: "design" -> case study lives on Behance, detail page links out to it
// type: "dev"    -> project has a live demo + GitHub repo
// image / screenshots: { label, src? } — src is optional; omit it to render a placeholder box
const projects = [
  {
    slug: "sha8lny",
    fig: "FIG. 01",
    type: "design",
    title: "Sha8lny — Learning & Training Platform",
    subtitle: "Graduation Project",
    role: "UI/UX Designer | Team Lead",
    description:
      "A training and internship platform connecting students with companies — designed end to end, from competitive research to a full high-fidelity student app.",
    tech: ["Figma", "User Research", "Wireframing", "Prototyping", "Design System"],
    image: {
  label: "Sha8lny — UI/UX Case Study",
  src: "/projects/sha8lny/competitive-analysis.webp",
}
,
    links: {
      behance:
        "https://www.behance.net/gallery/244510451/Sha8lny-Learning-Training-App-UIUX-Case-Study",
    },
    overview:
      "Sha8lny is a training and internship platform connecting students with companies. I designed the complete student-facing mobile experience, leading the design process as team lead — from competitive research and mid-fidelity wireframes through to a full high-fidelity UI covering onboarding, opportunity discovery, application tracking, in-app messaging, and profile management.",
    problem:
      "Students had no single, reliable way to discover and apply for relevant internships, and companies lacked a streamlined way to post openings, review applicants, and track progress. A competitive analysis of LinkedIn, Upwork, and Freelancer showed why: each solved only part of the problem — none combined easy applying with listings built specifically around student work and internships.",
    solution:
      "I designed a unified platform with a tailored flow for each role: a guided discovery and application experience for students, a posting and applicant-management dashboard for companies, and an oversight console for administrators — all built on one shared design system, with student-facing features like real-time progress tracking, in-app messaging with mentors, and a guided FAQ and support center.",
    process: [
      { title: "Research", description: "User research plus a competitive analysis of LinkedIn, Upwork, and Freelancer to find the gap: no platform combined easy applying with dedicated student work-and-internship listings." },
      { title: "Wireframing", description: "Mid-fidelity wireframes for the onboarding, home, opportunities, and profile flows, prioritized around the tasks students needed to complete fastest." },
      { title: "UI & Design System", description: "A shared design system — components, type scale, and states — so every screen stays visually consistent." },
      { title: "High-Fidelity Screens", description: "A full UI covering onboarding, home, opportunity discovery, opportunity details, progress tracking, messaging, profile, and settings." },
      { title: "Prototyping", description: "High-fidelity, interactive prototypes for usability testing before handoff." },
    ],
    screenshots: [
      { label: "Getting Started — Onboarding Flow", src: "/projects/sha8lny/onboarding.webp" },
      { label: "Home Screen", src: "/projects/sha8lny/home-screen.webp" },
      { label: "Opportunities Screen", src: "/projects/sha8lny/opportunities-screen.webp" },
      { label: "Opportunity Details Screen", src: "/projects/sha8lny/view-details-screen.webp" },
      { label: "My Progress — Completed", src: "/projects/sha8lny/progress-completed.webp" },
      { label: "Profile Screen", src: "/projects/sha8lny/profile-screen.webp" },
      { label: "Messages Screen", src: "/projects/sha8lny/messages-screen.webp" },
      { label: "Competitive Analysis", src: "/projects/sha8lny/competitive-analysis.webp" },
    ],
    results: [
      "Delivered a complete design system reused across the Sha8lny admin dashboard.",
      "Shipped a full student app covering onboarding, opportunity discovery, application tracking, in-app messaging, and profile management.",
      "Grounded the design in a competitive analysis of LinkedIn, Upwork, and Freelancer to sharpen the platform's value for students specifically.",
    ],
  },
  {
    slug: "portfolio-website",
    fig: "FIG. 02",
    type: "dev",
    title: "Portfolio Website",
    subtitle: "Personal Project",
    role: "Front-End Developer",
    description:
      "A responsive personal portfolio built in React to showcase projects, technical skills, and professional profile.",
    tech: ["React.js", "JavaScript", "CSS", "Responsive Design"],
    image: { label: "placeholder-hero-2" },
    links: {
      github: "https://github.com/HEBA2345678",
    },
    overview:
      "Developed a responsive personal portfolio website using React to showcase my projects, technical skills, and professional profile — built with reusable components and a focus on clean, modern UI and performance.",
    problem:
      "As someone working across UI/UX and front-end, I needed one place that presents both design case studies and code work credibly to recruiters, rather than relying on a generic page builder.",
    solution:
      "I built the site from scratch in React with a reusable component library, a documented design system, and a component-per-section structure that keeps content and styling easy to update.",
    screenshots: [{ label: "Portfolio — Home" }, { label: "Portfolio — Projects Section" }],
    results: [
      "Fully responsive across mobile, tablet, and desktop.",
      "Built entirely with reusable, documented components.",
    ],
  },
  {
    slug: "api-search-application",
    fig: "FIG. 03",
    type: "dev",
    title: "API Search Application",
    subtitle: "Personal Project",
    role: "Front-End Developer",
    description:
      "A responsive web app that retrieves and displays real-time data from a public REST API, with search and dynamic rendering.",
    tech: ["HTML", "CSS", "JavaScript", "Bootstrap", "REST API"],
    image: { label: "placeholder-hero-3" },
    links: {
      demo: "https://heba2345678.github.io/API-Project/",
      github: "https://github.com/HEBA2345678/API-Project",
    },
    overview:
      "Developed a responsive web application that retrieves and displays real-time data from a public REST API. Implemented search functionality, asynchronous data fetching, and dynamic content rendering to create an interactive user experience.",
    problem:
      "A static page can't reflect live data — the app needed to fetch and render results from an external API on demand, while keeping the interface responsive during network requests.",
    solution:
      "I implemented asynchronous fetch calls with loading and empty states, a search interface that filters results in real time, and a Bootstrap-based responsive layout that adapts across devices.",
    screenshots: [{ label: "API Project — Search View" }, { label: "API Project — Results Grid" }],
    results: [
      "Live, deployed demo on GitHub Pages.",
      "Asynchronous data flow with graceful loading and empty states.",
    ],
  },
  {
    slug: "sha8lny-admin-dashboard",
    fig: "FIG. 04",
    type: "design",
    title: "Admin Dashboard — Sha8lny",
    subtitle: "Design Project",
    role: "UI/UX Designer",
    description:
      "A web-based dashboard that lets administrators manage students, training opportunities, and application data through one centralized system.",
    tech: [
      "Figma",
      "Dashboard Design",
      "Information Architecture",
      "Data Visualization",
      "Design System",
      "Prototyping",
    ],
    image: { label: "Admin Dashboard overview", src: "/projects/sha8lny-admin-dashboard/hero-admin-dashboard.webp" },
    links: {
      behance: "https://www.behance.net/gallery/252715053/Trading-Unit-Dashboard",
    },
    overview:
      "A web-based dashboard that enables administrators to efficiently manage students, training opportunities, and application data — replacing manual tracking with a centralized digital system. The dashboard stays connected in real time with the Sha8lny student mobile app, so changes made by an admin or a student reflect instantly on both sides.",
    problem:
      "Student records were managed manually, and tracking internship progress was time-consuming. Training opportunities were scattered and difficult to manage, there was no centralized analytics to monitor student participation, and reviewing applicants meant switching between multiple files just to see the full picture.",
    solution:
      "I designed a single dashboard around five core capabilities: centralized student management, internship opportunity management, application tracking, real-time analytics, and easy editing and updating of data — all synced live with the student-facing app.",
    processLabel: "Key screens",
    process: [
      { title: "Overview Dashboard", description: "At-a-glance stats, available opportunities, a student progress breakdown, and a top-insights chart." },
      { title: "Student Table", description: "A filterable table of every student, searchable by name, ID number, and status." },
      { title: "Opportunity Management", description: "A card-based view of every posted opportunity with quick edit and \"View Applicant\" actions." },
      { title: "Opportunity Creation", description: "A guided form for admins to add a new internship opportunity, from role details to required skills." },
      { title: "Connected System", description: "Real-time data flow between the admin dashboard and the Sha8lny student mobile app." },
      { title: "View Applicant", description: "A dedicated table for reviewing every student who applied to a specific opportunity." },
    ],
    screenshots: [
      { label: "Student Table", src: "/projects/sha8lny-admin-dashboard/student-table.webp" },
      { label: "Opportunity Management", src: "/projects/sha8lny-admin-dashboard/opportunity-management.webp" },
      { label: "Opportunity Creation", src: "/projects/sha8lny-admin-dashboard/opportunity-creation.webp" },
      { label: "Connected System — Student App & Admin Dashboard", src: "/projects/sha8lny-admin-dashboard/connected-system.webp" },
      { label: "View Applicant", src: "/projects/sha8lny-admin-dashboard/view-applicant.webp" },
    ],
    results: [
      "Replaced manual, file-based tracking with a single centralized dashboard covering students, opportunities, and applications.",
      "Delivered a fully connected system where admin actions and student app data stay in sync in real time.",
    ],
  },
  {
    slug: "crud-management-system",
    fig: "FIG. 05",
    type: "dev",
    title: "CRUD Management System",
    subtitle: "Personal Project",
    role: "Front-End Developer",
    description:
      "A responsive CRUD system for managing records with validation, search, filtering, and dynamic updates.",
    tech: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    image: { label: "placeholder-hero-5" },
    links: {
      demo: "https://heba2345678.github.io/CRUD-PROJECT/",
      github: "https://github.com/HEBA2345678/CRUD-PROJECT",
    },
    overview:
      "Developed a responsive CRUD (Create, Read, Update, Delete) management system that allows users to efficiently manage records through a clean and intuitive interface.",
    problem:
      "Managing records manually or across disconnected tools is slow and error-prone — users needed one interface to create, view, edit, and delete records with immediate feedback.",
    solution:
      "I implemented input validation, live search and filtering, and dynamic DOM updates so every action reflects instantly without a page reload.",
    screenshots: [{ label: "CRUD Project — Record List" }, { label: "CRUD Project — Edit Form" }],
    results: [
      "Live, deployed demo on GitHub Pages.",
      "Full create/read/update/delete flow with input validation.",
    ],
  },
];

export default projects;
