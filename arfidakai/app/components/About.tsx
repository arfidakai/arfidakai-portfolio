import { portfolioData } from '@/data/portfolio-data';

export const About = () => {
  const { about } = portfolioData;

  return (
    <section id="about" className="editorial-section">
      <div className="editorial-container">
        <div className="editorial-heading">
          <p className="section-index">01 / {about.label}</p>
          <h2 className="section-title">{about.title}</h2>
        </div>

        <div className="grid gap-12 border-b border-[#141414]/20 pb-12 md:grid-cols-[minmax(0,1.3fr)_minmax(240px,0.7fr)] md:gap-20">
          <div className="max-w-3xl space-y-5 text-base leading-7 text-[#45433F] sm:text-lg sm:leading-8">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div>
            <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.14em] text-[#B3431F]">
              How I work
            </h3>
            <ul className="divide-y divide-[#141414]/15 border-y border-[#141414]/15">
              {[
                'End-to-end feature ownership',
                'Business and stakeholder alignment',
                'AI-assisted daily development',
                'Remote and async collaboration',
              ].map((item) => (
                <li key={item} className="py-3 text-sm text-[#45433F]">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="grid grid-cols-1 divide-y divide-[#141414]/20 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {about.stats.map((stat, index) => (
            <div key={stat.label} className="flex items-start gap-4 py-5 sm:px-5 sm:first:pl-0">
              <span className="pt-1 font-mono text-[10px] text-[#B3431F]">0{index + 1}</span>
              <div>
                <p className="font-display text-4xl leading-none text-[#141414]">{stat.value}</p>
                <p className="mt-2 max-w-[18ch] text-sm leading-5 text-[#65615B]">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
