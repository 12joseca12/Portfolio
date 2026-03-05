"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MAIN_SECTIONS } from "@/data/sections";

const BODY_CLASS_EXTENDED = "side-menu-extended";

export function SideMenu() {
  const pathname = usePathname();
  const [isExtended, setIsExtended] = useState(true);
  const [isOpenMobile, setIsOpenMobile] = useState(false);

  useEffect(() => {
    document.body.classList.toggle(BODY_CLASS_EXTENDED, isExtended);
    return () => document.body.classList.remove(BODY_CLASS_EXTENDED);
  }, [isExtended]);

  const toggleExtended = () => setIsExtended((v) => !v);
  const closeMobile = () => setIsOpenMobile(false);

  return (
    <>
      <button
        type="button"
        className="side-menu__trigger"
        onClick={() => setIsOpenMobile((v) => !v)}
        aria-label={isOpenMobile ? "Cerrar menú" : "Abrir menú"}
        aria-expanded={isOpenMobile}
      >
        <span className="side-menu__trigger-icon" aria-hidden="true" />
      </button>

      <div
        className="side-menu__backdrop"
        aria-hidden="true"
        data-visible={isOpenMobile}
        onClick={closeMobile}
      />

      <aside
        className={`side-menu ${isExtended ? "side-menu--extended" : "side-menu--closed"} ${isOpenMobile ? "side-menu--mobile-open" : ""}`}
        aria-label="Navegación principal"
      >
        <div className="side-menu__inner">
          <button
            type="button"
            className="side-menu__toggle"
            onClick={toggleExtended}
            aria-label={isExtended ? "Contraer menú" : "Expandir menú"}
            title={isExtended ? "Contraer" : "Expandir"}
          >
            <span className="side-menu__toggle-chevron" aria-hidden="true" />
          </button>

          <nav className="side-menu__nav">
            {MAIN_SECTIONS.map((section) => {
              const isActive =
                pathname === section.path ||
                (section.path !== "/" && pathname.startsWith(section.path));
              return (
                <Link
                  key={section.path}
                  href={section.path}
                  className={`side-menu__item ${isActive ? "side-menu__item--active" : ""}`}
                  onClick={closeMobile}
                  aria-current={isActive ? "page" : undefined}
                >
                  <span className="side-menu__icon" aria-hidden="true">
                    {section.icon}
                  </span>
                  <span className="side-menu__label">{section.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </aside>
    </>
  );
}
