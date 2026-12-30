import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import dividerImage from "@/assets/divider-light.webp";
import dividerDarkImage from "@/assets/divider-dark.webp";

export default function PricesPage() {
  return (
    <div className="bg-[#f5f1e8] dark:bg-gray-900 text-black dark:text-white">
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-['MonteCarlo',cursive] text-5xl lg:text-6xl mb-8 text-center">
            Prices
          </h1>
          
          <p className="text-lg leading-relaxed font-['Nunito',sans-serif] text-center mb-8">
            Hopefully, you'll agree that my prices are fair and transparent and in keeping things open, here's the price list.
          </p>
          
          <div className="my-12">
            <img src={dividerImage} alt="" className="w-full max-w-xs mx-auto mb-6 opacity-60" />
            <p className="text-xl leading-relaxed font-['Nunito',sans-serif] text-center italic">
              Not seeing what you're looking for?<br />
              I'm open to ideas, collaborations, and curveballs - let's talk.
            </p>
            <img src={dividerImage} alt="" className="w-full max-w-xs mx-auto mt-6 opacity-60" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            <a href="#weddings">
              <Card className="hover-elevate p-6 bg-white dark:bg-gray-800 border-2 border-black dark:border-white hover:border-[#AB0F25] cursor-pointer text-center h-full transition-colors" data-testid="link-price-weddings">
                <h3 className="font-['Instrument_Serif',serif] text-2xl text-[#AB0F25] mb-2">Weddings</h3>
                <p className="font-['Nunito',sans-serif] text-xl font-bold">from £495</p>
              </Card>
            </a>
            <a href="#funerals">
              <Card className="hover-elevate p-6 bg-white dark:bg-gray-800 border-2 border-black dark:border-white hover:border-[#AB0F25] cursor-pointer text-center h-full transition-colors" data-testid="link-price-funerals">
                <h3 className="font-['Instrument_Serif',serif] text-2xl text-[#AB0F25] mb-2">Funerals / Celebrations of Life</h3>
                <p className="font-['Nunito',sans-serif] text-xl font-bold">£230</p>
              </Card>
            </a>
            <a href="#naming">
              <Card className="hover-elevate p-6 bg-white dark:bg-gray-800 border-2 border-black dark:border-white hover:border-[#AB0F25] cursor-pointer text-center h-full transition-colors" data-testid="link-price-naming">
                <h3 className="font-['Instrument_Serif',serif] text-2xl text-[#AB0F25] mb-2">Naming Ceremonies</h3>
                <p className="font-['Nunito',sans-serif] text-xl font-bold">£200</p>
              </Card>
            </a>
            <a href="#mc">
              <Card className="hover-elevate p-6 bg-white dark:bg-gray-800 border-2 border-black dark:border-white hover:border-[#AB0F25] cursor-pointer text-center h-full transition-colors" data-testid="link-price-mc">
                <h3 className="font-['Instrument_Serif',serif] text-2xl text-[#AB0F25] mb-2">MC Services</h3>
                <p className="font-['Nunito',sans-serif] text-xl font-bold">priced per event</p>
                <p className="font-['Nunito',sans-serif] text-sm text-gray-600 dark:text-gray-400">or £50/hr if added to another event</p>
              </Card>
            </a>
          </div>

          <img src={dividerImage} alt="" className="w-full max-w-md mx-auto my-12 opacity-60" />

          <h2 className="font-['Instrument_Serif',serif] text-4xl text-center mb-12">
            Let's Break It Down...
          </h2>

          <div id="weddings" className="mb-16" data-testid="section-price-weddings">
            <Link href="/services/weddings" data-testid="link-section-weddings">
              <h3 className="font-['Instrument_Serif',serif] text-3xl text-[#AB0F25] mb-6 hover:underline cursor-pointer">
                Weddings
              </h3>
            </Link>
            <p className="font-['Nunito',sans-serif] text-lg mb-8 leading-relaxed">
              To make it easy (I hope), I've created 3 packages to choose from, with personalisation and rock 'n' roll added to all of them!
            </p>
            
            <div className="mb-8 p-6 bg-[#faf8f3] dark:bg-gray-800/50 border-l-4 border-[#AB0F25]">
              <h4 className="font-['Instrument_Serif',serif] text-xl mb-4">Every wedding package includes:</h4>
              <ul className="space-y-2 font-['Nunito',sans-serif] text-gray-700 dark:text-gray-300">
                <li>Initial chat to get to know you</li>
                <li>Your ceremony script emailed for checks</li>
                <li>Unlimited WhatsApps</li>
                <li>Ceremony delivered on the day</li>
                <li>Travel within X miles (package dependent)</li>
              </ul>
            </div>
            
            <div className="space-y-6">
              <Card className="p-6 bg-white dark:bg-gray-800 border-2 border-black dark:border-white" data-testid="card-price-set-list">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-4">
                  <h4 className="font-['Instrument_Serif',serif] text-2xl">The Set List</h4>
                  <span className="font-['Nunito',sans-serif] text-2xl font-bold text-[#AB0F25]" data-testid="text-price-set-list">£495</span>
                </div>
                <p className="font-['Nunito',sans-serif] italic text-gray-600 dark:text-gray-400 mb-4">A unique script, written just for you</p>
                <ul className="space-y-2 font-['Nunito',sans-serif] text-gray-700 dark:text-gray-300">
                  <li>One planning meeting (in person or online)</li>
                  <li>Guidance on vows, readings, and structure</li>
                  <li>Travel within 20 miles</li>
                </ul>
              </Card>

              <Card className="p-6 bg-white dark:bg-gray-800 border-2 border-black dark:border-white" data-testid="card-price-wild-night">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-4">
                  <h4 className="font-['Instrument_Serif',serif] text-2xl">One Wild Night</h4>
                  <span className="font-['Nunito',sans-serif] text-2xl font-bold text-[#AB0F25]" data-testid="text-price-wild-night">£695</span>
                </div>
                <p className="font-['Nunito',sans-serif] italic text-gray-600 dark:text-gray-400 mb-4">Everything in The Set List, plus:</p>
                <ul className="space-y-2 font-['Nunito',sans-serif] text-gray-700 dark:text-gray-300">
                  <li>Two further planning meetings</li>
                  <li>One rehearsal or one venue visit</li>
                  <li>Keepsake copy of your ceremony script</li>
                  <li>Travel up to 40 miles</li>
                </ul>
              </Card>

              <Card className="p-6 bg-white dark:bg-gray-800 border-2 border-black dark:border-white" data-testid="card-price-stadium-tour">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-4">
                  <h4 className="font-['Instrument_Serif',serif] text-2xl">The Stadium Tour</h4>
                  <span className="font-['Nunito',sans-serif] text-2xl font-bold text-[#AB0F25]" data-testid="text-price-stadium-tour">£795</span>
                </div>
                <p className="font-['Nunito',sans-serif] italic text-gray-600 dark:text-gray-400 mb-4">Everything in One Wild Night, plus:</p>
                <ul className="space-y-2 font-['Nunito',sans-serif] text-gray-700 dark:text-gray-300">
                  <li>Symbolic rituals (handfasting, unity candle, etc.)</li>
                  <li>Travel within 65 miles</li>
                </ul>
              </Card>
            </div>
          </div>

          <img src={dividerImage} alt="" className="w-full max-w-md mx-auto my-12 opacity-60" />

          <div id="funerals" className="mb-16" data-testid="section-price-funerals">
            <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2 mb-4">
              <Link href="/services/funerals" data-testid="link-section-funerals">
                <h3 className="font-['Instrument_Serif',serif] text-3xl text-[#AB0F25] hover:underline cursor-pointer">
                  Funerals / Celebrations of Life
                </h3>
              </Link>
              <span className="font-['Nunito',sans-serif] text-2xl font-bold" data-testid="text-price-funerals">£230</span>
            </div>
            <p className="font-['Nunito',sans-serif] text-xl italic text-gray-700 dark:text-gray-300 mb-6">
              A calm, compassionate ceremony that honours the life lived.
            </p>
            <p className="font-['Nunito',sans-serif] text-gray-600 dark:text-gray-400 italic">
              Includes: Initial chat, in-depth meeting in person or over Zoom, service being emailed back for checks, unlimited WhatsApps, plus the service on the day, 20 miles from Birmingham
            </p>
          </div>

          <img src={dividerImage} alt="" className="w-full max-w-md mx-auto my-12 opacity-60" />

          <div id="naming" className="mb-16" data-testid="section-price-naming">
            <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2 mb-4">
              <Link href="/services/naming-ceremonies/child" data-testid="link-section-naming">
                <h3 className="font-['Instrument_Serif',serif] text-3xl text-[#AB0F25] hover:underline cursor-pointer">
                  Naming Ceremonies
                </h3>
              </Link>
              <span className="font-['Nunito',sans-serif] text-2xl font-bold" data-testid="text-price-naming">£200</span>
            </div>
            <p className="font-['Nunito',sans-serif] text-xl italic text-gray-700 dark:text-gray-300 mb-6">
              A joyful, meaningful way to welcome new life, family, or community.
            </p>
            <p className="font-['Nunito',sans-serif] text-gray-600 dark:text-gray-400 italic">
              Includes: Initial chat, in-depth meeting, service being emailed back for checks, unlimited WhatsApps, plus the service on the day, 20 miles from Birmingham
            </p>
          </div>

          <img src={dividerImage} alt="" className="w-full max-w-md mx-auto my-12 opacity-60" />

          <div id="mc" className="mb-16" data-testid="section-price-mc">
            <Link href="/services/mc" data-testid="link-section-mc">
              <h3 className="font-['Instrument_Serif',serif] text-3xl text-[#AB0F25] mb-6 hover:underline cursor-pointer">
                Master of Ceremonies Services
              </h3>
            </Link>
            <p className="font-['Nunito',sans-serif] text-lg mb-4 leading-relaxed">
              A bespoke quote will be curated based on your needs, but as an example:
            </p>
            <ul className="space-y-3 font-['Nunito',sans-serif] text-lg leading-relaxed">
              <li>An awards night with an introduction written by me, followed by awards and other elements for four hours, would be <strong>£200</strong>, 20 miles from Birmingham.</li>
              <li>If added onto an event I'm already booked for, such as a wedding, I can MC the rest of the event (first dance, speeches, etc) for <strong>£50 per additional hour</strong>.</li>
            </ul>
          </div>

          <img src={dividerImage} alt="" className="w-full max-w-md mx-auto my-12 opacity-60" />

          <div id="boring-bit" className="mb-16" data-testid="section-boring-bit">
            <h3 className="font-['Instrument_Serif',serif] text-2xl text-[#AB0F25] mb-4">
              The boring (but important) bit:
            </h3>
            <ul className="space-y-2 font-['Nunito',sans-serif] text-base text-gray-700 dark:text-gray-300">
              <li><strong>Travel beyond included distance:</strong> 45p per mile (from 20-mile Birmingham radius)</li>
              <li><strong>Booking fee (non-refundable):</strong> £150 to secure your date</li>
              <li><strong>Balance due:</strong> 7 days before the ceremony</li>
            </ul>
          </div>

          </div>
      </section>

      <section className="py-20 bg-black text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <img src={dividerDarkImage} alt="" className="w-full max-w-2xl mx-auto my-10" />
          <div className="py-12">
            <h2 className="font-['Instrument_Serif',serif] text-4xl mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-lg mb-8 font-['Nunito',sans-serif]">
              Let's chat about what you're planning.
            </p>
            <Button
              size="lg"
              className="bg-[#AB0F25] hover:bg-[#8B0C1E] text-white border-0 rounded-full"
              asChild
              data-testid="button-prices-contact"
            >
              <Link href="/contact">Get in Touch</Link>
            </Button>
          </div>
          <img src={dividerDarkImage} alt="" className="w-full max-w-2xl mx-auto my-10" />
        </div>
      </section>
    </div>
  );
}
