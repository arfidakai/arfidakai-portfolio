'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { portfolioData } from '@/data/portfolio-data';

export const Navbar = () => {
  const { personal, navigation } = portfolioData;
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 bg-[#0F111A]/60 backdrop-blur-xl border-b border-white/5"
    >
      <div className="flex items-center justify-between gap-3 px-5 py-4 sm:px-8 sm:py-6 md:px-24">
        <div className="min-w-0 text-sm sm:text-base font-bold tracking-tight text-white flex items-center gap-2">
          <div className="w-8 h-8 shrink-0 rounded-lg bg-gradient-to-tr from-indigo-500 to-purple-400 flex items-center justify-center text-xs">
            {personal.name.charAt(0)}
          </div>
          <span className="truncate">{personal.name}<span className="text-indigo-400">.</span></span>
        </div>
        <div className="hidden md:flex space-x-12">
          {navigation.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-sm font-medium transition-colors hover:text-indigo-300 text-stone-300"
            >
              {item.name}
            </a>
          ))}
        </div>
        <a
          href="#contact"
          className="hidden md:block px-6 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-white hover:bg-white/10 transition-all"
        >
          Hire Me
        </a>
        <button
          className="md:hidden flex min-h-12 min-w-12 items-center justify-center rounded-xl text-white hover:bg-white/10"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Toggle menu"
          aria-expanded={isOpen}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden border-t border-white/5"
          >
            <div className="flex flex-col px-8 py-6 gap-6">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="flex min-h-11 items-center text-sm font-medium transition-colors hover:text-indigo-300 text-stone-200"
                >
                  {item.name}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="px-6 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-white hover:bg-white/10 transition-all text-center"
              >
                Hire Me
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};
