"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { agentInfo, siteConfig } from "@/lib/site-config";
import { CALENDLY_EVENTS } from "@/lib/calendly";
import CalendlyButton from "@/components/calendly/CalendlyButton";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const mainNavLinks = [
    { href: "/buyers", label: "Buy" },
    { href: "/luxury-homes", label: "Luxury" },
    { href: "/neighborhoods", label: "Neighborhoods" },
    { href: "/relocation", label: "Relocate" },
    { href: "/why-berkshire-hathaway", label: "Why BHHS" },
    { href: "/about", label: "Dr. Jan" },
    { href: "/faq", label: "Questions" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-stone-200 transition-all duration-300 ${
        isScrolled ? "py-2 shadow-sm" : "py-3"
      }`}
    >
      <nav aria-label="Primary" className="container mx-auto px-4">
        <div className="flex justify-between items-center">
          <Link href="/" className="flex flex-col no-underline">
            <span className="font-display text-lg md:text-xl lg:text-2xl font-semibold text-slate-900 leading-tight">
              {siteConfig.name}
            </span>
            <span className="text-[11px] uppercase tracking-[0.18em] text-stone-600 hidden sm:block">
              {siteConfig.tagline}
            </span>
          </Link>

          <div className="hidden lg:flex items-center space-x-4">
            {mainNavLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-slate-700 hover:text-slate-950 font-medium transition-colors text-sm no-underline"
              >
                {link.label}
              </Link>
            ))}

            <CalendlyButton
              url={CALENDLY_EVENTS.buyerConsultation.url}
              text="Book Consult"
              className="inline-flex items-center justify-center bg-slate-900 text-amber-50 px-4 py-2 text-sm font-semibold hover:bg-slate-800 transition-colors no-underline"
            />

            <Button
              asChild
              className="bg-amber-100 text-slate-900 hover:bg-amber-50"
            >
              <Link
                href={agentInfo.phoneTel}
                className="flex items-center gap-2 no-underline"
              >
                <Phone className="h-4 w-4" />
                <span className="hidden xl:inline">{agentInfo.phone}</span>
                <span className="xl:hidden">Call</span>
              </Link>
            </Button>
          </div>

          <div className="lg:hidden flex items-center gap-3">
            <Button
              asChild
              size="sm"
              className="bg-slate-900 hover:bg-slate-800 text-white"
            >
              <Link
                href={agentInfo.phoneTel}
                className="no-underline"
                aria-label={`Call ${agentInfo.phone}`}
              >
                <Phone className="h-4 w-4" aria-hidden />
              </Link>
            </Button>
            <button
              className="text-slate-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-800 focus-visible:ring-offset-2 rounded-md p-1"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? (
                <X size={24} aria-hidden="true" />
              ) : (
                <Menu size={24} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-stone-200">
            <div className="flex flex-col space-y-1 pt-4">
              {mainNavLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-slate-700 hover:text-slate-950 hover:bg-stone-100 font-medium transition-colors py-2 px-3 rounded no-underline"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}

              <div className="pt-4 space-y-2">
                <CalendlyButton
                  url={CALENDLY_EVENTS.buyerConsultation.url}
                  text="Book Buyer Consultation"
                  className="inline-flex w-full items-center justify-center bg-slate-900 text-amber-50 px-4 py-3 text-sm font-semibold no-underline"
                />
                <Button
                  asChild
                  className="bg-amber-100 text-slate-900 hover:bg-amber-50 w-full"
                >
                  <Link
                    href={agentInfo.phoneTel}
                    className="flex items-center justify-center gap-2 no-underline"
                  >
                    <Phone className="h-4 w-4" />
                    Call Dr. Jan: {agentInfo.phone}
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
