import ServicePage from "@/components/ServicePage";
import funeralHeroV3 from "@/assets/funeral.webp";
import funeral1 from "@/assets/funeral-1.webp";

const testimonials = [
  {
    quote: "I couldn't think of a person more suited to the job of celebrant. Cherry gave the eulogy at my mother-in-law, Cath's, funeral. She took our shared stories of Cath and turned them into a heartfelt tribute, delivered with sensitivity, sincerity and a little bit of much-needed humour at this difficult time.",
    author: "Ricki Ward, July 25",
    image: funeral1
  }
];

export default function FuneralsPage() {
  return (
    <ServicePage
      eventType="funeral"
      title="Funeral Services"
      subtitle="For Sorrow"
      description={<>If you've clicked onto this section, then I'm so sorry you've experienced a loss. I'm here to help make a truly personal and memorable service for your loved one.<br /><br />We'll share your memories, tell their stories and unite the room in love, using their favourite music, sharing pictures and adding in as many personal touches as possible.<br /><br />Services can be held at the time of burial, cremation or as a separate ceremony.<br /><br />Let's have a coffee and a conversation.</>}
      quote={<>"How do I live without the ones I love? Time still turns the pages of the book it's burned. Place and time always on my mind, I have so much to say, but you're so far away" - Avenged Sevenfold</>}
      process={[
        "We'll have an initial chat, tell me about your person, who they were and what legacy they're leaving. We can talk about practical details about the day, too, regarding location and service style.",
        "I'll be in touch re the finer details, I'll liaise with you to refine the wording and ensure everyone that needs a mention is covered, plus finalise your music and any symbolic items such as flowers, readings and poems.",
        "Depending on the style and location of the service, I'll be in constant conversation with the venue to ensure you're not repeating yourself to me or the funeral director at what is such a tough time for you. We can agree on the last details here and even visit the venue if needed.",
        "On the day, I'll be at the venue before you arrive to greet your guests and welcome you with warmth. During the service, if you or another family member or friend is unable to speak, a simple shake of the head tells me to carry on with your words, and you can reflect in peace. Remember, services can be uplifting, they can have laughter, they can have tears - but they'll be 100% about the person you've lost."
      ]}
      testimonials={testimonials}
      heroImage={funeralHeroV3}
      pricing={[
        {
          title: "Funerals / Celebrations of Life",
          price: "£230",
          description: "A thoughtful, compassionate ceremony crafted to honour your loved one's story with warmth and dignity.",
          note: "Includes: Initial chat, in-depth meeting in person or over Zoom, service being emailed back for checks, endless WhatsApps, plus the service on the day, 20 miles from Birmingham"
        }
      ]}
    />
  );
}
