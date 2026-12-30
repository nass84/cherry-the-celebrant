import ServicePage from "@/components/ServicePage";
import namingHeroV3 from "@/assets/naming-overview.webp";
import naming1 from "@/assets/naming-family-1.webp";
import naming2 from "@/assets/naming-family-2.webp";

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

export default function NamingCeremoniesPage() {
  return (
    <ServicePage
      eventType="naming"
      title="Naming Ceremonies"
      subtitle="For Life"
      description="Welcome them to the world with warmth and love. A naming ceremony celebrates your child's arrival and the community of people who will support them."
      process={[
        "Share your vision: We'll discuss your hopes for the ceremony, your family values, and any cultural traditions or special elements you'd like to include.",
        "Choose the details: Together, we'll select readings, symbolic rituals, music, and decide which family members and friends will participate.",
        "Design together: We'll craft the structure and flow, creating moments that celebrate your child and the loving community around them.",
        "Celebrate with joy: I'll conduct a warm ceremony that welcomes your child into the world and creates a joyful, memorable celebration for everyone."
      ]}
      testimonials={testimonials}
      heroImage={namingHeroV3}
    />
  );
}
