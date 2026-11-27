import type { ProjectsCopy } from "@/content/types";

export const projects = {
  "cmms-railway": {
    title: "CMMS Railway Maintenance",
    year: "2021–2024",
    role: "Fullstack Developer",
    featured: true,
    order: 1,
    tagline: "Asset and maintenance management for railway infrastructure.",
    overview: [
      "An internal application supporting the teams working on LRT Palembang, MRT Jakarta, Balai Perawatan Kereta Api Madiun, and SkyTrain APMS. The system manages railway infrastructure assets and maintenance work, from maintenance schedules to failure reports.",
      "I worked across the full stack: asset data structures, work order flow, preventive and corrective maintenance, and the operational interface. On the LRT Palembang implementation, I also supported PLC integration.",
    ],
    roleSummary:
      "Fullstack Developer. Responsible for application and database development, from the asset data model to the operational interface.",
    responsibilities: [
      "Developed the asset and maintenance management application for four client sites.",
      "Built preventive maintenance, corrective maintenance, work order, failure report, and corrective action flows.",
      "Worked across the full stack: database, backend, and frontend.",
      "Supported PLC integration on the LRT Palembang project.",
      "Took part in SIT, followed up on UAT findings, and maintained the source code with Git.",
    ],
    features: [
      {
        title: "Work order",
        body: "Recording and managing maintenance work orders.",
      },
      {
        title: "Preventive & corrective maintenance",
        body: "Scheduled maintenance and repair handling in one system.",
      },
      {
        title: "Assets & failure reports",
        body: "Asset data, failure reports, and corrective actions connected to each other.",
      },
    ],
    techStack: [
      "PHP",
      "CodeIgniter 3",
      "MySQL",
      "JavaScript",
      "Bootstrap",
      "PLC integration",
    ],
    visual: "work-order-graph",
    nextProject: "cmms-lrt-jakarta",
  },
  "cmms-lrt-jakarta": {
    title: "CMMS LRT Jakarta",
    year: "2025–2026",
    role: "Frontend Developer",
    featured: true,
    order: 2,
    tagline: "A Next.js CMMS interface for LRT Jakarta asset maintenance.",
    overview: [
      "An internal application supporting the team working on LRT Jakarta. The CMMS interface is built with Next.js and TypeScript, following the capabilities of IBM Maximo Enterprise Asset Management (EAM).",
      "My focus is the frontend: building interface components, connecting the UI to RESTful APIs, and managing data fetching and synchronization with TanStack Query. The interface uses Tailwind CSS for consistency and maintainability.",
    ],
    roleSummary:
      "Frontend Developer. Builds the CMMS interface and API data integration with Next.js, TypeScript, TanStack Query, and Tailwind CSS.",
    responsibilities: [
      "Developed the CMMS application interface with Next.js and TypeScript.",
      "Implemented frontend integration with the backend through RESTful APIs.",
      "Managed API data fetching and synchronization with TanStack Query.",
      "Built interface components and application views with Tailwind CSS.",
      "Followed IBM Maximo Enterprise Asset Management (EAM) capabilities as the product direction.",
    ],
    features: [
      {
        title: "EAM-inspired interface",
        body: "A CMMS interface guided by IBM Maximo Enterprise Asset Management capabilities.",
      },
      {
        title: "RESTful API integration",
        body: "The frontend fetches and sends data through RESTful APIs.",
      },
      {
        title: "Synced data",
        body: "Data fetching and synchronization with TanStack Query.",
      },
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "RESTful API",
      "TanStack Query",
      "Tailwind CSS",
    ],
    visual: "component-tree",
    nextProject: "hcis",
  },
  hcis: {
    title: "Human Capital Information System",
    year: "2019–present",
    role: "Fullstack Developer",
    featured: false,
    order: 3,
    tagline: "An internal HR system for employee data and administration.",
    overview: [
      "An internal system that digitizes HR data management and administration. The application replaces manual administrative processes with data and workflows in one place.",
      "I was involved from requirements analysis through full-stack development, focusing on employee, payroll, benefits, overtime, attendance, leave, appraisal, and employee transfer modules.",
    ],
    roleSummary:
      "Fullstack Developer. Involved in requirements analysis and full-stack development for HR administration modules.",
    responsibilities: [
      "Developed an internal system to digitize HR data and administration.",
      "Took part in requirements analysis and full-stack application development.",
      "Developed employee, payroll, benefits, overtime, attendance, leave, appraisal, and employee transfer modules.",
      "Built the application with PHP, CodeIgniter 3, MySQL, JavaScript, and Bootstrap.",
    ],
    features: [
      {
        title: "Employee data",
        body: "Employee data as the center of HR administration.",
      },
      {
        title: "Payroll & attendance",
        body: "Payroll, benefits, overtime, and attendance in one system.",
      },
      {
        title: "Leave & appraisal",
        body: "Leave, appraisal, and employee transfers in the same flow.",
      },
    ],
    techStack: ["PHP", "CodeIgniter 3", "MySQL", "JavaScript", "Bootstrap"],
    visual: "module-grid",
    nextProject: "e-document",
  },
  "e-document": {
    title: "E-Document Management System",
    year: "2020",
    role: "Fullstack Developer",
    featured: false,
    order: 4,
    tagline: "Document and internal approval flow in one application.",
    overview: [
      "A digital document management application for administration and internal approval processes. Documents such as letters, contracts, and meeting notes are managed in one flow.",
      "I developed incoming and outgoing letter features, disposition, agreements, Minutes of Meeting, order review, contract review, contract addendum, bank guarantees, and risk mitigation.",
    ],
    roleSummary:
      "Fullstack Developer. Builds document features and approval flows from the database to the interface.",
    responsibilities: [
      "Developed a digital document management application for internal administration and approvals.",
      "Built incoming letters, outgoing letters, and disposition features.",
      "Developed agreements, Minutes of Meeting, order review, and contract review.",
      "Handled contract addendum, bank guarantees, and risk mitigation.",
      "Built the application with PHP, CodeIgniter 3, MySQL, JavaScript, and Bootstrap.",
    ],
    features: [
      {
        title: "Letters & disposition",
        body: "Incoming letters, outgoing letters, and disposition in one flow.",
      },
      {
        title: "Contract review",
        body: "Order review, contract review, addendum, and bank guarantees.",
      },
      {
        title: "Meeting & risk",
        body: "Minutes of Meeting and risk mitigation.",
      },
    ],
    techStack: ["PHP", "CodeIgniter 3", "MySQL", "JavaScript", "Bootstrap"],
    visual: "document-flow",
    nextProject: "dynamics-365-bc",
  },
  "dynamics-365-bc": {
    title: "Dynamics 365 Business Central Implementation",
    year: "2020–2021",
    role: "IT Liaison",
    featured: false,
    order: 5,
    tagline: "Business Central ERP implementation for internal business processes.",
    overview: [
      "An ERP implementation supporting the company's business processes. I was involved as IT Liaison in the module implementation and data exchange scope.",
      "The work covered Financial Management, Purchase, Projects, and Warehouse Management, plus data exchange requirements through OData.",
    ],
    roleSummary:
      "IT Liaison. Involved in the ERP implementation and supported module and data exchange requirements.",
    responsibilities: [
      "Involved in the ERP implementation to support the company's business processes.",
      "Supported the implementation of Financial Management, Purchase, Projects, and Warehouse Management modules.",
      "Supported data exchange requirements through OData.",
      "Worked with C/AL and Microsoft SQL Server within the implementation scope.",
    ],
    features: [
      {
        title: "Financial Management",
        body: "The finance module within the ERP implementation scope.",
      },
      {
        title: "Purchase & Projects",
        body: "Purchasing and project modules for business processes.",
      },
      {
        title: "Warehouse & OData",
        body: "Warehouse Management and data exchange through OData.",
      },
    ],
    techStack: ["C/AL", "Microsoft SQL Server", "OData"],
    visual: "module-tiles",
    nextProject: "cmms-railway",
  },
} satisfies ProjectsCopy;
