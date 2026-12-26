import type { CSSProperties } from "react";
import sizesByName from "./images.json";

interface PhotoProps {
  name: string;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
  /** Optional portrait version for narrow screens. */
  tall?: string;
}

interface ImageInfo {
  width: number;
  height: number;
  widths: number[];
  blur: string;
}

const manifest = sizesByName as Record<string, ImageInfo>;

const srcSet = (name: string) =>
  manifest[name].widths.map((w) => `/images/${name}-${w}.webp ${w}w`).join(", ");

/** Runs in the head: keeps each photo blurred until it is fully decoded. */
export const photoRevealScript = `(function(d){d.documentElement.classList.add("js");function r(e){var i=e.target;if(!i.matches||!i.matches("img[data-photo]"))return;var f=function(){i.setAttribute("data-loaded","")};i.decode?i.decode().then(f,f):f()}d.addEventListener("load",r,true);d.addEventListener("error",r,true)})(document)`;

export function Photo({ name, alt, sizes, className, priority, tall }: PhotoProps) {
  const { width, height, widths, blur } = manifest[name];
  const placeholder = {
    "--blur": `url(${blur})`,
    "--blur-tall": tall && `url(${manifest[tall].blur})`,
  } as CSSProperties;

  return (
    <picture className={className}>
      {tall && <source media="(max-width: 860px)" type="image/webp" srcSet={srcSet(tall)} sizes={sizes} />}
      <img
        src={`/images/${name}-${widths[Math.min(1, widths.length - 1)]}.webp`}
        srcSet={srcSet(name)}
        sizes={sizes}
        width={width}
        height={height}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
        data-photo=""
        style={placeholder}
        suppressHydrationWarning
      />
    </picture>
  );
}
