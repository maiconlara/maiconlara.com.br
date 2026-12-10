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
    items: ["React", "Next.js", "Tailwind CSS", "Framer Motion", "React Query", "OpenLayers", "i18n"],
  },
  { key: "mobile", items: ["React Native", "Expo", "Expo Router", "NativeWind"] },
  {
    key: "backend",
    items: [
      "Node.js",
      "Express",
      "NestJS",
      "GraphQL",
      "REST APIs",
      "Webhooks",
      "OAuth 2.0",
      "Azure AD (MSAL)",
      "Prismic",
      "Resend",
    ],
  },
  { key: "databases", items: ["PostgreSQL", "MongoDB", "Redis", "Prisma"] },
  {
    key: "ai",
    items: ["Claude Code", "MCP", "LLMs", "Prompt Engineering", "Context Engineering"],
  },
  {
    key: "devops",
    items: [
      "Git",
      "Docker",
      "Vercel",
      "AWS",
      "GitHub Actions",
      "Jest",
      "pnpm workspaces",
      "TypeScript Compiler API",
    ],
  },
  {
    key: "design",
    items: ["Figma", "Design Systems", "Storybook", "Responsive Design", "UI/UX Principles"],
  },
];

export const FEATURED_TECH = [
  "TypeScript",
  "Next.js",
  "React",
  "React Native",
  "Node.js",
  "NestJS",
  "PostgreSQL",
  "MCP",
];
