import Image from 'next/image';
import { portfolioData } from '@/data/portfolio-data';

export const Hero = () => {
  const { personal, hero } = portfolioData;

  return (
    <section className="border-b border-[#141414]/20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 py-16 sm:px-8 md:grid-cols-[minmax(0,1.5fr)_minmax(240px,0.65fr)] md:gap-16 md:px-12 md:py-24 lg:px-16">
        <div>
          <p className="mb-7 font-mono text-xs uppercase tracking-[0.16em] text-[#B3431F]">
            {hero.badge}
          </p>
          <h1 className="max-w-[13ch] font-display text-[clamp(3.75rem,8vw,8rem)] leading-[0.88] tracking-[-0.045em] text-[#141414]">
            {hero.title}
          </h1>
          <p className="mt-8 max-w-2xl text-base leading-7 text-[#45433F] sm:text-lg sm:leading-8">
            {hero.description}
          </p>
          <p className="mt-6 max-w-3xl font-mono text-[11px] leading-6 text-[#45433F] sm:text-xs">
            Based: Indonesia · GMT+7 · Status: Open to remote · Stack: React / Next.js / Node.js
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4 font-mono text-xs uppercase tracking-wide">
            <a className="editorial-link inline-flex min-h-11 items-center text-[#141414]" href="#projects">
              View Projects <span className="text-[#B3431F]">↗</span>
            </a>
            <a
              className="editorial-link inline-flex min-h-11 items-center text-[#141414]"
              href="/cv.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              Download CV <span className="text-[#B3431F]">↗</span>
            </a>
            <a className="editorial-link inline-flex min-h-11 items-center text-[#141414]" href="#contact">
              Contact Me <span className="text-[#B3431F]">↗</span>
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[340px] md:mx-0 md:mt-16">
          <div className="absolute -right-3 -top-3 h-12 w-12 bg-[#B3431F]" />
          <div className="relative aspect-[4/5] overflow-hidden border border-[#141414]/20 bg-[#E8E2D6]">
            <Image
              src="/fotohero.jpeg"
              alt={`Portrait of ${personal.name}`}
              fill
              priority
              sizes="(max-width: 767px) 80vw, 340px"
              className="object-cover grayscale transition duration-500 hover:grayscale-0"
            />
          </div>
          <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.15em] text-[#65615B]">
            Arfida Nuha Pinata / Full-stack developer
          </p>
        </div>
      </div>
    </section>
  );
};
