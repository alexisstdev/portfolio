export interface YearMonth {
  year: number;
  month: number;
}

export interface ExperienceItem {
  title: string;
  role: string;
  start: YearMonth;
  end: YearMonth | null;
  description: string;
  stack: string[];
  projectId?: string;
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    title: "Agencia Nacional de Aduanas de México (ANAM)",
    role: "Software Engineer",
    start: { year: 2026, month: 10 },
    end: null,
    description:
      "Building and maintaining customs systems, including validations and integrations with government services, diagnostic tools, and testing environments.",
    stack: ["Python", "FastAPI", "Django", "REST API"],
  },
  {
    title: "Mythril - TMS Platform",
    role: "Freelance Fullstack Developer",
    start: { year: 2025, month: 11 },
    end: null,
    description:
      "Built a TMS platform from scratch that centralizes ground and maritime logistics for freight companies. Features automated trip management, real-time GPS tracking via Samsara, CFDI invoicing with Carta Porte compliance, and AI-powered expense capture with Gemini Vision. Architecture includes RBAC and background job processing.",
    stack: ["NestJS", "TypeScript", "PostgreSQL", "React", "Next.js", "PWA", "Samsara API", "FacturAPI", "RBAC", "BullMQ", "Redis", "Cloudflare R2", "Gemini Vision API", "Webhooks", "CI/CD"],
    projectId: "mythril",
  },
  {
    title: "Rapimex - Shipping Management System",
    role: "Freelance Fullstack Developer",
    start: { year: 2025, month: 3 },
    end: { year: 2026, month: 8 },
    description:
      "Built a B2B logistics platform that centralized shipping operations, replacing manual Excel/WhatsApp workflows. Delivered smart bulk parcel upload via Excel, multi-carrier integration for real-time quoting, and automated label generation. Also built a PWA with push notifications, barcode scanning, SMS/WhatsApp alerts via Twilio, and an admin metrics dashboard.",
    stack: ["NestJS", "React", "TypeScript", "PostgreSQL", "Prisma", "BullMQ", "Redis", "PWA", "Twilio", "Google Maps API", "Stripe", "RBAC", "Excel Processing", "Real-time Notifications"],
    projectId: "rapimex",
  },
  {
    title: "Muris Salinas Consultores",
    role: "Software Engineer",
    start: { year: 2024, month: 1 },
    end: { year: 2025, month: 10 },
    description:
      "Developed a software to support customs operations, including container tracking, invoice processing (CFDI), and integration with external databases/systems like government platforms and SAT. Improved data processing, storage, and system efficiency. Collaborated on developing features for user roles and internal workflows.",
    stack: ["React", "NodeJS", "MySQL", "Session Auth", "Redis (Cache and Queue)", "RBAC", "CI/CD", "AWS", "Real Time Data Streaming"],
  },
  {
    title: "Aduasis Logistica",
    role: "Junior Developer",
    start: { year: 2023, month: 1 },
    end: { year: 2024, month: 10 },
    description:
      "Modified existing software developed in PowerBuilder to fix errors and optimize efficiency. Added new features, modules and functionalities. Generated detailed reports to document software changes and progress. Stored, retrieved, and manipulated data from Microsoft SQL Server database.",
    stack: ["Powerbuilder", "Microsoft SQL Server"],
  },
  {
    title: "Gran Logia de Tamaulipas",
    role: "Freelance Application",
    start: { year: 2023, month: 9 },
    end: { year: 2023, month: 9 },
    description:
      'Fullstack application with +1000 active users across Tamaulipas, for the "Gran Logia de Tamaulipas". You can see more details about the project on the Projects Section.',
    stack: ["Typescript", "Prisma", "React", "NodeJS", "Express", "MySQL", "JWT", "Redux", "QR Code", "Web Sockets"],
    projectId: "gran-logia-tamaulipas",
  },
];
