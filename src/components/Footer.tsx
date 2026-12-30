import { useState } from "react";
import { Link } from "wouter";
import { SiInstagram, SiFacebook, SiTiktok } from "react-icons/si";
import NamingDialog from "@/components/NamingDialog";
import { Button } from "@/components/ui/button";
import celebrantGuildLogo from "@/assets/associate-member-2026-black-border.webp";
import amcBadge from "@/assets/amc-badge-wedding-pink-circle.webp";
import amcFuneralBadge from "@/assets/amc-funeral-badge.webp";
import logoImage from "@/assets/logo.webp";

const socials = [
  { name: "Instagram", href: "https://www.instagram.com/cherry.the.celebrant?igsh=MW44OGI5OHJzZTF0aQ%3D%3D&utm_source=qr", Icon: SiInstagram },
  { name: "Facebook", href: "https://www.facebook.com/CherryTheCelebrant/", Icon: SiFacebook },
  { name: "TikTok", href: "https://www.tiktok.com/@cherrythecelebran", Icon: SiTiktok },
];

const badges = [
  { src: celebrantGuildLogo, alt: "The Celebrant Guild Associate Member 2026" },
  { src: amcBadge, alt: "Academy of Modern Celebrancy Certified Wedding Celebrant 2025" },
  { src: amcFuneralBadge, alt: "Academy of Modern Celebrancy Certified Funeral Celebrant 2026" },
  {
    src: "https://www.thecelebrantdirectory.com/assets/2025/01/Badge-Green.png",
    alt: "The Celebrant Directory",
    href: "https://www.thecelebrantdirectory.com/",
  },
];

const linkClass = "inline-block py-1 hover:text-[#AB0F25] hover:underline underline-offset-4";
const headingClass = "font-['Instrument_Serif',serif] text-3xl text-[#AB0F25] mb-3";

export default function Footer() {
  const [showNamingDialog, setShowNamingDialog] = useState(false);

  return (
    <>
      <NamingDialog open={showNamingDialog} onOpenChange={setShowNamingDialog} />

      <footer className="torn-footer font-['Nunito',sans-serif] text-base text-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
          <img
            src={logoImage}
            alt="Cherry the Celebrant"
            className="w-full max-w-[26rem] mb-10"
            loading="lazy"
            decoding="async"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1.25fr] gap-x-16 gap-y-10">
            <div className="space-y-3 leading-relaxed sm:col-span-2 lg:col-span-1">
              <p>I'm Cherry, a celebrant all about creative, unique and personal services that break the rules but come from the heart.</p>
              <p>Let's celebrate love, loss and new lives with passion & personalisation, and a few tears of laughter or love along the way.</p>
              <p className="italic">
                "Life is ours, we live it our way, All these words, I don't just say, And nothing else matters" - Metallica
              </p>
            </div>

            <div>
              <h3 className={headingClass}>Services</h3>
              <ul className="space-y-1">
                <li>
                  <Link href="/services/weddings" className={linkClass} data-testid="link-footer-weddings">
                    Weddings
                  </Link>
                </li>
                <li>
                  <Link href="/services/funerals" className={linkClass} data-testid="link-footer-funerals">
                    Funerals
                  </Link>
                </li>
                <li>
                  <button
                    onClick={() => setShowNamingDialog(true)}
                    className={linkClass}
                    data-testid="link-footer-naming"
                  >
                    Naming Ceremonies
                  </button>
                </li>
                <li>
                  <Link href="/services/mc" className={linkClass} data-testid="link-footer-mc">
                    Master of Ceremonies
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className={headingClass}>Connect</h3>
              <a href="mailto:cherrythecelebrant@gmail.com" className={linkClass} data-testid="link-email">
                cherrythecelebrant@gmail.com
              </a>
              <div className="flex gap-4 mt-3 mb-6">
                {socials.map(({ name, href, Icon }) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                    className="hover:text-[#AB0F25] transition-colors"
                    data-testid={`link-${name.toLowerCase()}`}
                  >
                    <Icon className="h-6 w-6" />
                  </a>
                ))}
              </div>
              <Button
                size="lg"
                className="bg-[#AB0F25] hover:bg-[#8B0C1E] text-white border-0 rounded-full"
                asChild
                data-testid="button-footer-contact"
              >
                <Link href="/contact">Contact Me</Link>
              </Button>
            </div>
          </div>

          <div className="border-t border-black/20 mt-12 pt-8">
            <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-5 max-w-60 sm:max-w-none mx-auto">
              {badges.map(({ src, alt, href }) => {
                const badge = (
                  <img
                    src={src}
                    alt={alt}
                    className="h-[5.5rem] w-[5.5rem] object-contain"
                    loading="lazy"
                    decoding="async"
                  />
                );
                return href ? (
                  <a key={alt} href={href} target="_blank" rel="noopener noreferrer" data-testid="link-celebrant-directory">
                    {badge}
                  </a>
                ) : (
                  <div key={alt}>{badge}</div>
                );
              })}
            </div>
            <p className="text-sm text-center mt-7">
              © {new Date().getFullYear()} Cherry The Celebrant. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
