"use client";

import { Children, useEffect, useRef, useState, type ReactNode } from "react";

/** Desktop only: one pinned photo that follows the service being read. */
export function ServicePhotos({ images, children }: { images: string[]; children: ReactNode }) {
  const [active, setActive] = useState(0);
  const stage = useRef<HTMLDivElement>(null);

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

  // Waiting slides are clipped, so lazy loading would only fetch each one as it appears.
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.querySelectorAll("img").forEach((img) => (img.loading = "eager"));
        observer.disconnect();
      },
      { rootMargin: "600px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.querySelectorAll<HTMLElement>("[data-service]").forEach((row, i) => {
      row.toggleAttribute("data-active", i === active);
    });
  }, [active]);

  return (
    <div ref={stage} className="services__stage" aria-hidden="true">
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
