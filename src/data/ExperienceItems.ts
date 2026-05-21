import type { ExperienceItem } from "../types/types";

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
	{
		title: "Mythril - TMS Platform",
		role: "Freelance Fullstack Developer",
		time: "November 2025 - Present",
		description:
			"Built a TMS platform from scratch that centralizes ground and maritime logistics for freight companies. Features automated trip management, real-time GPS tracking via Samsara, CFDI invoicing with Carta Porte compliance, and AI-powered expense capture with Gemini Vision. Architecture includes RBAC and background job processing.",
		techStack: [
			"NestJS",
			"TypeScript",
			"PostgreSQL",
			"React",
			"Next.js",
			"PWA",
			"Samsara API",
			"FacturAPI",
			"RBAC",
			"BullMQ",
			"Redis",
			"Cloudflare R2",
			"Gemini Vision API",
			"Webhooks",
			"CI/CD",
		],
	},
	{
		title: "Rapimex - Shipping Management System",
		role: "Freelance Fullstack Developer",
		time: "March 2025 - Present",
		description:
			"B2B logistics platform that centralized shipping operations, replacing manual Excel/WhatsApp workflows. Features smart bulk parcel upload via Excel, multi-carrier integration for real-time quoting, and automated label generation. Includes a PWA with push notifications, barcode scanning, SMS/WhatsApp alerts via Twilio, and an admin metrics dashboard.",
		techStack: [
			"NestJS",
			"React",
			"TypeScript",
			"PostgreSQL",
			"Prisma",
			"BullMQ",
			"Redis",
			"PWA",
			"Twilio",
			"Google Maps API",
			"Stripe",
			"RBAC",
			"Excel Processing",
			"Real-time Notifications",
		],
	},
	{
		title: "Muris Salinas Consultores",
		role: "Software Engineer",
		time: "January 2024 - Present",
		description:
			"Developed a software to support customs operations, including container tracking, invoice processing (CFDI), and integration with external databases/systems like government platforms and SAT. Improved data processing, storage, and system efficiency. Collaborated on developing features for user roles and internal workflows.",
		techStack: [
			"React",
			"NodeJS",
			"MySQL",
			"Session Auth",
			"Redis (Cache and Queue)",
			"RBAC",
			"CI/CD",
			"AWS",
			"Real Time Data Streaming",
		],
	},

	{
		title: "Aduasis Logistica",
		role: "Junior Developer",
		time: "January 2023 - October 2024",
		description:
			"Modify existing software developed in PowerBuilder to fix errors and optimize efficiency. Add new features, modules and functionalities. Generate detailed reports to document software changes and progress. Store, retrieve, and manipulate data from Microsoft SQL Server database.",
		techStack: ["Powerbuilder", "Microsoft SQL Server"],
	},
	{
		title: "Gran Logia de Tamaulipas",
		role: "Freelance Application",
		time: "September 2023",
		description:
			'Fullstack application with +1000 active users across Tamaulipas, for the "Gran Logia de Tamaulipas". You can see more details about the project on the Projects Section.',
		techStack: [
			"Typescript",
			"Prisma",
			"React",
			"NodeJS",
			"Express",
			"MySQL",
			"JWT",
			"Redux",
			"QR Code",
			"Web Sockets",
		],
	},
];
