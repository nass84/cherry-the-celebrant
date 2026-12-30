import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";

export interface GalleryPhoto {
  src: string;
  alt: string;
  /** Width divided by height, so rows line up before the photos load. */
  ratio: number;
}

/** Photos that stay side by side on phones. A wide photo can be on its own. */
type PhotoGroup = GalleryPhoto[];
type PhotoRow = PhotoGroup[];

export interface GalleryLayout {
  favourites: PhotoRow[];
  more: PhotoRow[];
}

const GAP = 16;

/** Whole, uncropped photos sized so that every row fills the full width. */
function PhotoRows({ rows }: { rows: PhotoRow[] }) {
  return rows.map((groups, row) => (
    <div key={row} className="flex flex-col sm:flex-row gap-4">
      {groups.map((photos, group) => (
        <div
          key={group}
          className="flex gap-4 min-w-0"
          style={{ flex: `${photos.reduce((sum, { ratio }) => sum + ratio, 0)} 1 ${(photos.length - 1) * GAP}px` }}
        >
          {photos.map(({ src, alt, ratio }) => (
            <img
              key={src}
              src={src}
              alt={alt}
              className="block w-0 min-w-0 object-cover rounded-md"
              style={{ flex: `${ratio} 1 0px`, aspectRatio: ratio }}
              loading="lazy"
              decoding="async"
              data-testid="img-gallery"
            />
          ))}
        </div>
      ))}
    </div>
  ));
}

export function PhotoGallery({ favourites, more }: GalleryLayout) {
  const [showAll, setShowAll] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const toggle = () => {
    setShowAll(!showAll);
    // Closing removes the photos above the button, so bring it back into view.
    if (showAll) requestAnimationFrame(() => buttonRef.current?.scrollIntoView({ block: "center" }));
  };

  return (
    <div className="space-y-4">
      <PhotoRows rows={favourites} />
      {showAll && <PhotoRows rows={more} />}
      <div className="pt-6 text-center">
        <Button
          ref={buttonRef}
          size="lg"
          onClick={toggle}
          aria-expanded={showAll}
          className="bg-[#AB0F25] hover:bg-[#8B0C1E] text-white border-0 rounded-full font-['Nunito',sans-serif]"
          data-testid="button-gallery-toggle"
        >
          {showAll ? "Show fewer photos" : "See all photos"}
        </Button>
      </div>
    </div>
  );
}
