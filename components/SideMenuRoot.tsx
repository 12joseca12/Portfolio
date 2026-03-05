"use client";

import { usePathname } from "next/navigation";
import { SideMenu } from "./SideMenu";

export function SideMenuRoot() {
  const pathname = usePathname();

  if (pathname === "/") {
    return null;
  }

  return <SideMenu />;
}

