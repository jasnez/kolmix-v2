"use client";

import Image from "next/image";

type ResponsiveImageProps = {
  /** Bazna putanja bez ekstenzije, npr. /images/categories/zacini */
  basePath: string;
  /** Širine u px za srcSet (npr. [400, 640, 800]). Ako prazno, koristi se next/image s fallbackPath. */
  widths?: number[];
  /** Fallback slika (npr. .jpg ili .png) kada nema WebP varijanti */
  fallbackExt?: string;
  alt: string;
  /** Za fill layout – roditelj mora imati position relative i aspect ratio */
  fill?: boolean;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

/**
 * Koristi pregenerirane WebP varijante (-400w.webp, -640w.webp, ...) za responzivno učitavanje.
 * Ako widths nije naveden ili varijante ne postoje, fallback na next/image s jednom slikom.
 */
export function ResponsiveImage({
  basePath,
  widths = [],
  fallbackExt = "jpg",
  alt,
  fill = true,
  className = "",
  sizes = "(max-width: 768px) 100vw, 33vw",
  priority = false,
}: ResponsiveImageProps) {
  const fallbackSrc = `${basePath}.${fallbackExt}`;

  if (widths.length === 0) {
    return (
      <Image
        src={fallbackSrc}
        alt={alt}
        fill={fill}
        className={className}
        sizes={sizes}
        priority={priority}
      />
    );
  }

  const srcSetWebp = widths
    .map((w) => `${basePath}-${w}w.webp ${w}w`)
    .join(", ");

  return (
    <picture className={fill ? "absolute inset-0 block" : "block"}>
      <source type="image/webp" srcSet={srcSetWebp} sizes={sizes} />
      <img
        src={fallbackSrc}
        alt={alt}
        className={`object-cover ${fill ? "h-full w-full" : ""} ${className}`}
        sizes={sizes}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
      />
    </picture>
  );
}
