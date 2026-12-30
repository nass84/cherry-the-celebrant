import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ReactNode } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import dividerImage from "@/assets/divider-light.webp";
import dividerDarkImage from "@/assets/divider-dark.webp";

interface FAQ {
  question: string;
  answer: ReactNode;
}

const PricesLink = () => (
  <Link href="/prices" className="text-[#AB0F25] underline hover:text-[#8B0C1E]" data-testid="link-faq-prices">
    Prices page
  </Link>
);

const ContactLink = () => (
  <Link href="/contact" className="text-[#AB0F25] underline hover:text-[#8B0C1E]" data-testid="link-faq-contact">
    get in touch
  </Link>
);

const faqs: FAQ[] = [
  {
    question: "What is the difference between a celebrant and a registrar?",
    answer: "Great question! A registrar is a government official who does the legal bit - signing the paperwork and making it all official. Me? I get to do the fun part! I can create and lead a ceremony anywhere you like, in any style that suits you. The only catch is that in England and Wales, I can't do the legal registration myself. So most of my couples pop to the register office for a quick signing (it takes about 10 minutes, honestly!) and then have their proper celebration with me. Best of both worlds!"
  },
  {
    question: "Are celebrant-led weddings legally binding in the UK?",
    answer: "In England and Wales, my ceremonies aren't the legal bit - but honestly, that's part of the freedom! You'll need a quick visit to your local register office or have a registrar pop in to sign the documents. It's usually super quick and cheap, which means we can focus on creating something truly special without worrying about saying specific legal words. Scotland and Northern Ireland have different rules, but for my patch, the separate legal step is the way it works."
  },
  {
    question: "How far in advance should we book?",
    answer: "The popular weekends and bank holidays? They go fast - sometimes 12-18 months ahead! My advice? As soon as you've got your venue sorted, drop me a message. That said, I've done last-minute ceremonies too, so if your date is flexible, it's always worth asking. The worst I can say is I'm already booked!"
  },
  {
    question: "Do you only work in the West Midlands?",
    answer: <>I'm based in Birmingham and my packages include travel within a certain mileage (check the <PricesLink /> for details). But I absolutely love a road trip! I can travel further for an additional mileage fee, and I often do planning chats over Zoom with couples who live a bit further away. If you're dreaming of something abroad or way outside my usual patch, just get in touch and we'll work something out.</>
  },
  {
    question: "What do you charge?",
    answer: <>My wedding packages start at £495 for "The Set List" - that gets you one planning meeting, a unique script written just for you, and travel within 20 miles. "One Wild Night" at £695 adds extra meetings and a rehearsal or venue visit. And "The Stadium Tour" at £795 includes everything plus symbolic rituals and longer travel. Head to my <PricesLink /> for all the details, and remember - every ceremony is different, so if you need something custom, just ask!</>
  },
  {
    question: "How many meetings will we have?",
    answer: "It depends on the package you choose and what feels right for you! We'll always start with an initial chat to get to know each other - think of it like a first date, but less awkward! Then we'll have planning meetings to gather all your stories and craft your script. My bigger packages include more sessions and venue visits. Plus, you'll have unlimited WhatsApps - so when you remember Auntie Ethel needs a mention at 4am, just ping me!"
  },
  {
    question: "Can we include personal rituals or religious elements?",
    answer: "Absolutely, yes, 100%! This is where it gets really fun. Want to include handfasting? Lighting a unity candle? Jumping the broomstick? Readings in Elvish? Lyrics from your favourite band? Go for it! If faith is important to you, we can weave in elements from any religion or mix of faiths. And if you want to create something completely new that's meaningful just to you? Even better. Playing by the rules was never much fun anyway, right?"
  },
  {
    question: "Do you do vow renewals and same-sex weddings?",
    answer: "Yes, yes, and absolutely yes! I'm here for couples of all genders, all orientations, and all love stories in between. Vow renewals, commitment ceremonies, same-sex marriages - they all follow a similar planning process, and they're all about celebrating YOUR love story in whatever way feels right for you. Love is love, and I'm honoured to be part of it."
  },
  {
    question: "Will I get a copy of our ceremony?",
    answer: "My \"One Wild Night\" and \"Stadium Tour\" packages include a keepsake copy of your ceremony script - something to treasure and maybe read on anniversaries when you need a good cry! If you're on the \"Set List\" package and want a copy, just let me know and we can sort something out."
  },
  {
    question: "How do I book you?",
    answer: <>Easy! First, <ContactLink /> and we'll have a chat to make sure we're a good fit. Then you'll pay a booking deposit (£150, non-refundable) to secure your date - because I only take one booking per day. The balance is due 7 days before your ceremony. After that, we'll schedule our planning meetings and start creating something amazing together. Simple as that!</>
  }
];

export default function FAQPage() {
  return (
    <div className="bg-[#f5f1e8] dark:bg-gray-900 text-black dark:text-white">
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-['MonteCarlo',cursive] text-5xl lg:text-6xl mb-6 text-center">
            Frequently Asked Questions
          </h1>
          <p className="text-center font-['Nunito',sans-serif] text-lg text-gray-700 dark:text-gray-300 mb-12">
            Everything you need to know about working with a celebrant
          </p>
          
          <img src={dividerImage} alt="" className="w-full max-w-md mx-auto mb-12 opacity-60" />
          
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="bg-white dark:bg-gray-800 border-2 border-black dark:border-white px-6 rounded-md"
                data-testid={`accordion-faq-${index}`}
              >
                <AccordionTrigger className="font-['Instrument_Serif',serif] text-lg text-left py-4 hover:no-underline" data-testid={`button-faq-${index}`}>
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="font-['Nunito',sans-serif] text-gray-700 dark:text-gray-300 pb-4 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          
          <img src={dividerImage} alt="" className="w-full max-w-md mx-auto mt-12 mb-8 opacity-60" />
          
          <div className="text-center">
            <p className="font-['Nunito',sans-serif] text-lg text-gray-700 dark:text-gray-300 mb-6">
              Still have questions? I'd love to hear from you.
            </p>
            <Button
              size="lg"
              className="bg-[#AB0F25] hover:bg-[#8B0C1E] text-white border-0 rounded-full"
              asChild
              data-testid="button-faq-contact"
            >
              <Link href="/contact">Get in Touch</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16 bg-black text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <img src={dividerDarkImage} alt="" className="w-full max-w-2xl mx-auto my-10" />
          <div className="py-12">
            <h2 className="font-['Instrument_Serif',serif] text-4xl mb-6">
              Ready to Start Planning?
            </h2>
            <p className="text-lg mb-8 font-['Nunito',sans-serif]">
              Let's create a ceremony that's uniquely yours.
            </p>
            <Button
              size="lg"
              className="bg-[#AB0F25] hover:bg-[#8B0C1E] text-white border-0 rounded-full"
              asChild
              data-testid="button-faq-consultation"
            >
              <Link href="/contact">Book Your Free Consultation</Link>
            </Button>
          </div>
          <img src={dividerDarkImage} alt="" className="w-full max-w-2xl mx-auto my-10" />
        </div>
      </section>
    </div>
  );
}
