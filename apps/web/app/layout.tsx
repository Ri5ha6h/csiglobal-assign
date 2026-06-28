import type { Metadata } from "next";
import Link from "next/link";
import { ReactNode } from "react";

import "./globals.css";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: "CSI Global Housing Portal",
  description: "Estimator and market analysis portal for the housing assignment."
};

const navItems = [
  { href: "/", label: "Overview" },
  { href: "/estimator", label: "Estimator" },
  { href: "/market", label: "Market" }
];

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <a className="skip-link" href="#main-content">
            Skip to content
          </a>
          <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-5 py-6 sm:px-8">
            <header className="mb-8 flex flex-col gap-5 rounded-[2rem] border border-ink/10 bg-paper/70 p-5 shadow-soft backdrop-blur md:flex-row md:items-center md:justify-between">
              <Link className="group" href="/" aria-label="CSI Global Housing Portal home">
                <p className="text-xs font-bold uppercase tracking-[0.32em] text-moss">CSI Global</p>
                <p className="font-display text-3xl italic tracking-tight text-ink">Housing Intelligence</p>
              </Link>
              <nav aria-label="Primary navigation">
                <ul className="flex flex-wrap gap-2">
                  {navItems.map((item) => (
                    <li key={item.href}>
                      <Link
                        className="rounded-full border border-ink/10 bg-white/50 px-4 py-2 text-sm font-bold transition hover:border-moss hover:bg-moss hover:text-white focus:outline-none focus:ring-4 focus:ring-moss/20"
                        href={item.href}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </header>
            <main id="main-content" className="flex-1">
              {children}
            </main>
          </div>
        </Providers>
      </body>
    </html>
  );
}
