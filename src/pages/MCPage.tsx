import ServicePage from "@/components/ServicePage";
import mcHeroV2 from "@/assets/mc.webp";
import mc1 from "@/assets/mc-awards-host.webp";
import mc2 from "@/assets/mc-roller-derby.webp";
import mcHonkyTonk from "@/assets/mc-honkytonk-linedance.webp";

const testimonials = [
  {
    quote: "Cherry was the perfect MC for our awards ceremony. She brought energy, professionalism, and kept the event flowing beautifully. Every winner felt celebrated and the audience stayed engaged throughout.",
    author: "CCR Awards Ceremony",
    image: mc1
  },
  {
    quote: "Cherry's announcing at our Roller Derby game was electric! She kept the crowd hyped, explained the action clearly, and made everyone feel part of the excitement. Absolutely brilliant!",
    author: "Birmingham Roller Derby",
    image: mc2
  },
  {
    quote: "We hired Cherry to MC/Host our line dance competition and she was phenomenal. Kept the crowd and the energy going for a solid 8 hours which can be tough in a room of 200 people!! We chatted with Cherry about how we wanted the day to run, important details we wanted announcing and factoring in and I can tell she put the effort in to prepare based on the delivery! I had sooo many compliments from our attendees on how good a job she did and we were super happy with what we got! I'd highly recommend Cherry and cannot wait to work with her in the future. Thank you for making our event and day sooo much more special than we planned.",
    author: "HonkyTonk Highway - Line Dance Competition Host",
    image: mcHonkyTonk
  }
];

export default function MCPage() {
  return (
    <ServicePage
      eventType="mc"
      title="MC (Master of Ceremonies)"
      subtitle="For laughter, for love, for keeping it all together..."
      description={<>Think of me as the person who keeps the day flowing, the energy up, and the awkward silences firmly at bay!<br /><br />Whether it's an awards night, wedding, a celebration of life, a naming day or something entirely your own, I'll bring warmth, humour and heart to your event, with a touch of rock 'n' roll charm, of course.<br /><br />From introducing speeches, announcing the winners, to guiding guests from one moment to the next, I'll make sure everyone knows what's happening (and when to refill their drinks).<br /><br />No stuffiness, no over-the-top performance, just good vibes, connection and a personal touch that makes your event feel like you.</>}
      quote={<>"So raise your glass if you are wrong, in all the right ways, All my underdogs, We will never be never be, anything but loud" - Pink</>}
      process={[
        "We'll start with a chat so I can get to know your event, your people, and the atmosphere you want. Formal and elegant? Fun and wild? Bit of both? We'll tailor it to fit perfectly.",
        "I'll help you plan the running order and make sure every key moment, speeches, music, announcements, flows naturally and feels right.",
        "In the run-up, I'll keep in touch with your suppliers or organisers so everyone's on the same page. No crossed wires, no stress.",
        "On the day, I'll be there early, mic in hand, ready to bring it all together. I'll guide your guests, set the tone, and make sure the atmosphere never dips, whether we're raising a glass, sharing a story, or sending everyone dancing into the night."
      ]}
      whyChoose={
        <>
          <p>Because your event deserves more than a clipboard and a countdown.</p>
          <p>A celebrant MC brings storytelling, personality and presence, not just announcements.</p>
          <p>Every transition can be meaningful, every word intentional, and every laugh heartfelt.</p>
          <p>Whether it's love, remembrance or celebration, I'll keep it authentic, relaxed, and real.</p>
          <p>No cheesy one-liners, no stiff scripts, just connection and flow, your way.</p>
          <p>Let's make sure your day doesn't just run smoothly, it feels unforgettable.</p>
        </>
      }
      testimonials={testimonials}
      heroImage={mcHeroV2}
      pricing={[
        {
          title: "MC Services",
          price: "Bespoke Quote",
          description: "A bespoke quote will be curated based on your needs. For example:",
          includes: [
            "An awards night with introduction, awards and other elements for four hours: £200",
            "Added to an event I'm already booked for (e.g., wedding): £50 per additional hour"
          ],
          note: "Prices based on 20 miles from Birmingham"
        }
      ]}
    />
  );
}
