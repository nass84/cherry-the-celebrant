import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import dividerDarkImage from "@/assets/divider-dark.webp";

/** The black "Ready to Get Started?" section that closes a page. */
export function GetStarted() {
  return (
    <section className="py-20 bg-black text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <img src={dividerDarkImage} alt="" className="w-full max-w-2xl mx-auto my-10" />
        <div className="py-12">
          <h2 className="font-['Instrument_Serif',serif] text-4xl mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-base mb-8 font-['Nunito',sans-serif]">
            Let's chat about what you're planning.
          </p>
          <Button
            size="lg"
            className="bg-[#AB0F25] hover:bg-[#8B0C1E] text-white border-0 rounded-full"
            asChild
            data-testid="button-get-started"
          >
            <Link href="/contact">Get in Touch</Link>
          </Button>
        </div>
        <img src={dividerDarkImage} alt="" className="w-full max-w-2xl mx-auto my-10" />
      </div>
    </section>
  );
}
