const SIMPLE_ICONS = "https://cdn.simpleicons.org";
const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons";

export interface SkillItem {
  title: string;
  icon: string;
}

export interface SkillGroup {
  title: string;
  items: SkillItem[];
}

const simple = (slug: string) => `${SIMPLE_ICONS}/${slug}`;
const devicon = (path: string) => `${DEVICON}/${path}.svg`;

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Languages",
    items: [
      { title: "JavaScript", icon: simple("javascript") },
      { title: "TypeScript", icon: simple("typescript") },
      { title: "Python", icon: simple("python") },
      { title: "C#", icon: devicon("csharp/csharp-plain") },
      { title: "HTML", icon: simple("html5") },
      { title: "CSS", icon: devicon("css3/css3-plain") },
    ],
  },
  {
    title: "Technologies",
    items: [
      { title: "React", icon: simple("react") },
      { title: "Node.js", icon: simple("nodedotjs") },
      { title: "Express", icon: simple("express") },
      { title: "Redux", icon: simple("redux") },
      { title: "REST API", icon: simple("postman") },
      { title: "MySQL", icon: simple("mysql") },
      { title: "GitHub", icon: simple("github") },
      { title: "Astro", icon: simple("astro") },
      { title: "Redis", icon: simple("redis") },
      { title: "GitHub Actions", icon: simple("githubactions") },
      { title: "JWT", icon: simple("jsonwebtokens") },
      { title: "Session Auth", icon: simple("auth0") },
      { title: "NestJS", icon: simple("nestjs") },
      { title: "PostgreSQL", icon: simple("postgresql") },
      { title: "Prisma", icon: simple("prisma") },
      { title: "NextJS", icon: simple("nextdotjs") },
      { title: "SQL Server", icon: devicon("microsoftsqlserver/microsoftsqlserver-plain") },
    ],
  },
  {
    title: "Other",
    items: [
      { title: "AWS", icon: devicon("amazonwebservices/amazonwebservices-original") },
      { title: "Cloudflare R2", icon: simple("cloudflare") },
      { title: "Sentry", icon: simple("sentry") },
      { title: "CI/CD", icon: simple("circleci") },
      { title: "Microservices", icon: simple("moleculer") },
      { title: "Data Structures", icon: simple("graphql") },
      { title: "Stripe", icon: simple("stripe") },
      { title: "Twilio", icon: devicon("twilio/twilio-original") },
      { title: "Google Maps API", icon: simple("googlemaps") },
    ],
  },
];
