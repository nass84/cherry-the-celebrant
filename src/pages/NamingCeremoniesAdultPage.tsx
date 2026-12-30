import ServicePage from "@/components/ServicePage";
import namingAdultImage from "@/assets/naming.webp";
import naming1 from "@/assets/naming-adult-1.webp";
import naming2 from "@/assets/naming-adult-2.webp";

const testimonials = [
  {
    quote: "Cherry helped me celebrate choosing my true name with such warmth and understanding. The ceremony marked my journey of self-discovery and gave my friends and family a beautiful way to honor this important step in my life.",
    author: "Alex",
    image: naming1
  },
  {
    quote: "After my divorce, I wanted to reclaim my maiden name with joy, not just paperwork. Cherry created a celebration that felt empowering and fun, surrounded by friends who cheered me into this new chapter of independence.",
    author: "Sarah",
    image: naming2
  }
];

export default function NamingCeremoniesAdultPage() {
  return (
    <ServicePage
      eventType="naming"
      title="Adult Naming Ceremonies"
      subtitle="For a girl, for a boy (and all that's in between)"
      description={<>There are many reasons for an adult to change their name, and often it's after a long journey, so congratulations.<br /><br />Now let's share your story and toast to the new name, and I assume a new life of sorts! Adult naming ceremonies have no rules to break - they are totally unique in every sense.<br /><br />Maybe you've done the wedding, but now it's time to take your old name back, maybe you've taken on a whole new life and a new name.<br /><br />Maybe you've never been happy with the name you had, and today we change that.</>}
      quote={<>"Let me clear my throat, let me catch my breath, let my heart bleed out 'til there's nothing left. It's my day to be brilliant," - Shinedown</>}
      process={[
        "We'll have an initial chat about the new name, the how and the why and stories and memories that you want to share, and those you want to leave behind. Plus, we can see what plans for the day you're thinking of, to make this truly memorable.",
        "I'll create a bespoke ceremony based on the information you share and make it as formal or offbeat as you fancy. With plenty of opportunity to refine and revise any missing parts and add anything else that comes to mind.",
        "On the day I'll be there nice and early to welcome your guests and explain how the day will be going, then we'll have the most fun committing your new name to the world and leaving whatever needs to be left in the past, where it belongs!"
      ]}
      testimonials={testimonials}
      heroImage={namingAdultImage}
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
