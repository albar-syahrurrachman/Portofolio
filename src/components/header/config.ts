export type NavKey = "home" | "about" | "skills" | "experience" | "projects" | "contact";

export interface NavLinkItem {
  key: NavKey;
  href: string;
  thumbnail: string;
  target?: string;
}

const links: NavLinkItem[] = [
  {
    key: "home",
    href: "/",
    thumbnail: "/assets/nav-link-previews/landing.png",
  },
  {
    key: "about",
    href: "/#about",
    thumbnail: "/assets/nav-link-previews/landing.png",
  },
  {
    key: "skills",
    href: "/#skills",
    thumbnail: "/assets/nav-link-previews/skills.png",
  },
  {
    key: "experience",
    href: "/#experience",
    thumbnail: "/assets/nav-link-previews/landing.png",
  },
  {
    key: "projects",
    href: "/#projects",
    thumbnail: "/assets/nav-link-previews/projects.png",
  },
  {
    key: "contact",
    href: "/#contact",
    thumbnail: "/assets/nav-link-previews/contact.png",
  },
];

export { links };
