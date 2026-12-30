import { Card } from "@/components/ui/card";
import { Quote } from "lucide-react";

interface TestimonialCardProps {
  quote: string;
  author: string;
  service: string;
  date: string;
}

export default function TestimonialCard({ quote, author, service, date }: TestimonialCardProps) {
  return (
    <Card className="p-6" data-testid={`card-testimonial-${author.toLowerCase().replace(/\s+/g, '-')}`}>
      <Quote className="h-8 w-8 text-primary mb-4" />
      <blockquote className="text-foreground italic leading-relaxed mb-4">
        "{quote}"
      </blockquote>
      <div className="text-sm">
        <p className="font-medium text-foreground" data-testid="text-testimonial-author">{author}</p>
        <p className="text-muted-foreground">{service} • {date}</p>
      </div>
    </Card>
  );
}
