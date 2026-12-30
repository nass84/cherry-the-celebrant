import CelebrationServicePage from "@/components/CelebrationServicePage";
import celebrationHero from "@/assets/celebration-of-life-gathering.webp";

// TODO: remove mock functionality
const testimonials = [
  {
    quote: "The celebration of life ceremony Sarah created for my father was exactly what he would have wanted, full of joy, laughter, and beautiful memories. She helped us honor his vibrant spirit.",
    author: "David Chen",
    service: "Celebration of Life",
    date: "January 2024"
  }
];

const faqs = [
  {
    question: "What's the difference between a funeral and a celebration of life?",
    answer: "While both honor someone who has passed, a celebration of life tends to focus more on joyfully celebrating the person's life, achievements, and personality rather than mourning their death. The tone is usually more uplifting, though it can still include moments of reflection and sadness."
  },
  {
    question: "When should a celebration of life be held?",
    answer: "Celebrations of life can be held at any time, immediately after someone passes, weeks later, or even months later. Some families choose to hold them separately from the funeral, giving more time to plan a personalized gathering."
  },
  {
    question: "Where can we hold a celebration of life?",
    answer: "Anywhere that feels right! Popular choices include community halls, gardens, favorite restaurants, beaches, or family homes. The location should reflect the person's personality and what they loved."
  },
  {
    question: "Can we include music, photos, and videos?",
    answer: "Absolutely! Celebrations of life often include photo slideshows, video tributes, favorite music, and other multimedia elements that capture the person's life and spirit."
  },
  {
    question: "Is it appropriate to have food and drinks?",
    answer: "Yes! Many celebrations of life include a reception with food and drinks, creating space for people to gather, share stories, and celebrate together. It can be as casual or formal as you'd like."
  }
];

export default function CelebrationsPage() {
  return (
    <CelebrationServicePage
      title="Celebrations of Life"
      subtitle="Joyfully honoring a life well-lived with stories, laughter, and love"
      heroImage={celebrationHero}
      description="A celebration of life is an uplifting way to remember and honor someone who has passed. Rather than focusing on loss, these ceremonies celebrate the joy, love, and impact the person brought to the world. It's a time for storytelling, laughter, favorite music, and shared memories, a gathering that reflects the unique spirit of your loved one. I'll help you create a celebration that feels authentic to who they were, bringing together family and friends to remember, celebrate, and find comfort in community. Whether you envision something casual and intimate or a larger gathering, I'll work with you to create something meaningful and memorable."
      whatToExpect={[
        "We'll talk about your loved one, their personality, passions, accomplishments, and the things that made them special. I want to understand their story.",
        "Together, we'll design a celebration that reflects their spirit, including music, stories, photos, favorite foods, or any special touches that honor who they were.",
        "I'll create a ceremony that balances celebration with reflection, incorporating eulogies, tributes, and moments for remembrance.",
        "On the day, I'll facilitate a warm gathering that brings people together to celebrate, share stories, and honor a life well-lived."
      ]}
      included={[
        "Personal consultation and ceremony planning",
        "Customized celebration of life ceremony",
        "Coordination of speakers and tributes",
        "Photo/video slideshow integration",
        "Music selection and coordination",
        "Support for storytelling and memory sharing",
        "Keepsake program or memorial booklet"
      ]}
      testimonials={testimonials}
      faqs={faqs}
    />
  );
}
