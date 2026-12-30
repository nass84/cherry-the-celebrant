import { useState } from "react";
import { cn } from "@/lib/utils";

const TILE_RATIO = 3 / 4;

interface GalleryPhotoProps {
  src: string;
  alt: string;
  "data-testid"?: string;
}

/**
 * A photo cropped to fill its tile, which zooms out to show the whole picture
 * on hover, keyboard focus or tap. It is a button so that taps and keys work.
 */
export function GalleryPhoto({ src, alt, "data-testid": testId }: GalleryPhotoProps) {
  const [ratio, setRatio] = useState(TILE_RATIO);
  const wide = ratio > TILE_RATIO;
  // How far the filled photo has to shrink before all of it fits in the tile.
  const fit = wide ? TILE_RATIO / ratio : ratio / TILE_RATIO;

  return (
    <button
      type="button"
      className="group relative block w-full aspect-[3/4] overflow-hidden rounded-md cursor-zoom-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#AB0F25]"
      style={{ "--fit": fit } as React.CSSProperties}
      data-testid={testId}
    >
      <img
        src={src}
        alt={alt}
        onLoad={({ currentTarget: img }) => setRatio(img.naturalWidth / img.naturalHeight)}
        className={cn(
          "absolute left-1/2 top-1/2 max-w-none -translate-x-1/2 -translate-y-1/2 rounded-md",
          "transition-transform duration-500 motion-reduce:transition-none",
          "group-hover:scale-[var(--fit)] group-focus-visible:scale-[var(--fit)]",
          wide ? "h-full w-auto" : "w-full h-auto",
        )}
        loading="lazy"
        decoding="async"
      />
    </button>
  );
}
