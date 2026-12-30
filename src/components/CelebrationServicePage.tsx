import Hero from "@/components/Hero";
import TestimonialCard from "@/components/TestimonialCard";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Link } from "wouter";
import { Check } from "lucide-react";

interface CelebrationServicePageProps {
  title: string;
  subtitle: string;
  heroImage: string;
  description: string;
  whatToExpect: string[];
  included: string[];
  testimonials: Array<{
    quote: string;
    author: string;
    service: string;
    date: string;
  }>;
  faqs: Array<{
    question: string;
    answer: string;
  }>;
}

export default function CelebrationServicePage({
  title,
  subtitle,
  heroImage,
  description,
  whatToExpect,
  included,
  testimonials,
  faqs,
}: CelebrationServicePageProps) {
  return (
    <div>
      <Hero
        image={heroImage}
        title={title}
        subtitle={subtitle}
        showCTA={false}
        height="medium"
      />

      <section className="py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <p className="text-lg text-muted-foreground leading-relaxed">
              {description}
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-card">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="font-serif text-3xl font-light text-foreground mb-8">
                What to Expect
              </h2>
              <div className="space-y-4">
                {whatToExpect.map((item, index) => (
                  <p key={index} className="text-muted-foreground leading-relaxed">
                    {item}
                  </p>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-serif text-3xl font-light text-foreground mb-8">
                What's Included
              </h2>
              <Card className="p-8">
                <ul className="space-y-4">
                  {included.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {testimonials.length > 0 && (
        <section className="py-20 bg-background">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-3xl font-light text-foreground mb-12 text-center">
              Client Experiences
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {testimonials.map((testimonial, index) => (
                <TestimonialCard key={index} {...testimonial} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-20 bg-card">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-light text-foreground mb-12 text-center">
            Frequently Asked Questions
          </h2>
          <Accordion type="single" collapsible>
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl font-light mb-6">
            Let's Discuss Your Ceremony
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Every ceremony is unique. I'd love to hear about your vision and answer any questions you might have.
          </p>
          <Button
            size="lg"
            variant="outline"
            className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
            asChild
            data-testid="button-service-contact"
          >
            <Link href="/contact">Get in Touch</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
