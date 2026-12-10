/**
 * Public GitHub repository as shown on the projects page. Lives outside
 * `github.ts` so client code can import the type without server-only logic.
 */
export interface FeaturedRepo {
  id: number;
  name: string;
  description: string;
  url: string | null;
  homepage: string | null;
  stars: number;
  language: string | null;
  languageColor: string;
  topics: string[];
}
