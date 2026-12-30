import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Heart, Sparkles, Flame, Mic2 } from "lucide-react";
import cherrySoloImage from "@/assets/cherry-solo-black-dress.webp";
import dividerDarkImage from "@/assets/divider-dark.webp";

export default function AboutPage() {

  return (
    <div className="bg-[#f5f1e8] dark:bg-gray-900 text-black dark:text-white">
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-['MonteCarlo',cursive] text-5xl lg:text-6xl mb-12 text-center">
            About Cherry the Celebrant
          </h1>
          
          {/* Mobile/Tablet Images */}
          <div className="lg:hidden mb-8">
            <img 
              src={cherrySoloImage}
              alt="Cherry, an independent celebrant based in Birmingham"
              className="w-full object-cover rounded-md"
              loading="eager"
              decoding="async"
              data-testid="img-cherry-solo-mobile"
            />
          </div>
          
          <div className="flex flex-col lg:flex-row gap-12 items-start lg:items-center mb-8">
            <div className="lg:w-2/3 space-y-6 lg:order-1">
              <p className="text-lg leading-relaxed font-['Nunito',sans-serif]">
                I'm Cherry, a celebrant who believes in crafting ceremonies that capture real emotion: the love, the tears, the spark of connection that makes your story unique.
              </p>
              <p className="text-lg leading-relaxed font-['Nunito',sans-serif]">
                I've trained with the Academy of Modern Celebrancy and taken inspiration from the many great stories I've been surrounded by.
              </p>
              <p className="text-lg leading-relaxed font-['Nunito',sans-serif]">
                In quite a short space of time, I had three big family losses and one wonderful wedding. After the unexpected death of my mother, I was determined to honour her unique style and add touches of humour and personalisation to the tribute I read out at her funeral.
              </p>
              <p className="text-lg leading-relaxed font-['Nunito',sans-serif]">
                Wearing a bright pink cardigan she'd knitted, I told stories that brought laughter, tears and plenty of smiles, and from then on I knew this was the job for me, and Mom would love it!
              </p>
              <p className="text-lg leading-relaxed font-['Nunito',sans-serif]">
                And when two close friends asked me to write the ceremony and then dress up for their "Sister Act" themed wedding, it was a privilege to be part of the madness!
              </p>
            </div>
            
            {/* Desktop Image */}
            <div className="hidden lg:block lg:w-1/3 lg:order-2 self-stretch">
              <img 
                src={cherrySoloImage}
                alt="Cherry, an independent celebrant based in Birmingham"
                className="w-full h-full object-cover rounded-md"
                loading="eager"
                decoding="async"
                data-testid="img-cherry-solo"
              />
            </div>
          </div>
          
          <div className="max-w-full space-y-6">
            <p className="text-lg leading-relaxed font-['Nunito',sans-serif]">
              Let me incorporate all the things you love into your or your loved ones' service, favourite band lyrics, crazy traditions, colours, music, laughter or reflection.
            </p>
            <p className="text-lg leading-relaxed font-['Nunito',sans-serif]">
              No copy & paste, no one-size-fits-all. Moments are to be celebrated in their own unique way, for sorrow, for joy, for a girl, for a boy, and all that's in between.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white dark:bg-gray-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-['Instrument_Serif',serif] text-4xl text-center mb-12 text-black dark:text-white">
            How I Work
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="p-6 text-center bg-[#f5f1e8] dark:bg-gray-700 border-2 border-black dark:border-white">
              <div className="flex justify-center mb-4">
                <div className="w-20 h-20 rounded-full bg-[#f5f0e6] border-2 border-gray-600 flex items-center justify-center">
                  <Heart className="h-10 w-10 text-[#AB0F25] fill-[#AB0F25] stroke-black" strokeWidth={1} />
                </div>
              </div>
              <h3 className="font-['Instrument_Serif',serif] text-xl mb-3 text-black dark:text-white">
                Personal
              </h3>
              <p className="font-['Nunito',sans-serif] text-gray-700 dark:text-gray-300">
                No templates here. Every ceremony is crafted specifically for you.
              </p>
            </Card>

            <Card className="p-6 text-center bg-[#f5f1e8] dark:bg-gray-700 border-2 border-black dark:border-white">
              <div className="flex justify-center mb-4">
                <div className="w-20 h-20 rounded-full bg-[#f5f0e6] border-2 border-gray-600 flex items-center justify-center">
                  <Sparkles className="h-10 w-10 text-[#AB0F25] fill-[#AB0F25] stroke-black" strokeWidth={1} />
                </div>
              </div>
              <h3 className="font-['Instrument_Serif',serif] text-xl mb-3 text-black dark:text-white">
                Honest
              </h3>
              <p className="font-['Nunito',sans-serif] text-gray-700 dark:text-gray-300">
                I'll tell you what works and what doesn't. Real talk, no fluff.
              </p>
            </Card>

            <Card className="p-6 text-center bg-[#f5f1e8] dark:bg-gray-700 border-2 border-black dark:border-white">
              <div className="flex justify-center mb-4">
                <div className="w-20 h-20 rounded-full bg-[#f5f0e6] border-2 border-gray-600 flex items-center justify-center">
                  <Flame className="h-10 w-10 text-[#AB0F25] fill-[#AB0F25] stroke-black" strokeWidth={1} />
                </div>
              </div>
              <h3 className="font-['Instrument_Serif',serif] text-xl mb-3 text-black dark:text-white">
                Warm
              </h3>
              <p className="font-['Nunito',sans-serif] text-gray-700 dark:text-gray-300">
                Ceremonies should feel human, not robotic. I bring heart to every word.
              </p>
            </Card>

            <Card className="p-6 text-center bg-[#f5f1e8] dark:bg-gray-700 border-2 border-black dark:border-white">
              <div className="flex justify-center mb-4">
                <div className="w-20 h-20 rounded-full bg-[#f5f0e6] border-2 border-gray-600 flex items-center justify-center">
                  <Mic2 className="h-10 w-10 text-[#AB0F25] fill-[#AB0F25] stroke-black" strokeWidth={1} />
                </div>
              </div>
              <h3 className="font-['Instrument_Serif',serif] text-xl mb-3 text-black dark:text-white">
                Professional
              </h3>
              <p className="font-['Nunito',sans-serif] text-gray-700 dark:text-gray-300">
                Relaxed doesn't mean unprepared. Every detail handled with care.
              </p>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-['Instrument_Serif',serif] text-4xl text-center mb-12">
            The Basics
          </h2>
          <div className="space-y-6">
            <Card className="p-8 bg-white dark:bg-gray-800 border-2 border-black dark:border-white">
              <h3 className="font-['Instrument_Serif',serif] text-2xl mb-4 text-black dark:text-white">
                What I Do
              </h3>
              <ul className="space-y-3 font-['Nunito',sans-serif] text-gray-700 dark:text-gray-300">
                <li>• Wedding ceremonies (traditional, modern, quirky, you name it)</li>
                <li>• Funeral and memorial services</li>
                <li>• Naming ceremonies and baby welcomes</li>
                <li>• MC services for events and celebrations</li>
              </ul>
            </Card>

            <Card className="p-8 bg-white dark:bg-gray-800 border-2 border-black dark:border-white">
              <h3 className="font-['Instrument_Serif',serif] text-2xl mb-4 text-black dark:text-white">
                Where I Work
              </h3>
              <p className="font-['Nunito',sans-serif] text-gray-700 dark:text-gray-300">
                Based in the West Midlands, serving couples and families throughout the region, but "have car, will travel" so please don't let geography be an issue!
              </p>
              <p className="font-['Nunito',sans-serif] text-gray-700 dark:text-gray-300 mt-3">
                Zoom/Teams/phone consultations available for planning, no matter where you are.
              </p>
            </Card>

            <Card className="p-8 bg-white dark:bg-gray-800 border-2 border-black dark:border-white">
              <h3 className="font-['Instrument_Serif',serif] text-2xl mb-4 text-black dark:text-white">
                My Promise
              </h3>
              <p className="font-['Nunito',sans-serif] text-gray-700 dark:text-gray-300">
                I'll listen to your story, craft your ceremony with care, and deliver it with heart. No scripts recycled from last week's ceremony. This is yours.
              </p>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 bg-black text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <img src={dividerDarkImage} alt="" className="w-full max-w-2xl mx-auto my-10" loading="lazy" decoding="async" />
          <div className="py-12">
            <h2 className="font-['Instrument_Serif',serif] text-4xl mb-6">
              Let's Talk
            </h2>
            <p className="text-lg mb-8 font-['Nunito',sans-serif]">
              Tell me what you're planning. I'll help you make it unforgettable.
            </p>
            <Button
              size="lg"
              className="bg-[#AB0F25] hover:bg-[#8B0C1E] text-white border-0 rounded-full"
              asChild
              data-testid="button-about-contact"
            >
              <Link href="/contact">Get in Touch</Link>
            </Button>
          </div>
          <img src={dividerDarkImage} alt="" className="w-full max-w-2xl mx-auto my-10" loading="lazy" decoding="async" />
        </div>
      </section>
    </div>
  );
}
