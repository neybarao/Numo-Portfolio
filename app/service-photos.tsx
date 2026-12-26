"use client";

import { Children, useEffect, useState, type ReactNode } from "react";

/** Desktop only: one pinned photo that follows the service being read. */
export function ServicePhotos({ images, children }: { images: string[]; children: ReactNode }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const rows = Array.from(document.querySelectorAll<HTMLElement>("[data-service]"));
    // A thin band across the middle of the screen decides which service is current.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(images.indexOf((entry.target as HTMLElement).dataset.service ?? ""));
          }
        }
      },
      { rootMargin: "-49% 0px -50% 0px" },
    );
    rows.forEach((row) => observer.observe(row));
    return () => observer.disconnect();
  }, [images]);

  useEffect(() => {
    document.querySelectorAll<HTMLElement>("[data-service]").forEach((row, i) => {
      row.toggleAttribute("data-active", i === active);
    });
  }, [active]);

  return (
    <div className="services__stage" aria-hidden="true">
      <div className="services__frame">
        {Children.map(children, (child, i) => (
          <div className="services__slide" data-state={i === active ? "on" : i < active ? "past" : "next"}>
            {child}
          </div>
        ))}
      </div>
    </div>
  );
}
