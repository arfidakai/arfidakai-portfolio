'use client';

import { useState } from 'react';
import { portfolioData } from '@/data/portfolio-data';

export const Navbar = () => {
  const { personal, navigation } = portfolioData;
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#141414]/20 bg-[#F4F1EA]">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 px-6 py-4 sm:px-8 md:flex-nowrap md:px-12 lg:px-16"
      >
        <div className="flex min-h-11 items-center gap-3 text-sm font-semibold tracking-tight text-[#141414]">
          <span className="flex h-8 w-8 items-center justify-center bg-[#B3431F] font-display text-sm text-[#F4F1EA]">
            AP
          </span>
          <span>{personal.name}</span>
        </div>

        <div className="hidden items-center gap-7 md:flex">
          {navigation.map((item, index) => (
            <a
              key={item.name}
              href={item.href}
              className="editorial-link flex min-h-11 items-center font-mono text-[11px] uppercase tracking-wide text-[#45433F]"
            >
              <span className="mr-1 text-[#B3431F]">0{index + 1}</span> {item.name}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="editorial-link hidden min-h-11 items-center font-mono text-xs uppercase tracking-wide text-[#141414] lg:inline-flex"
        >
          Hire Me ↗
        </a>

        <button
          type="button"
          className="flex min-h-11 min-w-14 items-center justify-center font-mono text-xs uppercase tracking-wider text-[#141414] md:hidden"
          onClick={() => setIsOpen((open) => !open)}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
        >
          {isOpen ? 'Close −' : 'Menu +'}
        </button>

        {isOpen && (
          <div className="grid w-full grid-cols-1 border-t border-[#141414]/20 py-3 md:hidden">
            {navigation.map((item, index) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="flex min-h-11 items-center font-mono text-xs uppercase tracking-wide text-[#141414]"
              >
                <span className="mr-3 text-[#B3431F]">0{index + 1}</span>
                {item.name}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="editorial-link mt-2 inline-flex min-h-11 items-center font-mono text-xs uppercase tracking-wide text-[#141414]"
            >
              Hire Me ↗
            </a>
          </div>
        )}
      </nav>
    </header>
  );
};
