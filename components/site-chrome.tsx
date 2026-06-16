"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Facebook, Fence, Instagram, Menu, Phone, Twitter, Wrench, X } from "lucide-react";
import { navItems } from "@/lib/content";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/15 bg-charcoal/85 text-white backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
        <Link href="/" className="flex min-w-0 items-center gap-3" onClick={() => setIsOpen(false)}>
          <span className="grid h-11 w-11 place-items-center bg-copper text-white">
            <Fence size={25} />
          </span>
          <span className="min-w-0">
            <span className="block font-display text-2xl font-bold leading-none">Valla</span>
            <span className="text-xs uppercase tracking-[0.24em] text-white/60">
              Deck & Fence
            </span>
          </span>
        </Link>
        <nav className="hidden items-center gap-7 text-sm font-bold uppercase tracking-[0.16em] text-white/80 lg:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-copper">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-4 md:flex">
          <a href="tel:+18005550198" className="flex items-center gap-2 text-sm font-bold">
            <Phone size={17} />
            +1 800 555 0198
          </a>
          <Link
            href="/contact"
            className="inline-flex h-12 items-center gap-2 bg-copper px-5 text-sm font-extrabold uppercase tracking-[0.14em] text-white transition hover:bg-white hover:text-charcoal"
          >
            Get Quote <ArrowRight size={17} />
          </Link>
        </div>
        <button
          className="grid h-11 w-11 shrink-0 place-items-center border border-white/25 lg:hidden"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>
      <div
        className={`overflow-hidden border-t border-white/10 bg-charcoal transition-[max-height,opacity] duration-300 lg:hidden ${
          isOpen ? "max-h-[520px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="mx-auto grid max-w-7xl gap-1 px-5 py-5">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="border-b border-white/10 py-4 text-sm font-extrabold uppercase tracking-[0.18em] text-white/80 hover:text-copper"
            >
              {item.label}
            </Link>
          ))}
          <a href="tel:+18005550198" className="mt-4 flex items-center gap-2 text-sm font-bold text-white/80">
            <Phone size={17} />
            +1 800 555 0198
          </a>
          <Link
            href="/contact"
            onClick={() => setIsOpen(false)}
            className="mt-4 inline-flex h-12 items-center justify-center gap-2 bg-copper px-5 text-sm font-extrabold uppercase tracking-[0.14em] text-white"
          >
            Get Quote <ArrowRight size={17} />
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink px-5 py-12 text-white lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-9 md:grid-cols-[1fr_1.2fr_auto] md:items-center">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 shrink-0 place-items-center bg-copper">
            <Wrench />
          </span>
          <span>
            <span className="block font-display text-2xl font-bold">Valla</span>
            <span className="text-sm text-white/55">Premium deck and fence builder theme demo.</span>
          </span>
        </div>
        <nav className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-bold uppercase tracking-[0.16em] text-white/65">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-copper">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex gap-3">
          {[Facebook, Instagram, Twitter].map((Icon, index) => (
            <a
              key={index}
              href="#"
              aria-label="Social link"
              className="grid h-11 w-11 place-items-center border border-white/20 text-white/70 transition hover:border-copper hover:bg-copper hover:text-white"
            >
              <Icon size={18} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
