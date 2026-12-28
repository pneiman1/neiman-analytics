"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

// Absolute paths ("/#work", not "#work") so the home-page anchors still work
// from the Platforms and Industries pages.
const LINKS = [
  { href: "/platforms", label: "Platforms" },
  { href: "/industries", label: "Industries" },
  { href: "/#work", label: "Work" },
  { href: "/#demos", label: "Demos" },
  { href: "/#capabilities", label: "Capabilities" },
  { href: "/#about", label: "About" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        // Opaque enough to stand on its own where backdrop-filter is
        // unsupported, so scrolled content never bleeds through the bar.
        scrolled && "border-b border-line bg-black/80 backdrop-blur-xl",
      )}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link
          href="/"
          className="text-wordmark font-display text-sm font-extrabold tracking-[0.18em]"
        >
          NEIMANANALYTICS
        </Link>

        <div className="hidden items-center gap-5 md:flex lg:gap-8">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-muted transition-colors duration-200 hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
          <Link href="/#contact" className="btn btn-secondary !px-5 !py-2">
            Get in touch
          </Link>
        </div>

        <div className="flex items-center gap-4 md:hidden">
          <Link href="/platforms" className="text-sm text-muted hover:text-foreground">
            Platforms
          </Link>
          <Link href="/industries" className="text-sm text-muted hover:text-foreground">
            Industries
          </Link>
          <Link href="/#contact" className="btn btn-secondary hidden !px-4 !py-2 sm:inline-flex">
            Contact
          </Link>
        </div>
      </nav>
    </header>
  );
}
