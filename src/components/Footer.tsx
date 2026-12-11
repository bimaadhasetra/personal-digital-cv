"use client";

import { ArrowUp } from "lucide-react";
import { navLinks, personal } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-ink-line">
      <div className="mx-auto max-w-content px-6 py-10 md:px-10">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="text-center md:text-left">
            <p className="font-display text-sm font-semibold text-paper">
              {personal.shortName}
            </p>
            <p className="mt-2 font-mono text-[11px] text-muted">
              © {new Date().getFullYear()} {personal.fullName} — {personal.location}
            </p>
          </div>

          <nav aria-label="Navigasi footer">
            <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-xs text-muted transition-colors hover:text-accent"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a
            href="#beranda"
            aria-label="Kembali ke atas"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-ink-line text-muted transition-all duration-300 hover:border-accent hover:text-accent"
          >
            <ArrowUp size={17} />
          </a>
        </div>
      </div>
    </footer>
  );
}
