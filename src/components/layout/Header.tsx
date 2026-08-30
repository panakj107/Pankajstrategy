"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Container } from "./Container";
import { nav, person } from "@/content/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/90 backdrop-blur-sm">
      <Container className="flex h-[72px] items-center justify-between">
        <Link
          href="/"
          className="font-mono text-sm uppercase tracking-[0.2em] text-ink"
          onClick={() => setOpen(false)}
        >
          Pankaj Kumar
        </Link>

        <nav className="hidden items-center gap-9 md:flex">
          {nav.map((item) => {
            const active = pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`font-mono text-[13px] uppercase tracking-[0.14em] transition-colors ${
                  active ? "text-ink" : "text-ink-soft hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <a
            href={`mailto:${person.email}`}
            className="border border-ink px-4 py-2 font-mono text-[13px] uppercase tracking-[0.14em] text-ink transition-colors hover:bg-ink hover:text-paper"
          >
            Get in touch
          </a>
        </nav>

        <button
          type="button"
          aria-expanded={open}
          aria-label="Toggle menu"
          className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          <span
            className={`h-px w-6 bg-ink transition-transform ${open ? "translate-y-[3.5px] rotate-45" : ""}`}
          />
          <span
            className={`h-px w-6 bg-ink transition-transform ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`}
          />
        </button>
      </Container>

      {open && (
        <div className="border-t border-line bg-paper md:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-3 font-mono text-[13px] uppercase tracking-[0.14em] text-ink-soft"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={`mailto:${person.email}`}
              onClick={() => setOpen(false)}
              className="py-3 font-mono text-[13px] uppercase tracking-[0.14em] text-ink"
            >
              Get in touch
            </a>
          </Container>
        </div>
      )}
    </header>
  );
}
