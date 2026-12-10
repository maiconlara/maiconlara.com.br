import {
  RiGithubLine,
  RiLinkedinLine,
  type RemixiconComponentType,
} from "@remixicon/react";

export interface SocialLink {
  label: string;
  href: string;
  username: string;
  icon: RemixiconComponentType;
}

export const CONTACT_EMAIL = "contato@maiconlara.com.br";

export const GITHUB_PROFILE_URL = "https://github.com/maiconlara";

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: "GitHub",
    href: GITHUB_PROFILE_URL,
    username: "@maiconlara",
    icon: RiGithubLine,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/maiconlara",
    username: "Maicon Lara",
    icon: RiLinkedinLine,
  },
];
