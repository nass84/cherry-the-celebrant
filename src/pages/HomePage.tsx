import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useLocation } from "wouter";
import { Heart, Sparkles, Baby, Mic2 } from "lucide-react";
import weddingImageV3 from "@/assets/weddings.webp";
import funeralImageV3 from "@/assets/funeral.webp";
import namingImageV3 from "@/assets/naming.webp";
import mcImageV3 from "@/assets/mc.webp";
import cherryHeroImage from "@/assets/cherry-portrait.webp";
import namingAdultImage from "@/assets/naming.webp";
import namingChildImage from "@/assets/child-naming.webp";
import magpieHeroImage from "@/assets/home-page.webp";
import dividerDarkImage from "@/assets/divider-dark.webp";

export default function HomePage() {
  const [, setLocation] = useLocation();
  const [showWelcomeModal, setShowWelcomeModal] = useState(true);
  const [showNamingDialog, setShowNamingDialog] = useState(false);

  const handleEventSelection = (type: "wedding" | "funeral" | "naming" | "mc", path: string) => {
    if (type === "naming") {
      setShowWelcomeModal(false);
      setShowNamingDialog(true);
      return;
    }
    setShowWelcomeModal(false);
    setLocation(path);
    window.scrollTo(0, 0);
  };

  const handleNamingSelection = (namingType: "adult" | "child") => {
    setShowNamingDialog(false);
    setLocation(`/services/naming-ceremonies/${namingType}`);
    window.scrollTo(0, 0);
  };

  const eventOptions = [
    {
      type: "wedding" as const,
      title: "Wedding",
      subtitle: "For Joy",
      description: "Let's create something joyful and unique",
      icon: Heart,
      path: "/services/weddings",
      color: "text-[#d30058]",
      image: weddingImageV3
    },
    {
      type: "funeral" as const,
      title: "Funeral",
      subtitle: "For Sorrow",
      description: "A ceremony that honours their story with warmth and care",
      icon: Sparkles,
      path: "/services/funerals",
      color: "text-gray-600",
      image: funeralImageV3
    },
    {
      type: "naming" as const,
      title: "Naming Ceremony",
      subtitle: "For Life",
      description: "Welcome them to the world with warmth and love",
      icon: Baby,
      path: "/services/naming-ceremonies",
      color: "text-[#d30058]",
      image: namingImageV3
    },
    {
      type: "mc" as const,
      title: "MC / Event",
      subtitle: "For Celebration",
      description: "Hosting a special event? I'll keep the moments memorable",
      icon: Mic2,
      path: "/services/mc",
      color: "text-[#d30058]",
      image: mcImageV3
    }
  ];

  return (
    <div className="min-h-screen bg-[#f5f1e8] dark:bg-gray-900">
      {/* Welcome Modal */}
      <Dialog open={showWelcomeModal} onOpenChange={setShowWelcomeModal}>
        <DialogContent 
          className="max-w-5xl max-h-[calc(100dvh-5vh)] sm:h-auto sm:max-h-[90vh] overflow-y-auto bg-transparent border-0 top-[2.5vh] translate-y-0 sm:top-[50%] sm:translate-y-[-50%] p-0"
          style={{ WebkitOverflowScrolling: 'touch' }}
          data-testid="modal-welcome"
        >
          <div
            className="bg-[#f5f1e8] dark:bg-gray-800 p-6 lg:py-4"
            style={{
              paddingBottom: 'calc(4rem + env(safe-area-inset-bottom, 0px))',
              clipPath: `polygon(
                0% 0.3%, 5% 0.1%, 10% 0.4%, 15% 0.2%, 20% 0.5%, 25% 0.2%, 30% 0.4%, 35% 0.1%, 40% 0.3%, 45% 0.2%, 50% 0.5%, 55% 0.1%, 60% 0.4%, 65% 0.2%, 70% 0.3%, 75% 0.1%, 80% 0.4%, 85% 0.3%, 90% 0.2%, 95% 0.4%, 100% 0.2%,
                99.8% 5%, 99.6% 10%, 99.9% 15%, 99.5% 20%, 99.7% 25%, 99.6% 30%, 99.8% 35%, 99.5% 40%, 99.7% 45%, 99.6% 50%, 99.9% 55%, 99.5% 60%, 99.8% 65%, 99.6% 70%, 99.7% 75%, 99.5% 80%, 99.8% 85%, 99.6% 90%, 99.7% 95%, 99.6% 100%,
                95% 99.8%, 90% 99.6%, 85% 99.7%, 80% 99.5%, 75% 99.8%, 70% 99.6%, 65% 99.7%, 60% 99.5%, 55% 99.8%, 50% 99.6%, 45% 99.7%, 40% 99.5%, 35% 99.8%, 30% 99.6%, 25% 99.7%, 20% 99.5%, 15% 99.8%, 10% 99.6%, 5% 99.7%, 0% 99.6%,
                0.2% 95%, 0.4% 90%, 0.1% 85%, 0.5% 80%, 0.3% 75%, 0.4% 70%, 0.2% 65%, 0.5% 60%, 0.3% 55%, 0.4% 50%, 0.1% 45%, 0.5% 40%, 0.2% 35%, 0.4% 30%, 0.3% 25%, 0.5% 20%, 0.2% 15%, 0.4% 10%, 0.3% 5%
              )`,
              filter: 'drop-shadow(2px 4px 12px rgba(0, 0, 0, 0.1))'
            }}
          >
            <DialogHeader>
              <DialogTitle className="sr-only">Welcome to Cherry the Celebrant</DialogTitle>
              <DialogDescription className="sr-only">
                Learn about Cherry and choose your ceremony type
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-3">
            {/* Cherry's Picture and Story */}
            {/* Mobile Layout */}
            <div className="flex flex-col items-center space-y-4 lg:hidden">
              <div className="space-y-4 text-center">
                <h2 className="font-['MonteCarlo',cursive] text-black dark:text-white font-black text-[36px] mt-4">
                  One For Sorrow,<br className="sm:hidden" /> Two For Joy
                </h2>
                <div className="space-y-4">
                  <p className="text-sm lg:text-base font-['Nunito',sans-serif] text-gray-700 dark:text-gray-300 leading-relaxed">I'm Cherry, an independent celebrant here to mark all of life's important moments.<br />
                  For sorrow, for joy, for a girl, for a boy, and all that's in between!</p>
                </div>
              </div>
            </div>
            
            {/* Desktop Layout */}
            <div className="hidden lg:block -mt-8">
              <div className="space-y-2">
                <h2 className="font-['MonteCarlo',cursive] text-3xl text-black dark:text-white font-black">
                  One for Sorrow, Two for Joy
                </h2>
                <div className="space-y-2">
                  <p className="text-sm font-['Nunito',sans-serif] text-gray-700 dark:text-gray-300 leading-relaxed">
                    I'm Cherry, an independent celebrant here to mark all of life's important moments.
                    For sorrow, for joy, for a girl, for a boy, and all that's in between!
                  </p>
                  <p className="text-sm font-['Nunito',sans-serif] text-gray-700 dark:text-gray-300 leading-relaxed">
                    From weddings that break the rules and really show your style without the stuffiness to celebrations of life that take a standard funeral and make it all about the life & heart of the person we're saying goodbye to.
                  </p>
                  <p className="text-sm font-['Nunito',sans-serif] text-gray-700 dark:text-gray-300 leading-relaxed">
                    For couples of all genders, all orientations, and all love stories in between, I'm here to tell your story, share what's important and leave out what isn't.
                  </p>
                  <p className="text-sm font-['Nunito',sans-serif] text-gray-700 dark:text-gray-300 leading-relaxed">
                    The service we create together will be full of love, passion and, most of all, be truly from the heart.
                  </p>
                </div>
              </div>
            </div>

            {/* Event Selection in Modal */}
            <div className="lg:-mt-2">
              <h3 className="text-base lg:text-lg font-['Nunito',sans-serif] text-black dark:text-white mb-2 lg:mb-3 text-center font-bold">
                What can I help you with?
              </h3>
              
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {eventOptions.map((option) => {
                  return (
                    <Card
                      key={option.type}
                      role="button"
                      tabIndex={0}
                      className="overflow-hidden hover-elevate active-elevate-2 cursor-pointer transition-all bg-white dark:bg-gray-700 border-2 border-black dark:border-white touch-manipulation"
                      onClick={() => handleEventSelection(option.type, option.path)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleEventSelection(option.type, option.path);
                        }
                      }}
                      data-testid={`card-event-${option.type}`}
                    >
                      <div className="aspect-[3/2] overflow-hidden relative">
                        <img
                          src={option.image}
                          alt={option.title}
                          className="w-full h-full object-contain"
                          loading="eager"
                          decoding="async"
                        />
                      </div>
                      <div className="p-3 text-center">
                        <h4 className="text-base font-['Instrument_Serif',serif] text-black dark:text-white">
                          {option.title}
                        </h4>
                      </div>
                    </Card>
                  );
                })}
              </div>
              
              <p className="text-sm font-['Nunito',sans-serif] text-gray-700 dark:text-gray-300 leading-relaxed text-center mt-4 lg:hidden">
                From weddings that break the rules and really show your style without the stuffiness to celebrations of life that take a standard funeral and make it all about the life & heart of the person we're saying goodbye to.
              </p>
              <p className="text-sm font-['Nunito',sans-serif] text-gray-700 dark:text-gray-300 leading-relaxed text-center mt-2 lg:hidden">
                For couples of all genders, all orientations, and all love stories in between, I'm here to tell your story, share what's important and leave out what isn't.
              </p>
              <p className="text-sm font-['Nunito',sans-serif] text-gray-700 dark:text-gray-300 leading-relaxed text-center mt-2 lg:hidden">
                The service we create together will be full of love, passion and, most of all, be truly from the heart.
              </p>
            </div>
          </div>
          </div>
        </DialogContent>
      </Dialog>
      {/* Naming Ceremony Selection Dialog */}
      <Dialog open={showNamingDialog} onOpenChange={setShowNamingDialog}>
        <DialogContent 
          className="max-w-2xl max-h-[calc(100dvh-2rem)] overflow-y-auto bg-[#f5f1e8] dark:bg-gray-800 border-2 border-black dark:border-white"
          style={{ WebkitOverflowScrolling: 'touch' }}
          data-testid="modal-naming-selection"
        >
          <DialogHeader>
            <DialogTitle className="font-['Instrument_Serif',serif] text-3xl text-center text-black dark:text-white mb-3">
              Naming Ceremony
            </DialogTitle>
            <DialogDescription className="text-center font-['Nunito',sans-serif] text-black dark:text-gray-200 mt-2 text-base">
              Is this ceremony for an adult or a child?
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-6 mt-4">
            <Card
              role="button"
              tabIndex={0}
              className="overflow-hidden hover-elevate active-elevate-2 cursor-pointer transition-all bg-white dark:bg-gray-700 border-2 border-black dark:border-white p-0 touch-manipulation"
              onClick={() => handleNamingSelection("child")}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleNamingSelection("child");
                }
              }}
              data-testid="card-naming-child"
            >
              <div className="h-36 sm:h-48 overflow-hidden bg-white dark:bg-gray-700 flex items-center justify-center">
                <img
                  src={namingChildImage}
                  alt="Child Naming Ceremony"
                  className="max-w-full max-h-full object-contain"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="p-3 sm:p-6 text-center">
                <h3 className="text-lg sm:text-2xl font-['Instrument_Serif',serif] text-black dark:text-white mb-1 sm:mb-2">
                  Child
                </h3>
                <p className="text-xs sm:text-sm font-['Nunito',sans-serif] text-gray-700 dark:text-gray-300">
                  Welcome a new life into the world
                </p>
              </div>
            </Card>
            
            <Card
              role="button"
              tabIndex={0}
              className="overflow-hidden hover-elevate active-elevate-2 cursor-pointer transition-all bg-white dark:bg-gray-700 border-2 border-black dark:border-white p-0 touch-manipulation"
              onClick={() => handleNamingSelection("adult")}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleNamingSelection("adult");
                }
              }}
              data-testid="card-naming-adult"
            >
              <div className="h-36 sm:h-48 overflow-hidden bg-white dark:bg-gray-700 flex items-center justify-center">
                <img
                  src={namingAdultImage}
                  alt="Adult Naming Ceremony"
                  className="max-w-full max-h-full object-contain"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="p-3 sm:p-6 text-center">
                <h3 className="text-lg sm:text-2xl font-['Instrument_Serif',serif] text-black dark:text-white mb-1 sm:mb-2">
                  Adult
                </h3>
                <p className="text-xs sm:text-sm font-['Nunito',sans-serif] text-gray-700 dark:text-gray-300">
                  Mark a new beginning or significant transition
                </p>
              </div>
            </Card>
          </div>
        </DialogContent>
      </Dialog>
      {/* Hero Section */}
      <section className="relative py-16 lg:py-24 bg-[#f5f1e8] dark:bg-gray-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Mobile Layout - Bird Logo Only */}
          <div className="lg:hidden flex flex-col items-center space-y-6">
            <img 
              src={magpieHeroImage} 
              alt="Cherry the Celebrant logo featuring two magpies symbolising joy"
              className="w-48 h-auto"
              loading="eager"
              decoding="async"
              data-testid="img-logo-mobile"
            />
            <div className="text-center">
              <h1 className="font-['MonteCarlo',cursive] text-4xl sm:text-5xl text-black dark:text-white mb-6 leading-tight font-black" data-testid="text-hero-title">
                One for Sorrow, Two for Joy
              </h1>
              <p className="text-lg text-gray-700 dark:text-gray-300 mb-8 leading-relaxed font-['Nunito',sans-serif]" data-testid="text-hero-subtitle">
                I'm Cherry, an independent celebrant here to mark all of life's important moments. For sorrow, for joy, for a girl, for a boy, and all that's in between!<br /><br />
                From weddings that break the rules and really show your style without the stuffiness to celebrations of life that take a standard funeral and make it all about the life & heart of the person we're saying goodbye to.<br /><br />
                For couples of all genders, all orientations, and all love stories in between, I'm here to tell your story, share what's important and leave out what isn't.<br /><br />The service we create together will be full of love, passion and, most of all, be truly from the heart.
              </p>
              
              <div className="flex flex-col items-center gap-4 w-full max-w-xs mx-auto">
                <Button
                  size="lg"
                  className="bg-[#AB0F25] hover:bg-[#8B0C1E] text-white border-0 w-full"
                  asChild
                  data-testid="button-hero-consultation"
                >
                  <a href="/contact">Book a Consultation</a>
                </Button>
                <Button
                  size="lg"
                  className="bg-white text-[#e23b4d] border border-[#e23b4d] w-full"
                  asChild
                  data-testid="button-hero-services"
                >
                  <a href="#services">Explore Services</a>
                </Button>
              </div>
            </div>
          </div>

          {/* Desktop Layout - Text Left, Cherry's Image Right */}
          <div className="hidden lg:flex lg:items-center lg:gap-12">
            <div className="lg:w-2/3">
              <h1 className="font-['MonteCarlo',cursive] text-5xl lg:text-6xl text-black dark:text-white mb-6 leading-tight font-black" data-testid="text-hero-title-desktop">
                One for Sorrow,<br />Two for Joy
              </h1>
              <p className="text-xl text-gray-700 dark:text-gray-300 mb-8 leading-relaxed font-['Nunito',sans-serif]" data-testid="text-hero-subtitle-desktop">
                I'm Cherry, an independent celebrant here to mark all of life's important moments. For sorrow, for joy, for a girl, for a boy, and all that's in between!<br /><br />
                From weddings that break the rules and really show your style without the stuffiness to celebrations of life that take a standard funeral and make it all about the life & heart of the person we're saying goodbye to.<br /><br />
                For couples of all genders, all orientations, and all love stories in between, I'm here to tell your story, share what's important and leave out what isn't.<br /><br />The service we create together will be full of love, passion and, most of all, be truly from the heart.
              </p>
              
              <div className="flex gap-4">
                <Button
                  size="lg"
                  className="bg-[#AB0F25] hover:bg-[#8B0C1E] text-white border-0"
                  asChild
                  data-testid="button-hero-consultation-desktop"
                >
                  <a href="/contact">Book a Consultation</a>
                </Button>
                <Button
                  size="lg"
                  className="bg-white text-[#e23b4d] border border-[#e23b4d]"
                  asChild
                  data-testid="button-hero-services-desktop"
                >
                  <a href="#services">Explore Services</a>
                </Button>
              </div>
            </div>
            
            <div className="lg:w-1/3 flex items-center justify-center">
              <img 
                src={magpieHeroImage} 
                alt="Cherry the Celebrant logo featuring two magpies symbolising joy"
                className="w-full h-auto"
                loading="eager"
                decoding="async"
                data-testid="img-hero-desktop"
              />
            </div>
          </div>
        </div>
      </section>
      {/* Services Section */}
      <section id="services" className="py-16 bg-white dark:bg-gray-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-['Instrument_Serif',serif] text-4xl text-center mb-4 text-black dark:text-white">
            What are you planning?
          </h2>
          <p className="text-center text-gray-600 dark:text-gray-400 font-['Nunito',sans-serif] mb-12">
            Choose the ceremony that speaks to your heart
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {eventOptions.map((option) => {
              return (
                <Card
                  key={option.type}
                  className="overflow-hidden hover-elevate active-elevate-2 cursor-pointer transition-all bg-white dark:bg-gray-800 border-2 border-black dark:border-white touch-manipulation"
                  onClick={() => handleEventSelection(option.type, option.path)}
                  data-testid={`card-event-${option.type}-main`}
                >
                  <div className="aspect-[3/2] overflow-hidden relative">
                    <img
                      src={option.image}
                      alt={option.title}
                      className="w-full h-full object-contain"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="p-6 text-center">
                    <h3 className="text-2xl font-['Instrument_Serif',serif] text-black dark:text-white mb-2">
                      {option.title}
                    </h3>
                    <p className="text-sm font-['Nunito',sans-serif] text-[#e23b4d] dark:text-[#ff6b7f] mb-3 italic">
                      {option.subtitle}
                    </p>
                    <p className="text-gray-700 dark:text-gray-300 font-['Nunito',sans-serif]">
                      {option.description}
                    </p>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>
      {/* About Preview */}
      <section className="py-16 bg-white dark:bg-gray-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Mobile Layout */}
          <div className="lg:hidden mb-8">
            <img 
              src={cherryHeroImage} 
              alt="Cherry, an independent celebrant based in Birmingham"
              className="w-full md:w-auto md:h-[33vh] rounded-md"
              loading="lazy"
              decoding="async"
              data-testid="img-about-cherry-mobile"
            />
          </div>
          
          <div className="flex flex-col lg:flex-row items-start lg:items-center gap-8 lg:gap-12">
            <div className="lg:w-2/3">
              <h2 className="font-['Instrument_Serif',serif] text-4xl text-black dark:text-white mb-6">
                About Cherry
              </h2>
              <div className="space-y-4 text-gray-700 dark:text-gray-300 font-['Nunito',sans-serif] leading-relaxed">
                <p>
                  I'm Cherry, a celebrant all about creative, unique and personal services that break the rules but come from the heart.
                </p>
                <p>
                  Let's celebrate love, loss and new lives with passion & personalisation, and a few tears of laughter or love along the way.
                </p>
              </div>
              <Button 
                size="lg"
                className="mt-8 bg-white text-[#e23b4d] border border-[#e23b4d] rounded-full" 
                asChild 
                data-testid="button-about"
              >
                <a href="/about">Learn More About My Approach</a>
              </Button>
            </div>
            {/* Desktop Image */}
            <div className="hidden lg:block lg:w-1/3">
              <img 
                src={cherryHeroImage} 
                alt="Cherry, an independent celebrant based in Birmingham"
                className="w-full h-auto rounded-md"
                loading="lazy"
                decoding="async"
                data-testid="img-about-cherry"
              />
            </div>
          </div>
        </div>
      </section>
      {/* Call to Action */}
      <section className="py-16 bg-black text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <img src={dividerDarkImage} alt="" className="w-full max-w-2xl mx-auto my-10" loading="lazy" decoding="async" />
          <div className="py-12">
            <h2 className="font-['Instrument_Serif',serif] text-4xl mb-6">
              Ready to Create Your Ceremony?
            </h2>
            <p className="text-lg mb-8 font-['Nunito',sans-serif]">
              Let's start a conversation about your vision. I'd love to hear your story.
            </p>
            <Button
              size="lg"
              className="bg-[#AB0F25] hover:bg-[#8B0C1E] text-white border-0 rounded-full"
              asChild
              data-testid="button-contact"
            >
              <a href="/contact">Book Your Free Consultation</a>
            </Button>
          </div>
          <img src={dividerDarkImage} alt="" className="w-full max-w-2xl mx-auto my-10" loading="lazy" decoding="async" />
        </div>
      </section>
    </div>
  );
}
