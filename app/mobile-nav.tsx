"use client";

import { useEffect, useRef } from "react";
import { navLinks } from "./content";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileNav({ isOpen, onClose }: MobileNavProps) {
  const dialog = useRef<HTMLDialogElement>(null);

  // The native dialog handles focus, Escape and blocking the page behind it.
  useEffect(() => {
    if (isOpen) dialog.current?.showModal();
    else dialog.current?.close();
  }, [isOpen]);

  return (
    <dialog ref={dialog} id="mobile-nav" className="mobile-nav" aria-label="Menu" onClose={onClose}>
      <button type="button" className="mobile-nav__close" aria-label="Close menu" onClick={onClose}>
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path d="M22 6 6 22M6 6l16 16" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </button>
      <nav aria-label="Mobile">
        {navLinks.map((link) => (
          <a key={link.id} href={`#${link.id}`} onClick={onClose}>
            {link.label}
          </a>
        ))}
        <a href="#contact" onClick={onClose}>
          Start a project
        </a>
      </nav>
    </dialog>
  );
}
