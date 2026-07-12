"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import { cn } from "@/lib/utils";

const navItems = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Palm Reading", href: "/#palm-reading" },
  { label: "Contact", href: "/booking#booking-form" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#121110]/92 backdrop-blur-xl">
      <div className="section-shell flex h-16 items-center justify-between">
        <Link
          href="/"
          className="font-mono text-sm font-bold lowercase tracking-[0.04em] text-[#e8e5df]"
          onClick={() => setOpen(false)}
        >
          rakesh kumar raghav <span className="text-[#42d990]">|</span>
        </Link>

        <nav className="hidden items-center gap-9 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "font-mono text-xs uppercase tracking-[0.22em] text-[#8d8982] transition hover:text-[#e8e5df]",
                pathname === item.href && "text-[#e8e5df]",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center border border-white/10 text-[#e8e5df] md:hidden"
          onClick={() => setOpen((value) => !value)}
          type="button"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open ? (
        <nav className="border-t border-white/10 bg-[#121110] px-5 py-5 md:hidden">
          <div className="mx-auto grid gap-3">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="border-b border-white/10 py-3 font-mono text-xs uppercase tracking-[0.18em] text-[#b8b2aa]"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
