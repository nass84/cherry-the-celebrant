import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="text-center">
        <h1 className="font-serif text-6xl font-light text-foreground mb-4">404</h1>
        <p className="text-base text-muted-foreground mb-8">
          Page not found
        </p>
        <Button asChild data-testid="button-home">
          <Link href="/">Return Home</Link>
        </Button>
      </div>
    </div>
  );
}
