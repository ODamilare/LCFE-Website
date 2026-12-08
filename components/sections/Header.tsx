
"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";

import Container from "../ui/Container";
import Button from "../ui/Button";
import { nav } from "@/lib/data";



export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link
      href="/"
      aria-label="LCFE home"
      className="flex shrink-0 items-center"
    >
   <Image
  src="/assets/logo1.png"
  alt="Lagos Commodities and Futures Exchange"
  width={190}
  height={60}
  priority
  className="h-15 w-auto object-contain"
/>
    </Link>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-forest-950/10 bg-white/95 backdrop-blur-xl">

      {/* Top information bar */}
      <div className="hidden bg-forest-950 text-white sm:block">
        <Container className="flex items-center justify-between py-2">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-harvest" />
            <span className="text-[11px] font-medium tracking-wide text-white/75">
              Licensed and regulated by the Securities and Exchange Commission (SEC)
            </span>
          </div>

          <div className="flex items-center gap-6 text-[11px] font-medium text-white/65">
            <Link
              href="/contact"
              className="transition hover:text-harvest"
            >
              Support
            </Link>

            <Link
              href="/insights"
              className="transition hover:text-harvest"
            >
              Weekly Bulletin
            </Link>
          </div>
        </Container>
      </div>

      {/* Main navigation */}
      <Container className="flex h-[82px] items-center justify-between">

        <Logo />

        {/* Desktop navigation */}
        <nav
          className="hidden items-center gap-7 lg:flex"
          aria-label="Primary navigation"
        >
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group relative py-2 text-[13px] font-semibold text-forest-950 transition-colors hover:text-forest-600"
            >
              {item.label}

              <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-harvest transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:block">
          <Button href="/membership#apply">
            Become a member
          </Button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          className="grid h-11 w-11 place-items-center rounded-md border border-forest-950/10 text-forest-950 transition hover:bg-paper lg:hidden"
        >
          {open ? (
            <X size={21} />
          ) : (
            <Menu size={21} />
          )}
        </button>
      </Container>

      {/* Mobile navigation */}
      <div
        className={`grid overflow-hidden bg-white transition-all duration-300 ease-in-out lg:hidden ${
          open
            ? "grid-rows-[1fr] border-t border-mist opacity-100"
            : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <Container className="py-4">

            <nav
              className="flex flex-col"
              aria-label="Mobile navigation"
            >
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between border-b border-mist py-4 text-sm font-medium text-forest-950 transition hover:text-harvest"
                >
                  {item.label}
                  <ChevronDown
                    size={15}
                    className="-rotate-90 text-slate2"
                  />
                </Link>
              ))}
            </nav>

            <div className="mt-5">
              <Button href="/membership#apply">
                Become a member
              </Button>
            </div>

            <div className="mt-5 flex items-center justify-between text-xs text-slate2">
              <Link href="/contact" onClick={() => setOpen(false)}>
                Support
              </Link>

              <Link href="/insights" onClick={() => setOpen(false)}>
                Weekly Bulletin
              </Link>
            </div>

          </Container>
        </div>
      </div>
    </header>
  );
}
