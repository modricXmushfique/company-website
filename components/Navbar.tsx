"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NAV = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // close mobile menu on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname?.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-black/[.08] bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        {/* Logo / Brand */}
        <Link href="/" className="text-lg font-semibold tracking-tight">
          BDFY IT
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-2 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={
                "rounded-full px-4 py-2 text-sm font-medium transition-colors " +
                (isActive(item.href)
                  ? "bg-black text-white"
                  : "text-zinc-800 hover:bg-black/[.04]")
              }
            >
              {item.name}
            </Link>
          ))}
          <Link
            href="/contact"
            className="ml-2 inline-flex rounded-full bg-black px-4 py-2 text-sm font-medium text-white"
          >
            Get a Quote
          </Link>
        </nav>

        {/* Mobile button */}
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-xl border border-black/[.12] bg-white px-3 py-2 text-sm font-medium md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-black/[.08] bg-white md:hidden">
          <div className="mx-auto max-w-6xl px-5 py-3">
            <div className="flex flex-col gap-2">
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={
                    "rounded-xl px-4 py-3 text-sm font-medium " +
                    (isActive(item.href)
                      ? "bg-black text-white"
                      : "text-zinc-800 hover:bg-black/[.04]")
                  }
                >
                  {item.name}
                </Link>
              ))}

              <Link
                href="/contact"
                className="mt-1 inline-flex justify-center rounded-xl bg-black px-4 py-3 text-sm font-medium text-white"
              >
                Get a Quote
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
