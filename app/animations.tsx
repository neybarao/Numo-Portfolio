"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Scroll motion for the large photos. Content never depends on it to be visible. */
export function Animations() {
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.to(".hero__photo img", {
        scale: 1.08,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
      });
      gsap.fromTo(
        ".formats__photo img",
        { scale: 1.12 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: { trigger: ".formats__photo", start: "top bottom", end: "bottom top", scrub: true },
        },
      );
      gsap.fromTo(
        ".when__photo img",
        { scale: 1.14, rotate: -3 },
        {
          scale: 1.02,
          rotate: 0,
          ease: "none",
          scrollTrigger: { trigger: ".when", start: "top bottom", end: "bottom top", scrub: true },
        },
      );
    });
    return () => mm.revert();
  }, []);

  return null;
}
