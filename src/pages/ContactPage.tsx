import dividerImage from "@/assets/divider-light.webp";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { sendEnquiry, type Enquiry } from "@/lib/contact";

export default function ContactPage() {
  const { toast } = useToast();
  const [sending, setSending] = useState(false);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const enquiry = Object.fromEntries(new FormData(form)) as unknown as Enquiry;

    setSending(true);
    try {
      const sent = await sendEnquiry(enquiry);
      // Without a form service the visitor still has to press send in their own
      // email app, so keep what they typed and don't claim it has been sent.
      if (sent) {
        toast({
          title: "Message sent!",
          description: "I'll get back to you within 24 hours."
        });
        form.reset();
      }
    } catch {
      toast({
        title: "Something went wrong",
        description: "Please try again or email me directly.",
        variant: "destructive"
      });
    } finally {
      setSending(false);
    }
  };

  const headline = "I'm Here to Help";

  return (
    <div className="min-h-screen bg-[#f5f1e8] dark:bg-gray-900 text-black dark:text-white">
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="font-['MonteCarlo',cursive] text-5xl lg:text-6xl mb-6">
              {headline}
            </h1>
            <p className="text-base font-['Nunito',sans-serif] max-w-2xl mx-auto text-gray-700 dark:text-gray-300">
              Fill in the form below and I'll get back to you within 24 hours. Or email me directly at <a href="mailto:cherrythecelebrant@gmail.com" className="text-[#e23b4d] hover:underline" data-testid="link-contact-email">cherrythecelebrant@gmail.com</a>
            </p>
          </div>

          <div className="space-y-8">
            <div className="text-center">
              <h2 className="font-['MonteCarlo',cursive] text-4xl lg:text-5xl leading-none text-[#AB0F25] mb-4">
                Free Consultation
              </h2>
              <p className="font-['Nunito',sans-serif] text-base text-gray-700 max-w-xl mx-auto text-balance">
                First chat is on me. No pressure, no obligation, just a conversation about what you're planning.
              </p>
              <img src={dividerImage} alt="" className="w-full max-w-xs mx-auto mt-6 opacity-60" />
            </div>

            <div className="p-8 rounded-2xl shadow-md bg-white">
              <form onSubmit={onSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="name" className="font-['Nunito',sans-serif] font-bold">Your Name *</Label>
                  <Input
                    id="name"
                    name="name"
                    required
                    className="mt-2 border-2 border-black dark:border-white font-['Nunito',sans-serif]"
                    data-testid="input-contact-name"
                  />
                </div>

                <div>
                  <Label htmlFor="email" className="font-['Nunito',sans-serif] font-bold">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    name="email"
                    required
                    className="mt-2 border-2 border-black dark:border-white font-['Nunito',sans-serif]"
                    data-testid="input-contact-email"
                  />
                </div>

                <div>
                  <Label htmlFor="eventDate" className="font-['Nunito',sans-serif] font-bold">Event Date (if known)</Label>
                  <Input
                    id="eventDate"
                    type="date"
                    name="eventDate"
                    className="mt-2 border-2 border-black dark:border-white font-['Nunito',sans-serif]"
                    data-testid="input-contact-event-date"
                  />
                </div>

                <div>
                  <Label htmlFor="eventType" className="font-['Nunito',sans-serif] font-bold">What are you planning?</Label>
                  <Input
                    id="eventType"
                    placeholder="Wedding, Funeral, Naming, MC, etc."
                    name="eventType"
                    className="mt-2 border-2 border-black dark:border-white font-['Nunito',sans-serif]"
                    data-testid="input-contact-event-type"
                  />
                </div>

                <div>
                  <Label htmlFor="message" className="font-['Nunito',sans-serif] font-bold">Tell me about it *</Label>
                  <Textarea
                    id="message"
                    rows={6}
                    placeholder="Share as much or as little as you'd like..."
                    name="message"
                    required
                    className="mt-2 border-2 border-black dark:border-white font-['Nunito',sans-serif]"
                    data-testid="textarea-contact-message"
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  disabled={sending}
                  className="w-full bg-[#AB0F25] hover:bg-[#8B0C1E] text-white border-0 rounded-full font-['Nunito',sans-serif]"
                  data-testid="button-contact-submit"
                >
                  {sending ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
