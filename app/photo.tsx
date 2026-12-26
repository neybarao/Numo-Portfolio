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

const manifest = sizesByName as Record<string, { width: number; height: number; widths: number[] }>;

const srcSet = (name: string, ext: string) =>
  manifest[name].widths.map((w) => `/images/${name}-${w}.${ext} ${w}w`).join(", ");

export function Photo({ name, alt, sizes, className, priority, tall }: PhotoProps) {
  const { width, height, widths } = manifest[name];
  return (
    <picture className={className}>
      {tall && (
        <>
          <source media="(max-width: 860px)" type="image/avif" srcSet={srcSet(tall, "avif")} sizes={sizes} />
          <source media="(max-width: 860px)" type="image/webp" srcSet={srcSet(tall, "webp")} sizes={sizes} />
        </>
      )}
      <source type="image/avif" srcSet={srcSet(name, "avif")} sizes={sizes} />
      <img
        src={`/images/${name}-${widths[Math.min(1, widths.length - 1)]}.webp`}
        srcSet={srcSet(name, "webp")}
        sizes={sizes}
        width={width}
        height={height}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
      />
    </picture>
  );
}
