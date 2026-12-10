import type { Dictionary } from "@/i18n/get-dictionary";

type TechCategoryKey = keyof Dictionary["stack"]["categories"];

interface TechCategory {
  key: TechCategoryKey;
  items: string[];
}

export const TECH_CATEGORIES: TechCategory[] = [
  { key: "languages", items: ["TypeScript", "JavaScript", "Java", "SQL"] },
  {
    key: "frontend",
    items: ["React", "Next.js", "Tailwind CSS", "Framer Motion", "RNative", "React Query"],
  },
  { key: "backend", items: ["Node.js", "Express", "NestJS", "GraphQL", "REST APIs"] },
  { key: "databases", items: ["PostgreSQL", "MongoDB", "Redis", "Prisma"] },
  { key: "devops", items: ["Git", "Docker", "Vercel", "AWS", "GitHub Actions", "Jest"] },
  { key: "design", items: ["Figma", "Responsive Design", "UI/UX Principles"] },
];

export const FEATURED_TECH = ["TypeScript", "Next.js", "React", "Node.js", "NestJS", "PostgreSQL"];
