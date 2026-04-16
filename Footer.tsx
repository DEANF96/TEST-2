"use client";

import Link from "next/link";

const mainLinks = [
  { href: "#", label: "הדאנג'ן" },
  { href: "#events", label: "אירועים" },
  { href: "#about", label: "נהלי המועדון" },
  { href: "#media", label: "תקשורת" },
  { href: "#gallery", label: "גלריות" },
  { href: "#shop", label: "חנות" },
  { href: "#guides", label: "מדריכים" },
  { href: "#contact", label: "צור קשר" },
];

const secondaryLinks = [
  { href: "#", label: "אודות" },
  { href: "#", label: "תקנון האתר" },
  { href: "#", label: "מדיניות פרטיות" },
  { href: "#", label: "הצהרת נגישות" },
];

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0b] border-t border-primary pt-16 pb-8">
      <div className="container mx-auto px-4">
        {/* Logo */}
        <div className="text-center mb-12">
          <Link href="/" className="inline-block">
            <span className="font-script text-6xl text-primary red-glow">
              Dungeon
            </span>
          </Link>
        </div>

        {/* Main Navigation */}
        <nav className="flex flex-wrap justify-center gap-6 md:gap-8 mb-8">
          {mainLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-gray-400 hover:text-primary transition-colors text-sm"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Divider */}
        <div className="w-full h-px bg-gray-800 my-8" />

        {/* Secondary Navigation */}
        <nav className="flex flex-wrap justify-center gap-4 md:gap-6 mb-8">
          {secondaryLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-gray-500 hover:text-gray-400 transition-colors text-xs"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Copyright */}
        <p className="text-center text-gray-600 text-sm">
          כל הזכויות שמורות למועדון הדאנג'ן
        </p>
      </div>
    </footer>
  );
}
