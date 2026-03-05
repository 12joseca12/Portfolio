import raw from "./navigation.json";

export type NavItem = {
  id: string;
  title: string;
  subtitle: string;
  variant: "blue" | "purple";
  positionClass: string;
  href?: string;
};

export const navigationItems: NavItem[] = raw as NavItem[];
