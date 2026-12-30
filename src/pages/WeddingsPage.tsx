import ServicePage from "@/components/ServicePage";
import weddingImageV3 from "@/assets/weddings.webp";
import couple1 from "@/assets/wedding-jen-ad.webp";
import couple2 from "@/assets/wedding-becki-jon.webp";
import galleryPhoto1 from "@/assets/wedding-lgbtq-kiss.webp";
import galleryPhoto2 from "@/assets/wedding-lgbtq-trio.webp";
import galleryPhoto3 from "@/assets/wedding-oxford-door.webp";
import galleryPhoto4 from "@/assets/wedding-oxford-chat.webp";
import galleryPhoto5 from "@/assets/wedding-sister-act-ceremony.webp";
import galleryPhoto6 from "@/assets/wedding-sister-act-kiss.webp";
import galleryPhoto7 from "@/assets/wedding-oxford-smile.webp";
import galleryPhoto8 from "@/assets/wedding-oxford-fun.webp";
import galleryPhoto9 from "@/assets/wedding-oxford-intimate.webp";
import galleryPhoto10 from "@/assets/wedding-oxford-outside.webp";
import galleryPhoto11 from "@/assets/cherry-solo-black-dress.webp";
import galleryPhoto12 from "@/assets/wedding-lgbtq-processional.webp";
import woodlandWeddingPhoto1 from "@/assets/cherry-the-celebrant-woodland-wedding-midlands-ali-horton.webp";
import woodlandWeddingPhoto2 from "@/assets/cherry-the-celebrant-woodland-wedding-ceremony-ali-horton.webp";
import woodlandWeddingPhoto3 from "@/assets/cherry-the-celebrant-outdoor-wedding-ali-horton.webp";

const testimonials = [
  {
    quote: "Cherry's humour, heart, and eye for detail made our wedding feel intimate and unforgettable. She took our ideas and turned them into something real, something everyone there will remember",
    author: "Jen & Ad",
    image: couple1
  },
  {
    quote: "Cherry's creativity and energy brought our Sister Act themed wedding to life. She worked with us and the choir to make every detail feel effortless, joyful, and completely unforgettable.",
    author: "Becki & Jon",
    image: couple2
  }
];

export default function WeddingsPage() {
  return (
    <ServicePage
      eventType="wedding"
      title="Weddings"
      subtitle="For Joy"
      description={<>Firstly, congratulations, love is one of the best things we can celebrate, if not the best! But let's not have tradition and regulation overshadow your amazing story.<br /><br />Instead, let's gather all the things you both love, about each other and in your lives, we'll break a few rules and create a unique ceremony you'll never forget. Want to have your dog walk down the aisle? Sure!<br /><br />Want to have Sleep Token as the soundtrack? I'm in!<br /><br />Want to do none of the things you've seen before - Ok, let's chat.<br /><br />The joy of a celebrant-led wedding means you can have your service where you want and how you want. Now, tell me your ideas!</>}
      quote={<>"And we go beyond the farthest reaches, Where the light bends and wraps beneath us, And I know as you collapse into me, This is the start of something" - Sleep Token</>}
      process={[
        "We'll kick off with an informal chat, in person over a coffee, hey, over a beer if you'd prefer (mine's a G&T), so I can hear all about you, your plans and what you do and don't want from your day. I'll hear your stories about how you met, the proposal and the venue, plus a few insights into each other!",
        "I'll put the basics of the service together, adding in readings, poems and a nod to anyone who can't be with us on the day, carried out however you want it done. We can catch up again to ensure all the relevant bits and bobs have been noted and we're hitting the right notes for you both. The script can be reviewed or saved as a surprise for the day - editing as much as you like - it's your day!",
        "If needed, we can go to the venue and have a run-through with the wedding party or just you, iron out any last-minute touches and make sure you're happy with how the service will flow and any actions you need to do (such as hand fasting, candles, etc)",
        "On the day, I'll meet you at the venue, and it's show time. I'll greet your guests, help explain the service to them and point out where they might need to get involved. And then get you committed (to each other!) and send you onto your reception with love!"
      ]}
      processNote="We'll have a WhatsApp chat for easy communication - at 4 am, and you've remembered Auntie Ethal needs a mention, drop it in the chat!"
      whyChoose={
        <>
          <p>In essence, endless personal options!</p>
          <p>We can pretty much do whatever you want to do - playing by the rules was never much fun, right?</p>
          
          <div className="space-y-4 mt-6">
            <div>
              <p className="font-bold">Venue</p>
              <p>No need to be licensed, so we can host the ceremony on the beach, at a festival, in a pub, in a grand house or in your house!</p>
            </div>
            
            <div>
              <p className="font-bold">Service</p>
              <p>With no official words that need to be said, we can create a truly unique service that is 100% you two. Want to include lyrics from your favourite band? Want to have a reading in Elvish? Want to not say anything yourselves - it's all to play for!</p>
            </div>
            
            <div>
              <p className="font-bold">Symbolic elements</p>
              <p>If faith is important, we can add anything from any faith or mixed faiths into your day. We can include handfasting, candles, sand, jumping the broomstick and many more. Plus we can make up a symbolic ritual of your own.</p>
            </div>
          </div>
        </>
      }
      testimonials={testimonials}
      gallery={[woodlandWeddingPhoto1, galleryPhoto1, galleryPhoto2, galleryPhoto3, galleryPhoto4, galleryPhoto5, galleryPhoto6, galleryPhoto7, galleryPhoto8, galleryPhoto9, galleryPhoto10, galleryPhoto11, galleryPhoto12, woodlandWeddingPhoto2, woodlandWeddingPhoto3]}
      heroImage={weddingImageV3}
      pricing={[
        {
          title: "The Set List",
          price: "£495",
          description: "A unique script, written just for you",
          includes: [
            "One planning meeting (in person or online)",
            "Guidance on vows, readings, and structure",
            "Travel within 20 miles"
          ]
        },
        {
          title: "One Wild Night",
          price: "£695",
          description: "Everything in The Set List, plus:",
          includes: [
            "Two further planning meetings",
            "One rehearsal or one venue visit",
            "Keepsake copy of your ceremony script",
            "Travel up to 40 miles"
          ]
        },
        {
          title: "The Stadium Tour",
          price: "£795",
          description: "Everything in One Wild Night, plus:",
          includes: [
            "Symbolic rituals (handfasting, unity candle, etc.)",
            "Travel within 65 miles"
          ]
        }
      ]}
    />
  );
}
