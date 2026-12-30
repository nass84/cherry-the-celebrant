import { useState, type FormEvent } from "react";
import { Card } from "@/components/ui/card";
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
            <h1 className="font-['Abril_Fatface',serif] text-5xl lg:text-6xl mb-6">
              {headline}
            </h1>
            <p className="text-lg font-['Courier_New',monospace] max-w-2xl mx-auto text-gray-700 dark:text-gray-300">
              Fill in the form below and I'll get back to you within 24 hours. Or email me directly at <a href="mailto:cherrythecelebrant@gmail.com" className="text-[#e23b4d] hover:underline" data-testid="link-contact-email">cherrythecelebrant@gmail.com</a>
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Card className="p-8 bg-white dark:bg-gray-800 border-2 border-black dark:border-white">
                <form onSubmit={onSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="name" className="font-['Courier_New',monospace] font-bold">Your Name *</Label>
                    <Input
                      id="name"
                      name="name"
                      required
                      className="mt-2 border-2 border-black dark:border-white font-['Courier_New',monospace]"
                      data-testid="input-contact-name"
                    />
                  </div>

                  <div>
                    <Label htmlFor="email" className="font-['Courier_New',monospace] font-bold">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      name="email"
                      required
                      className="mt-2 border-2 border-black dark:border-white font-['Courier_New',monospace]"
                      data-testid="input-contact-email"
                    />
                  </div>

                  <div>
                    <Label htmlFor="eventDate" className="font-['Courier_New',monospace] font-bold">Event Date (if known)</Label>
                    <Input
                      id="eventDate"
                      type="date"
                      name="eventDate"
                      className="mt-2 border-2 border-black dark:border-white font-['Courier_New',monospace]"
                      data-testid="input-contact-event-date"
                    />
                  </div>

                  <div>
                    <Label htmlFor="eventType" className="font-['Courier_New',monospace] font-bold">What are you planning?</Label>
                    <Input
                      id="eventType"
                      placeholder="Wedding, Funeral, Naming, MC, etc."
                      name="eventType"
                      className="mt-2 border-2 border-black dark:border-white font-['Courier_New',monospace]"
                      data-testid="input-contact-event-type"
                    />
                  </div>

                  <div>
                    <Label htmlFor="message" className="font-['Courier_New',monospace] font-bold">Tell me about it *</Label>
                    <Textarea
                      id="message"
                      rows={6}
                      placeholder="Share as much or as little as you'd like..."
                      name="message"
                      required
                      className="mt-2 border-2 border-black dark:border-white font-['Courier_New',monospace]"
                      data-testid="textarea-contact-message"
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    disabled={sending}
                    className="w-full bg-[#AB0F25] hover:bg-[#8B0C1E] text-white border-0 rounded-full font-['Courier_New',monospace]"
                    data-testid="button-contact-submit"
                  >
                    {sending ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              </Card>
            </div>

            <div className="space-y-6">
              <Card className="p-6 bg-black text-white border-2 border-[#e23b4d]">
                <h3 className="font-['Abril_Fatface',serif] text-xl mb-3">
                  Free Consultation
                </h3>
                <p className="font-['Courier_New',monospace] text-sm">
                  First chat is on me. No pressure, no obligation, just a conversation about what you're planning.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
