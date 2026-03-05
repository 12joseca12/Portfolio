"use client";

import type React from "react";

type SkillCardProps = {
  name: string;
  tag?: string;
};

export const SkillCard: React.FC<SkillCardProps> = ({ name, tag }) => {
  return (
    <article className="skill-card skill-card--hex" aria-label={name}>
      <div className="skill-card__inner">
        <h3 className="skill-card__name">{name.toUpperCase()}</h3>
        {tag ? (
          <p className="skill-card__tag" aria-hidden="true">
            {tag}
          </p>
        ) : null}
      </div>
    </article>
  );
};
