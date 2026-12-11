'use client';

import React from 'react';

export const Footer = () => {
  return (
    <footer className="py-12 px-6 sm:px-8 md:px-24 bg-[#0A0C14] border-t border-white/5">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col items-center md:items-start gap-3">
          <div className="text-xl font-bold text-white">
            Arfida Nuha Pinata<span className="text-indigo-500">.</span>
          </div>
          <p className="text-stone-300 text-sm font-light text-center md:text-left">
            Remote · Indonesia (GMT+7)
          </p>
        </div>
        
        <div className="flex flex-col items-center md:items-end gap-6">
          <div className="flex flex-wrap justify-center gap-6 sm:gap-10">
            <a href="/cv.pdf" target="_blank" rel="noopener noreferrer" className="text-sm font-bold text-stone-300 hover:text-white transition-colors uppercase tracking-widest">Resume</a>
          </div>
          <p className="text-stone-400 text-xs">© {new Date().getFullYear()} Arfida Nuha Pinata</p>
        </div>
      </div>
    </footer>
  );
};
