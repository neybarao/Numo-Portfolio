import type { Metadata } from "next";
import { NumoLogo } from "./numo-logo";

export const metadata: Metadata = { title: "Page not found | Numo", robots: { index: false } };

export default function NotFound() {
  return (
    <main className="missing">
      <NumoLogo className="missing__logo" accentO />
      <h1>This page doesn&rsquo;t exist</h1>
      <p>The address may have changed. Everything about Numo is on the home page.</p>
      <a href="/" className="btn btn--accent">
        Go to the home page
      </a>
    </main>
  );
}
