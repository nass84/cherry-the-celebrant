import { Button } from "@/components/ui/button";
import { Link } from "wouter";

interface HeroProps {
  image: string;
  title: string;
  subtitle: string;
  showCTA?: boolean;
  height?: "full" | "medium";
}

export default function Hero({ image, title, subtitle, showCTA = true, height = "full" }: HeroProps) {
  const heightClass = height === "full" ? "h-[85vh] min-h-[600px]" : "h-[50vh] min-h-[400px]";

  return (
    <section className={`relative ${heightClass} flex items-center justify-center overflow-hidden`}>
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${image})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/50" />
      
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-white mb-6 leading-tight" data-testid="text-hero-title">
          {title}
        </h1>
        <p className="text-lg sm:text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed" data-testid="text-hero-subtitle">
          {subtitle}
        </p>
        
        {showCTA && (
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              variant="outline"
              className="backdrop-blur-md bg-white/10 border-white/20 text-white hover:bg-white/20"
              asChild
              data-testid="button-hero-consultation"
            >
              <Link href="/contact">Book a Consultation</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="backdrop-blur-md bg-white/10 border-white/20 text-white hover:bg-white/20"
              asChild
              data-testid="button-hero-services"
            >
              <Link href="#services">Explore Services</Link>
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
