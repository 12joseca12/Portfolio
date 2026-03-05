"use client";

import type React from "react";
import { useRouter } from "next/navigation";

type MenuIconProps = {
  id: string;
  title: string;
  subtitle: string;
  variant: "blue" | "purple";
  positionClass: string;
  href?: string;
};

const InnerContent: React.FC<Pick<MenuIconProps, "id" | "title" | "subtitle">> = ({
  id,
  title,
  subtitle,
}) => (
  <div className="menu-icon__inner">
    <div className="menu-icon__icon" />
    <div className="menu-icon__texts">
      <span className="menu-icon__meta">{id}</span>
      <span className="menu-icon__title">{title}</span>
      <span className="menu-icon__subtitle">{subtitle}</span>
    </div>
  </div>
);

export const MenuIcon: React.FC<MenuIconProps> = ({
  id,
  title,
  subtitle,
  variant,
  positionClass,
  href,
}) => {
  const router = useRouter();
  const className = `menu-icon menu-icon--${variant} ${positionClass}`;

  if (href) {
    const goTo = () => {
      router.push(href);
    };
    return (
      <div
        role="link"
        tabIndex={0}
        className={className}
        onClick={goTo}
        onKeyDown={(e: React.KeyboardEvent) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            goTo();
          }
        }}
        aria-label={`Ir a ${title}. Pulsar para abrir.`}
      >
        <InnerContent id={id} title={title} subtitle={subtitle} />
      </div>
    );
  }

  return (
    <button type="button" className={className}>
      <InnerContent id={id} title={title} subtitle={subtitle} />
    </button>
  );
};

