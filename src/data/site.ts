export const SITE = {
  name: "Alexis Sanmiguel",
  role: "Software engineer",
  title: "Alexis Sanmiguel, software engineer",
  description:
    "Software engineer from Nuevo Laredo, Mexico, building B2B platforms for customs, freight and logistics operations.",
  email: "alexis@sanmiguel.dev",
  location: "Nuevo Laredo, Mexico",
  timeZone: "America/Matamoros",
  resumeUrl:
    "https://drive.google.com/file/d/1ThkUn5wZGtfzsxNRGxzmK4aRErMBs0xX/view?usp=drive_link",
  ogImage: "/preview.webp",
} as const;

export const SOCIAL_LINKS = [
  { label: "GitHub", href: "https://github.com/alexisstdev", icon: "github" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/sanmigueldev/",
    icon: "linkedin",
  },
] as const;

export const SECTION_IDS = {
  experience: "experience",
  projects: "projects",
  skills: "skills",
  contact: "contact",
} as const;

export const NAV_LINKS = [
  { label: "Experience", id: SECTION_IDS.experience },
  { label: "Projects", id: SECTION_IDS.projects },
  { label: "Skills", id: SECTION_IDS.skills },
  { label: "Contact", id: SECTION_IDS.contact },
] as const;
