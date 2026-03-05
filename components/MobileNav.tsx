import type React from "react";
import { MenuIcon } from "./MenuIcon";
import { navigationItems } from "@/data/navigation";

export const MobileNav: React.FC = () => {
  return (
    <nav className="mobile-nav" aria-label="Navegación principal">
      <div className="mobile-nav__grid">
        {navigationItems.map((item) => (
          <MenuIcon
            key={item.id}
            id={item.id}
            title={item.title}
            subtitle={item.subtitle}
            variant={item.variant}
            positionClass={item.positionClass}
            href={item.href}
          />
        ))}
      </div>
    </nav>
  );
};
