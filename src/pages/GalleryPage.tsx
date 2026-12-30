import { useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

import image1 from "@/assets/joyful-wedding-ceremony-hero-image.webp";
import image2 from "@/assets/garden-wedding-venue.webp";
import image3 from "@/assets/beach-wedding-sunset-ceremony.webp";
import image4 from "@/assets/wedding-ceremony-venue-setup.webp";
import image5 from "@/assets/wedding-rings-ceremony-detail.webp";
import image6 from "@/assets/funeral-memorial-service-setting.webp";
import image7 from "@/assets/naming-ceremony-celebration.webp";
import image8 from "@/assets/celebration-of-life-gathering.webp";
import image9 from "@/assets/family-celebration-embrace.webp";


const galleryImages = [
  { src: image1, alt: "Joyful wedding ceremony moment", category: "Wedding" },
  { src: image2, alt: "Garden wedding venue", category: "Wedding" },
  { src: image3, alt: "Beach wedding at sunset", category: "Wedding" },
  { src: image4, alt: "Wedding ceremony setup", category: "Wedding" },
  { src: image5, alt: "Wedding rings exchange", category: "Wedding" },
  { src: image6, alt: "Memorial service setting", category: "Funeral" },
  { src: image7, alt: "Naming ceremony celebration", category: "Naming" },
  { src: image8, alt: "Celebration of life gathering", category: "Celebration" },
  { src: image9, alt: "Family celebration", category: "Celebration" },
];

export default function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  return (
    <div>
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="font-serif text-5xl font-light text-foreground mb-6">
              Gallery
            </h1>
            <p className="text-base text-muted-foreground max-w-2xl mx-auto">
              Moments from ceremonies I've had the honor to create and conduct
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {galleryImages.map((image, index) => (
              <div
                key={index}
                className="relative aspect-[4/3] overflow-hidden rounded-md cursor-pointer hover-elevate transition-all"
                onClick={() => setSelectedImage(index)}
                data-testid={`image-gallery-${index}`}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 hover:opacity-100 transition-opacity flex items-end">
                  <p className="text-white p-4 text-sm">{image.category}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {selectedImage !== null && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
          data-testid="lightbox-overlay"
        >
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-4 right-4 text-white hover:bg-white/20"
            onClick={() => setSelectedImage(null)}
            data-testid="button-close-lightbox"
          >
            <X className="h-6 w-6" />
          </Button>
          <img
            src={galleryImages[selectedImage].src}
            alt={galleryImages[selectedImage].alt}
            className="max-w-full max-h-full object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
