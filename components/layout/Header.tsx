"use client";

import Link from "next/link";
import { useState } from "react";
import { restaurant } from "@/data/config";
import { Logo } from "@/components/ui/Logo";
import { PhoneIcon, MenuIcon, XIcon } from "@/components/ui/Icons";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-brand-red shadow-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        <Link href="/" className="hover:opacity-85 transition-opacity">
          <Logo size="sm" variant="light" />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-body font-medium text-white/90 hover:text-white hover:underline underline-offset-4 decoration-brand-yellow transition-all text-sm tracking-wide"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <div className="flex items-center gap-3">
          <a
            href={`tel:${restaurant.phone}`}
            className="hidden sm:inline-flex items-center gap-2 bg-brand-yellow text-brand-dark font-body font-semibold text-sm px-4 py-2 rounded-full hover:bg-brand-yellow-light transition-colors"
          >
            <PhoneIcon className="w-3.5 h-3.5" />
            <span>{restaurant.phoneDisplay}</span>
          </a>
          <Link
            href="/menu"
            className="hidden md:inline-flex items-center bg-white text-brand-red font-body font-semibold text-sm px-4 py-2 rounded-full hover:bg-brand-yellow hover:text-brand-dark transition-colors"
          >
            View Menu
          </Link>
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 rounded-lg text-white hover:bg-white/10 transition-colors"
            aria-label="Toggle menu"
          >
            {open ? <XIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-brand-red border-t border-white/20 px-4 pb-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-3 font-body font-medium text-white/90 hover:text-white border-b border-white/15 last:border-0"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={`tel:${restaurant.phone}`}
            className="mt-4 inline-flex items-center gap-2 text-brand-yellow font-body font-semibold"
          >
            <PhoneIcon className="w-4 h-4" />
            {restaurant.phoneDisplay}
          </a>
        </div>
      )}
    </header>
  );
}
