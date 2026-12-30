import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import logoImage from "@/assets/logo.webp";

const NAV_FONT = "Courier New, monospace";

export default function Header() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/prices", label: "Prices" },
    { href: "/faq", label: "FAQ" },
    { href: "/blog", label: "Blog" },
    { href: "/contact", label: "Contact" },
  ];

  const serviceItems = [
    { href: "/services/weddings", label: "Weddings" },
    { href: "/services/funerals", label: "Funerals" },
    { href: "/services/naming-ceremonies/adult", label: "Naming Ceremonies (Adult)" },
    { href: "/services/naming-ceremonies/child", label: "Naming Ceremonies (Child)" },
    { href: "/services/mc", label: "Master of Ceremonies" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          <Link href="/" data-testid="link-logo">
            <img 
              src={logoImage} 
              alt="Cherry the Celebrant"
              className="h-8"
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                data-testid={`link-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <span
                  className={`text-sm transition-colors hover-elevate px-2 py-1 rounded-md ${
                    location === item.href
                      ? "text-foreground font-medium"
                      : "text-muted-foreground"
                  }`}
                  style={{ fontFamily: NAV_FONT }}
                >
                  {item.label}
                </span>
              </Link>
            ))}
            
            <DropdownMenu>
              <DropdownMenuTrigger 
                className="text-sm transition-colors hover-elevate px-2 py-1 rounded-md text-muted-foreground flex items-center gap-1"
                style={{ fontFamily: NAV_FONT }}
                data-testid="button-services-dropdown"
              >
                Services
                <ChevronDown className="h-3 w-3" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" data-testid="menu-services">
                {serviceItems.map((service) => (
                  <DropdownMenuItem key={service.href} asChild>
                    <Link href={service.href} data-testid={`link-service-${service.label.toLowerCase().replace(/\s+/g, '-')}`}>
                      <span className="cursor-pointer w-full" style={{ fontFamily: NAV_FONT }}>{service.label}</span>
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </nav>

          <div className="flex items-center gap-2">
            <Button
              size="sm"
              className="hidden lg:inline-flex"
              asChild
              data-testid="button-book-consultation"
            >
              <Link href="/contact">Book Consultation</Link>
            </Button>

            <Button
              size="icon"
              variant="ghost"
              className="lg:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav className="lg:hidden py-4 border-t" data-testid="nav-mobile-menu">
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  data-testid={`link-mobile-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <span
                    className={`block px-4 py-2 text-sm rounded-md hover-elevate ${
                      location === item.href
                        ? "text-foreground font-medium bg-accent"
                        : "text-muted-foreground"
                    }`}
                    style={{ fontFamily: NAV_FONT }}
                  >
                    {item.label}
                  </span>
                </Link>
              ))}
              
              <div className="mt-2 mb-1">
                <span className="block px-4 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Services
                </span>
                {serviceItems.map((service) => (
                  <Link
                    key={service.href}
                    href={service.href}
                    onClick={() => setMobileMenuOpen(false)}
                    data-testid={`link-mobile-service-${service.label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    <span
                      className={`block px-4 py-2 text-sm rounded-md hover-elevate ${
                        location === service.href
                          ? "text-foreground font-medium bg-accent"
                          : "text-muted-foreground"
                      }`}
                      style={{ fontFamily: NAV_FONT }}
                    >
                      {service.label}
                    </span>
                  </Link>
                ))}
              </div>
              
              <Button className="mt-2 mx-4" asChild data-testid="button-mobile-book">
                <Link href="/contact">Book Consultation</Link>
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
