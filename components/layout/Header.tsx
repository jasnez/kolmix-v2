"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { href: "/proizvodi", label: "Proizvodi" },
    { href: "/brendovi", label: "Brendovi" },
    { href: "/o-nama", label: "O nama" },
    { href: "/recepti", label: "Recepti" },
    { href: "/kontakt", label: "Kontakt" },
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-kolmix-dark shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16 md:h-20">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/images/logo-kolmix.png"
            alt="KolMix – početna"
            width={120}
            height={40}
            className="h-10 w-auto"
          />
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-kolmix-light/90 hover:text-kolmix-secondary transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <span className="text-xs text-kolmix-light/60 uppercase tracking-wider">
            BA
          </span>
          <Link
            href="/kontakt"
            className="px-4 py-2 rounded-lg bg-kolmix-primary text-white text-sm font-semibold hover:bg-kolmix-primary/90 transition-colors"
          >
            Kontakt
          </Link>
        </div>
      </div>
    </header>
  );
}
