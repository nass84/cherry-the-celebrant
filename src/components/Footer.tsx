import { useState } from "react";
import { Link } from "wouter";
import { SiInstagram, SiFacebook, SiTiktok } from "react-icons/si";
import NamingDialog from "@/components/NamingDialog";
import { Button } from "@/components/ui/button";
import celebrantGuildLogo from "@/assets/associate-member-2026-black-border.webp";
import amcBadge from "@/assets/amc-badge-wedding-pink-circle.webp";
import amcFuneralBadge from "@/assets/amc-funeral-badge.webp";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [showNamingDialog, setShowNamingDialog] = useState(false);

  return (
    <>
      {/* Naming Ceremony Selection Dialog */}
      <NamingDialog open={showNamingDialog} onOpenChange={setShowNamingDialog} />

      <footer className="bg-[#AB0F25] border-t text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h3 className="font-serif text-2xl font-light text-white mb-6">Services</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/services/weddings" data-testid="link-footer-weddings">
                  <span className="text-white/80 hover:text-white transition-colors hover-elevate px-2 py-1 rounded-md inline-block">
                    Weddings
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/services/funerals" data-testid="link-footer-funerals">
                  <span className="text-white/80 hover:text-white transition-colors hover-elevate px-2 py-1 rounded-md inline-block">
                    Funerals
                  </span>
                </Link>
              </li>
              <li>
                <button
                  onClick={() => setShowNamingDialog(true)}
                  className="text-white/80 hover:text-white transition-colors hover-elevate px-2 py-1 rounded-md inline-block text-left"
                  data-testid="link-footer-naming"
                >
                  Naming Ceremonies
                </button>
              </li>
              <li>
                <Link href="/services/mc" data-testid="link-footer-mc">
                  <span className="text-white/80 hover:text-white transition-colors hover-elevate px-2 py-1 rounded-md inline-block">
                    Master of Ceremonies
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-2xl font-light text-white mb-6">Connect</h3>
            <div className="space-y-3 mb-6">
              <p className="text-base text-white/80 leading-relaxed">
                I'm Cherry, a celebrant all about creative, unique and personal services that break the rules but come from the heart.
              </p>
              <p className="text-base text-white/80 leading-relaxed">
                Let's celebrate love, loss and new lives with passion & personalisation, and a few tears of laughter or love along the way.
              </p>
              <p className="text-base text-white/90 leading-relaxed italic">
                "Life is ours, we live it our way, All these words, I don't just say, And nothing else matters" - Metallica
              </p>
            </div>
            <div className="mb-4">
              <a 
                href="mailto:cherrythecelebrant@gmail.com" 
                className="text-white/80 hover:text-white transition-colors text-base"
                data-testid="link-email"
              >
                cherrythecelebrant@gmail.com
              </a>
            </div>
            <div className="flex items-center gap-4 flex-wrap">
              <Button
                size="lg"
                className="bg-[#EC75BC] hover:bg-[#d85ea8] text-black border-0 rounded-full"
                asChild
                data-testid="button-footer-contact"
              >
                <Link href="/contact">Contact Me</Link>
              </Button>
              <a 
                href="https://www.instagram.com/cherry.the.celebrant?igsh=MW44OGI5OHJzZTF0aQ%3D%3D&utm_source=qr" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-white/80 hover:text-white transition-colors"
                data-testid="link-instagram"
              >
                <SiInstagram className="h-6 w-6" />
              </a>
              <a 
                href="https://www.facebook.com/CherryTheCelebrant/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-white/80 hover:text-white transition-colors"
                data-testid="link-facebook"
              >
                <SiFacebook className="h-6 w-6" />
              </a>
              <a 
                href="https://www.tiktok.com/@cherrythecelebran" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-white/80 hover:text-white transition-colors"
                data-testid="link-tiktok"
              >
                <SiTiktok className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 mt-12 pt-8 flex flex-col items-center gap-6">
          <div className="flex flex-wrap items-center justify-center gap-6">
            <img 
              src={celebrantGuildLogo} 
              alt="The Celebrant Guild Associate Member 2026" 
              className="h-[5.5rem] w-[5.5rem] object-contain"
              loading="lazy"
              decoding="async"
            />
            <img 
              src={amcBadge} 
              alt="Academy of Modern Celebrancy Certified Wedding Celebrant 2025" 
              className="h-[5.5rem] w-[5.5rem] object-contain rounded-full drop-shadow-lg brightness-75"
              loading="lazy"
              decoding="async"
            />
            <img 
              src={amcFuneralBadge} 
              alt="Academy of Modern Celebrancy Certified Funeral Celebrant 2026" 
              className="h-[5.5rem] w-[5.5rem] object-contain rounded-full drop-shadow-lg brightness-75"
              loading="lazy"
              decoding="async"
            />
            <a 
              href="https://www.thecelebrantdirectory.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              data-testid="link-celebrant-directory"
            >
              <img 
                src="https://www.thecelebrantdirectory.com/assets/2025/01/Badge-Green.png" 
                alt="The Celebrant Directory" 
                className="h-[5.5rem] w-[5.5rem] object-contain"
                loading="lazy"
                decoding="async"
              />
            </a>
          </div>
          <div className="flex justify-center w-full">
            <p className="text-sm text-white/70">
              © {currentYear} Cherry The Celebrant. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
    </>
  );
}
