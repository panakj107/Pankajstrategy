import Link from "next/link";
import { Container } from "./Container";
import { nav, person } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <Container className="flex flex-col gap-10 py-16 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <p className="font-serif text-2xl text-ink">{person.name}</p>
          <p className="mt-2 text-sm text-ink-soft">
            {person.role} · {person.location}
          </p>
          <div className="mt-6 flex flex-col gap-1 font-mono text-[13px] uppercase tracking-[0.1em]">
            <a href={`mailto:${person.email}`} className="text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink">
              {person.email}
            </a>
            <a
              href={person.linkedin}
              target="_blank"
              rel="noreferrer"
              className="text-ink-soft hover:text-ink"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>

        <nav className="flex gap-10">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-mono text-[13px] uppercase tracking-[0.14em] text-ink-soft hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </Container>
      <Container className="flex flex-col gap-2 border-t border-line py-6 text-xs text-ink-faint md:flex-row md:items-center md:justify-between">
        <span>© {new Date().getFullYear()} {person.name}. All rights reserved.</span>
        <span>Design leadership · Experience strategy · Agentic AI</span>
      </Container>
    </footer>
  );
}
