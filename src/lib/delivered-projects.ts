import type { Dictionary } from "@/i18n/get-dictionary";

export type DeliveredProjectKey = keyof Dictionary["projects"]["delivered"]["items"];

/**
 * A project shipped outside GitHub. Name, description and highlights live in
 * the dictionaries under `projects.delivered.items[key]`.
 */
export interface DeliveredProject {
  key: DeliveredProjectKey;
  /** Company the project was built at. Omitted for concept work. */
  organization?: string;
  year: number;
  homepage: string | null;
  topics: string[];
}

export const DELIVERED_PROJECTS: DeliveredProject[] = [
  {
    key: "prospectPlus",
    organization: "Node Tecnologia",
    year: 2026,
    homepage: null,
    topics: ["Next.js", "PostgreSQL", "Prisma", "Google Maps"],
  },
  {
    key: "eisenfer",
    organization: "Node Tecnologia",
    year: 2026,
    homepage: null,
    topics: ["Next.js", "MongoDB", "React Native", "Expo"],
  },
  {
    key: "fleetAi",
    organization: "Node Tecnologia",
    year: 2026,
    homepage: null,
    topics: ["NestJS", "MCP", "Next.js", "React Query"],
  },
  {
    key: "italianWine",
    year: 2026,
    homepage: null,
    topics: ["Next.js", "Tailwind CSS"],
  },
  {
    key: "boticario",
    organization: "Belogic",
    year: 2025,
    homepage: "https://fornecedores.grupoboticario.com.br/",
    topics: ["Next.js", "TypeScript", "Tailwind CSS", "Prismic"],
  },
  {
    key: "unimed",
    organization: "Belogic",
    year: 2025,
    homepage: "https://www.unimedlab.com.br/",
    topics: ["Next.js", "TypeScript", "Tailwind CSS", "Resend"],
  },
];
