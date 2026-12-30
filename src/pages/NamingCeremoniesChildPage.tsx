import ServicePage from "@/components/ServicePage";
import namingChildImage from "@/assets/child-naming.webp";
import naming1 from "@/assets/onkar-singh-d31zvqgi9z8-unsplash.webp";
import naming2 from "@/assets/kevin-torres-7-hjbj7olpi-unsplash.webp";

const testimonials = [
  {
    quote: "Cherry made our naming ceremony feel so special and personal. She captured everything we wanted for our daughter's welcome into the world.",
    author: "Aisha & Marcus",
    image: naming1
  },
  {
    quote: "Cherry's ability to blend tradition with personal touches made our ceremony unforgettable. Highly recommend!",
    author: "The Thompson Family",
    image: naming2
  }
];

export default function NamingCeremoniesChildPage() {
  return (
    <ServicePage
      eventType="naming"
      title="Child Naming Ceremonies"
      subtitle="For a girl, for a boy..."
      description={<>Congratulations - a new life has been brought into the world!<br /><br />Taking the traditional Christening or Baptism, a naming ceremony is a relaxed way to welcome your new life into the world, without the restrictions of religion, meaning all of the focus is on the little one!<br /><br />Let me know the story of how they came into the world (not that story, like how did the parents meet, etc) and let's share this with your people while filling the day with love and good wishes for their future.</>}
      quote={<>"Boy, don't you worry, you'll find yourself. Follow your heart and nothing else, And you can do this, oh, baby, if you try, All that I want for you, my son, is to be satisfied" - Lynyrd Skynyrd</>}
      process={[
        "We'll have an initial chat about the new life, stories and memories that you already treasure and how you see their day panning out and your vision for the service.",
        "I'll create a bespoke ceremony based on the information you share and make it as formal or offbeat as you fancy. With plenty of opportunity to refine and revise any missing parts.",
        "On the day I'll be there nice and early to welcome your guests and explain how the day will be going, then we'll have the most fun committing your little one's name to the world!"
      ]}
      testimonials={testimonials}
      heroImage={namingChildImage}
      pricing={[
        {
          title: "Naming Ceremonies",
          price: "£200",
          description: "Celebrate new life, family, or community with a ceremony tailored to your values.",
          note: "Includes: Initial chat, in-depth meeting, service being emailed back for checks, endless WhatsApps, plus the service on the day, 20 miles from Birmingham"
        }
      ]}
    />
  );
}
