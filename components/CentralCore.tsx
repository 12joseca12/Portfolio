import type React from "react";
import { MenuIcon } from "./MenuIcon";
import { MobileNav } from "./MobileNav";
import { navigationItems } from "@/data/navigation";

const LINE_PATH_D =
  "M 0,0 L 10,0 L 18,-8 L 32,-8 L 40,-2 L 52,-2 L 60,-10 L 76,-10 L 84,-4 L 100,0";

function getLineModifierClass(positionClass: string): string {
  return positionClass === "menu-icon--center-right"
    ? "menu-ring__line--profile"
    : `menu-ring__line--${positionClass.replace("menu-icon--", "")}`;
}

export const CentralCore: React.FC = () => {
  return (
    <section className="central-core" aria-label="Presentación Jose Carlos">
      <div className="central-core__hero">
        <div className="central-core__mobile-wrap">
        <div className="central-core__orb">
          <div className="central-core__nav-lines" aria-hidden="true">
            {navigationItems.map((item, index) => (
              <div
                key={item.id}
                className={`menu-ring__line ${getLineModifierClass(item.positionClass)}`}
              >
                <svg viewBox="-2 -14 104 28" preserveAspectRatio="xMinYMid meet" className="menu-ring__line-svg">
                  {index === 0 && (
                    <defs>
                      <linearGradient id="line-grad-inventory" x1="0" y1="0" x2="1" y2="0" gradientUnits="objectBoundingBox">
                        <stop offset="0" stopColor="transparent" />
                        <stop offset="0.36" stopColor="transparent" />
                        <stop offset="0.36" stopColor="rgb(168, 85, 247)" />
                        <stop offset="1" stopColor="rgb(168, 85, 247)" />
                      </linearGradient>
                      <filter id="line-glow">
                        <feGaussianBlur stdDeviation="0.6" result="blur" />
                        <feMerge><feMergeNode /><feMergeNode in="blur" /></feMerge>
                      </filter>
                    </defs>
                  )}
                  <path className="menu-ring__line-path" fill="none" stroke="url(#line-grad-inventory)" strokeWidth="1.2" strokeLinecap="butt" strokeLinejoin="miter" filter="url(#line-glow)" d={LINE_PATH_D} />
                </svg>
              </div>
            ))}
          </div>
          <div className="central-core__nucleus">
            <div className="central-core__ring central-core__ring--outer" />
            <div className="central-core__ring central-core__ring--loader" />
            <div className="central-core__circle">
              <div className="central-core__avatar">
                <img
                  src="/heroJose.png"
                  alt="Jose Carlos"
                  className="central-core__avatar-img"
                />
              </div>
            </div>
          </div>
          <nav className="menu-ring menu-ring--desktop" aria-label="Navegación principal">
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
          </nav>
        </div>
        <p className="central-core__role-line" aria-hidden="true">
          FULL-STACK & MOBILE DEV
        </p>
        <p className="central-core__name" aria-hidden="true">
          JOSE CARLOS
        </p>
        <MobileNav />
        </div>
      </div>
    </section>
  );
};

