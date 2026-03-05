"use client";

import type React from "react";
import { useState, useEffect } from "react";
import { SkillCard } from "./SkillCard";
import { STACK_CATEGORIES } from "@/data/skills";
import type { StackItem } from "@/data/skills";

function chunkHexRows(items: StackItem[], firstRowSize: number, secondRowSize: number): StackItem[][] {
  const rows: StackItem[][] = [];
  let i = 0;
  while (i < items.length) {
    const size = rows.length % 2 === 0 ? firstRowSize : secondRowSize;
    rows.push(items.slice(i, i + size));
    i += size;
  }
  return rows;
}

function useHexCols() {
  const [cols, setCols] = useState({ first: 5, second: 4 });
  useEffect(() => {
    const update = () => {
      const w = typeof window !== "undefined" ? window.innerWidth : 1024;
      if (w < 420) setCols({ first: 2, second: 2 });
      else if (w < 640) setCols({ first: 3, second: 2 });
      else if (w < 900) setCols({ first: 4, second: 3 });
      else setCols({ first: 5, second: 4 });
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return cols;
}

function DownloadIcon() {
  return (
    <svg
      className="cv-download__icon"
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );
}

export const SkillsSection: React.FC = () => {
  const hexCols = useHexCols();

  return (
    <div className="skills">
      <div className="skills__content">
        <div className="cv-download cv-download--stack">
          <p className="cv-download__intro">
            ¿Quieres guardártelo para verlo después?
          </p>
          <div className="cv-download__buttons">
            <a
              href="/CV_JOSE_CARLOS_SANCHEZ.pdf"
              className="cv-download__btn"
              download
              rel="noopener noreferrer"
            >
              <DownloadIcon />
              <span>CV (Español)</span>
            </a>
            <a
              href="/CV_JOSE_CARLOS_SANCHEZ_EN.pdf"
              className="cv-download__btn"
              download
              rel="noopener noreferrer"
            >
              <DownloadIcon />
              <span>CV (English)</span>
            </a>
          </div>
        </div>
        {STACK_CATEGORIES.map((category) => (
          <section
            key={category.id}
            className="skills__category-section"
            aria-labelledby={`stack-category-${category.id}`}
          >
            <h2
              id={`stack-category-${category.id}`}
              className="skills__category-title"
            >
              {category.label}
            </h2>
            <p className="skills__category-description">
              {category.description}
            </p>
            <div className="skills__grid" role="list">
              {chunkHexRows(category.items, hexCols.first, hexCols.second).map((row, rowIndex) => (
                <div
                  key={rowIndex}
                  className={`skills__grid-row ${rowIndex % 2 === 1 ? "skills__grid-row--odd" : ""}`}
                >
                  {row.map((item) => (
                    <SkillCard
                      key={item.name}
                      name={item.name}
                      tag={item.tag}
                    />
                  ))}
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};
