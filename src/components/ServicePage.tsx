import { Button } from "@/components/ui/button";
import { TornPaper } from "@/components/TornPaper";
import { ReactNode } from "react";
import { Lightbulb } from "lucide-react";
import celebrantImage from "@/assets/cherry-portrait.webp";
import dividerImage from "@/assets/divider-light.webp";
import dividerDarkImage from "@/assets/divider-dark.webp";

interface PricingInfo {
  title: string;
  price: string;
  description?: string;
  includes?: string[];
  note?: string;
}

interface ServicePageProps {
  eventType: "wedding" | "funeral" | "naming" | "mc";
  title: string;
  subtitle: string;
  description: ReactNode;
  quote?: ReactNode;
  process: string[];
  processNote?: string;
  whyChoose?: ReactNode;
  testimonials: Array<{
    quote: string;
    author: string;
    image?: string;
  }>;
  heroImage?: string;
  pricing?: PricingInfo[];
  gallery?: string[];
}

export default function ServicePage({
  eventType,
  title,
  subtitle,
  description,
  quote,
  process,
  processNote,
  whyChoose,
  testimonials,
  heroImage,
  pricing,
  gallery
}: ServicePageProps) {
  const toneColors = {
    wedding: {
      bg: "bg-white dark:bg-gray-900",
      text: "text-black dark:text-white",
      accent: "text-[#e23b4d]",
      border: "border-[#e23b4d]"
    },
    funeral: {
      bg: "bg-gray-50 dark:bg-gray-900",
      text: "text-gray-900 dark:text-gray-100",
      accent: "text-[#e23b4d]",
      border: "border-[#e23b4d]"
    },
    naming: {
      bg: "bg-[#fffbf5] dark:bg-gray-900",
      text: "text-black dark:text-white",
      accent: "text-[#e23b4d]",
      border: "border-[#e23b4d]"
    },
    mc: {
      bg: "bg-white dark:bg-gray-900",
      text: "text-black dark:text-white",
      accent: "text-[#e23b4d]",
      border: "border-[#e23b4d]"
    }
  };

  const colors = toneColors[eventType];

  return (
    <div className={`min-h-screen ${colors.bg} ${colors.text}`}>
      {/* Hero Section */}
      <section className="bg-[#f5f1e8] py-16">
        <div className="max-w-6xl mx-auto px-6 sm:px-8">
          <div className="lg:flex lg:flex-row lg:gap-12 lg:items-center">
            <div className="flex-1 lg:order-1">
              {/* Mobile: image first */}
              {heroImage && (
                <div className="mb-6 lg:hidden">
                  <img 
                    src={heroImage} 
                    alt={title}
                    className="w-auto h-32 object-contain"
                    data-testid="img-hero"
                  />
                </div>
              )}
              
              {/* Mobile: tagline second */}
              <p className={`lg:hidden text-2xl ${colors.accent} italic font-['Nunito',sans-serif] mb-4 leading-relaxed`}>
                {subtitle}
              </p>
              
              {/* Heading third on mobile, first on desktop */}
              <h1 className="font-['MonteCarlo',cursive] text-5xl sm:text-6xl text-black mb-4 leading-tight">
                {title}
              </h1>
              
              {/* Desktop: tagline after heading */}
              <p className={`hidden lg:block text-2xl ${colors.accent} italic font-['Nunito',sans-serif] mb-8 leading-relaxed`}>
                {subtitle}
              </p>
              
              <p className="text-base font-['Nunito',sans-serif] text-gray-700 mb-8 leading-relaxed">
                {description}
              </p>
              
              {quote && (
                <p className="text-base font-['Nunito',sans-serif] italic text-gray-600 mb-8 leading-relaxed">
                  {quote}
                </p>
              )}
              
              <Button
                size="lg"
                className="bg-[#AB0F25] hover:bg-[#8B0C1E] text-white border-0 rounded-full px-8"
                asChild
                data-testid="button-hero-consultation"
              >
                <a href="/contact">Book a Consultation</a>
              </Button>
            </div>
            
            {heroImage && (
              <div className="hidden lg:block lg:order-2 lg:flex-1 lg:max-w-md">
                <img 
                  src={heroImage} 
                  alt={title}
                  className="w-full h-auto object-contain"
                  loading="eager"
                  decoding="async"
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Testimonials Section - Hidden for naming ceremonies */}
      {eventType !== "naming" && (
        <section className={`py-16 ${testimonials.length > 2 ? "bg-[#AB0F25] text-white" : "bg-white text-black"}`}>
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-['Instrument_Serif',serif] text-4xl text-center mb-12">
              What People Say
            </h2>
            
            {testimonials.length <= 2 ? (
              // 1-2 testimonials: full-width layout with image on left, text on right
              <div className="space-y-16">
                {testimonials.map((testimonial, index) => (
                  <div key={index} className={`flex flex-col lg:flex-row gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                    {testimonial.image && (
                      <div className="w-full max-w-md lg:w-2/5">
                        <img 
                          src={testimonial.image} 
                          alt={testimonial.author}
                          className="w-full h-auto object-cover rounded-md"
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                    )}
                    <div className="lg:w-3/5">
                      <p className="font-['Nunito',sans-serif] text-base italic mb-6 text-gray-700 dark:text-gray-300 leading-relaxed">
                        "{testimonial.quote}"
                      </p>
                      <p className={`font-['Nunito',sans-serif] font-bold text-base ${colors.accent}`}>
                        — {testimonial.author}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              // 3+ testimonials: one torn note per row, with the picture on alternate sides
              <div className="torn-tilt space-y-8">
                {testimonials.map((testimonial, index) => (
                  <TornPaper key={index} className="p-6 md:p-8 [--paper:#f5f1e8]">
                    <div className={`flex flex-col gap-6 md:gap-10 md:items-center ${index % 2 === 1 ? "md:flex-row-reverse" : "md:flex-row"}`}>
                      {testimonial.image && (
                        <img
                          src={testimonial.image}
                          alt={testimonial.author}
                          className="w-full md:w-1/2 aspect-[3/2] object-cover rounded-md"
                          loading="lazy"
                          decoding="async"
                        />
                      )}
                      <div className="md:flex-1">
                        <p className="font-['Nunito',sans-serif] italic mb-4 text-gray-700 leading-relaxed">
                          "{testimonial.quote}"
                        </p>
                        <p className="font-['Nunito',sans-serif] font-bold text-[#AB0F25]">
                          — {testimonial.author}
                        </p>
                      </div>
                    </div>
                  </TornPaper>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Gallery Section */}
      {gallery && gallery.length > 0 && (
        <section className="py-16 bg-[#f5f1e8] dark:bg-gray-900">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-['Instrument_Serif',serif] text-4xl text-center mb-12 text-black dark:text-white">
              Real Weddings
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {gallery.map((img, index) => (
                <div key={index} className="overflow-hidden rounded-md aspect-[3/4]">
                  <img
                    src={img}
                    alt={`Wedding photo ${index + 1}`}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    loading="lazy"
                    decoding="async"
                    data-testid={`img-gallery-${index}`}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Process Section */}
      <section className="py-16 bg-[#f5f1e8] dark:bg-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-['Instrument_Serif',serif] text-5xl text-center mb-16 text-black dark:text-white">
            How We'll Work Together
          </h2>
          <div className="space-y-12">
            {process.map((step, index) => (
              <div key={index}>
                <div className="flex items-start gap-3">
                  <span className="font-['Instrument_Serif',serif] text-4xl text-black dark:text-white leading-none">
                    {index + 1}.
                  </span>
                  <p className="font-['Nunito',sans-serif] text-base text-gray-800 leading-relaxed pt-2">
                    {step}
                  </p>
                </div>
                {index < process.length - 1 && (
                  <img src={dividerImage} alt="" className="w-full max-w-md mx-auto my-8 opacity-60" loading="lazy" decoding="async" />
                )}
              </div>
            ))}
            
            {processNote && (
              <div>
                <img src={dividerImage} alt="" className="w-full max-w-md mx-auto my-8 opacity-60" loading="lazy" decoding="async" />
                <div className="flex items-start gap-3">
                  <Lightbulb className="h-8 w-8 text-black dark:text-white flex-shrink-0 mt-1" strokeWidth={1.5} />
                  <p className="font-['Nunito',sans-serif] text-base text-gray-800 leading-relaxed pt-2">
                    {processNote}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Why Choose a Celebrant Section - For all event types */}
      {(eventType === "wedding" || eventType === "funeral" || eventType === "naming" || eventType === "mc") && (
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-['Instrument_Serif',serif] text-4xl text-center mb-12">
              {eventType === "wedding" ? "Why Choose a Celebrant?" : 
               eventType === "funeral" ? "Why Choose a Celebrant for a Funeral?" :
               eventType === "naming" ? "Why Choose a Celebrant for a Naming Ceremony?" :
               "Why Choose a Professional MC?"}
            </h2>
            <div className="flex flex-col lg:flex-row gap-12 items-center">
              <div className="flex-1 space-y-6 font-['Nunito',sans-serif] text-base leading-relaxed">
                {whyChoose ? whyChoose : eventType === "wedding" ? (
                  <>
                    <p>
                      A celebrant can get you married outside of a religious building or a registry office. Meaning you can hold your ceremony literally anywhere you like! Beaches, pubs, the place you had your first kiss, your back garden, a football ground, an infinity pool, the world is your oyster! Whatever suits you best.
                    </p>
                    <p>
                      You can have whichever elements you like in your service, with whoever you want to deliver them. Maybe you have a family member who is desperate to read a poem or maybe you want your dog to walk down the aisle – this is all possible at a Celebrant-led service.
                    </p>
                    <p>
                      And to top it off, you set the tone too. Maybe some stand-up comedy at the beginning or your favourite artists as a background score, breaking down the aisle to a metal track or walking in to soft classical, heavy on the love story or making everyone do shots halfway through. Whatever suits you best (notice the common theme?!)
                    </p>
                    <p>
                      There are no limits to what we can do, except your imagination... and possibly the law (no commitments past the grave allowed, apologies).
                    </p>
                  </>
                ) : eventType === "funeral" ? (
                  <>
                    <p>
                      A celebrant can offer you a service that is personalised to your loved one, with no limit to what can be said or played. From crematoriums to church halls and everything in between, I'll work with the venue to ensure the service honours your person.
                    </p>
                    <p>
                      Whether that's celebrating a life of success, telling the story of how they lived or making everyone in the room laugh with shared memories, your service will be unique to them, their values and the legacy they are leaving behind.
                    </p>
                    <p>
                      If you'd like to share stories, poems or music there'll be a chance, and if you feel unable, know that I'll carry your words for you. Some people want you to feel and some people want you to smile - all are okay.
                    </p>
                    <p>
                      I'll work with you to make sure we're honouring your person in a way that feels right for you, plus I can liaise with the funeral directors to ensure you aren't repeating yourself at a difficult time.
                    </p>
                  </>
                ) : eventType === "naming" ? (
                  <>
                    <p>
                      A celebrant can help you celebrate the arrival or announcement of a new name in a fully personalised way, with no limits to what can be included. Whether you're welcoming a baby, celebrating a name change, or marking a significant life transition, the ceremony will be uniquely yours.
                    </p>
                    <p>
                      From choosing godparents (or guideparents, or fairy godpeople, whatever works for you!) to incorporating meaningful rituals, music, and readings, we'll create a ceremony that reflects your values and your story.
                    </p>
                    <p>
                      Some families want a joyful, lighthearted celebration with plenty of laughter. Others prefer something quieter and more reflective. Both are perfect, and both honour the significance of the occasion.
                    </p>
                    <p>
                      I'll work with you to create a ceremony that feels right for you and your loved ones, celebrating this important milestone in exactly the way you envision it.
                    </p>
                  </>
                ) : (
                  <>
                    <p>
                      A professional MC brings energy, structure, and confidence to your event.
                      Instead of worrying about timing, transitions, and keeping things flowing, you can relax and enjoy the celebration while I guide your guests through the experience.
                    </p>
                    <p>
                      Every event is different, and I adapt my approach to suit your style.
                      Whether you want high-energy entertainment, polished professionalism, or warm and personable hosting, I'll match the tone that feels right for your occasion.
                    </p>
                    <p>
                      Some events need someone to hype up the crowd and keep the excitement going.
                      Others need a calm, steady presence who keeps things moving smoothly without taking center stage.
                      Both approaches create memorable experiences.
                    </p>
                    <p>
                      A great MC takes the pressure off you and your team, handles unexpected moments with grace, and ensures your event runs seamlessly.
                      You focus on your guests, I'll take care of the rest.
                    </p>
                  </>
                )}
              </div>
              <div className="w-full max-w-md lg:flex-1 lg:self-stretch lg:relative lg:min-h-[26rem]">
                <img 
                  src={celebrantImage} 
                  alt="Celebrant ceremony"
                  className="w-full h-auto object-cover rounded-md lg:absolute lg:inset-0 lg:h-full"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Pricing Section */}
      {pricing && pricing.length > 0 && (
        <section className="py-16 bg-[#AB0F25]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-['Instrument_Serif',serif] text-4xl text-center mb-12 text-white">
              Pricing
            </h2>
            
            {eventType === "wedding" && (
              <TornPaper className="mb-6 p-6 [--paper:#f5f1e8]">
                <h4 className="font-['Instrument_Serif',serif] text-xl mb-4 text-black dark:text-white">Every wedding package includes:</h4>
                <ul className="space-y-2 font-['Nunito',sans-serif] text-gray-700 dark:text-gray-300">
                  <li>Initial chat to get to know you</li>
                  <li>Your ceremony script emailed for checks</li>
                  <li>Unlimited WhatsApps</li>
                  <li>Ceremony delivered on the day</li>
                  <li>Travel within X miles (package dependent)</li>
                </ul>
              </TornPaper>
            )}
            
            <div className="space-y-6">
              {pricing.map((tier, index) => (
                <TornPaper key={index} className="p-6 [--paper:#f5f1e8]" data-testid={`card-service-price-${index}`}>
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-4">
                    <h3 className="font-['Instrument_Serif',serif] text-2xl text-black dark:text-white">{tier.title}</h3>
                    <span className="font-['Nunito',sans-serif] text-2xl font-bold text-[#AB0F25]" data-testid={`text-service-price-${index}`}>{tier.price}</span>
                  </div>
                  {tier.description && (
                    <p className="font-['Nunito',sans-serif] italic text-gray-600 dark:text-gray-400 mb-4">{tier.description}</p>
                  )}
                  {tier.includes && tier.includes.length > 0 && (
                    <ul className="space-y-2 font-['Nunito',sans-serif] text-gray-700 dark:text-gray-300">
                      {tier.includes.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  )}
                  {tier.note && (
                    <p className="font-['Nunito',sans-serif] text-base text-gray-500 dark:text-gray-400 mt-4 italic">{tier.note}</p>
                  )}
                </TornPaper>
              ))}
            </div>
            <div className="text-center mt-8">
              <a href="/prices" className="font-['Nunito',sans-serif] text-white underline underline-offset-4 hover:no-underline" data-testid="link-view-all-prices">
                View full pricing details
              </a>
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-16 bg-black text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <img src={dividerDarkImage} alt="" className="w-full max-w-2xl mx-auto my-10" loading="lazy" decoding="async" />
          <div className="py-12">
            <h2 className="font-['Instrument_Serif',serif] text-4xl mb-6">
              Ready to Start Planning?
            </h2>
            <p className="text-base mb-8 font-['Nunito',sans-serif]">
              Let's create a ceremony that captures your unique story.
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
