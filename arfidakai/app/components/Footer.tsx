export const Footer = () => (
  <footer className="border-t border-[#141414]/35 px-6 py-7 sm:px-8 md:px-12 lg:px-16">
    <div className="mx-auto flex max-w-7xl flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="font-display text-2xl text-[#141414]">Arfida Nuha Pinata</p>
        <p className="mt-1 font-mono text-[10px] uppercase tracking-wide text-[#65615B]">
          Remote · Indonesia (GMT+7)
        </p>
      </div>
      <div className="flex flex-col gap-3 sm:items-end">
        <a
          href="/cv.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="editorial-link inline-flex min-h-11 w-fit items-center font-mono text-xs uppercase tracking-wide text-[#141414]"
        >
          Resume ↗
        </a>
        <p className="font-mono text-[10px] uppercase tracking-wide text-[#65615B]">
          Last updated Dec 2026 · © {new Date().getFullYear()} Arfida Nuha Pinata
        </p>
      </div>
    </div>
  </footer>
);
