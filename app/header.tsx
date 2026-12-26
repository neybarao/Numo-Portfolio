"use client";

import { useEffect, useRef, useState } from "react";
import { navLinks } from "./content";
import { MobileNav } from "./mobile-nav";
import { NumoLogo } from "./numo-logo";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const burger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const hero = document.querySelector<HTMLElement>(".hero");
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const pastHero = y > (hero?.offsetHeight ?? window.innerHeight) - 80;
      setSolid(pastHero);
      if (Math.abs(y - last) > 4) {
        setHidden(pastHero && y > last);
        last = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => {
    setMenuOpen(false);
    burger.current?.focus({ preventScroll: true });
  };

  return (
    <>
      <header className="header" data-solid={solid || undefined} data-hidden={hidden || undefined}>
        <a href="#main" className="header__logo" aria-label="Numo, back to top">
          <NumoLogo />
        </a>
        <nav className="header__nav" aria-label="Main">
          {navLinks.map((link) => (
            <a key={link.id} href={`#${link.id}`}>
              {link.label}
            </a>
          ))}
        </nav>
        <a href="#contact" className="header__cta">
          Start a project
        </a>
        <button
          ref={burger}
          type="button"
          className="header__burger"
          aria-label="Open menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          onClick={() => setMenuOpen(true)}
        >
          <span />
          <span />
        </button>
      </header>
      <MobileNav isOpen={menuOpen} onClose={closeMenu} />
    </>
  );
}
