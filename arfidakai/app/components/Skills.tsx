import { portfolioData } from '@/data/portfolio-data';

export const Skills = () => (
  <section id="skills" className="editorial-section">
    <div className="editorial-container">
      <div className="editorial-heading">
        <p className="section-index">03 / Skills</p>
        <div>
          <h2 className="section-title">Skills</h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-[#45433F] sm:text-lg sm:leading-8">
            A full-stack toolkit for building and shipping production web applications.
          </p>
        </div>
      </div>

      <dl className="border-t border-[#141414]/35">
        {portfolioData.skills.map((category, index) => (
          <div
            key={category.name}
            className="grid gap-3 border-b border-[#141414]/20 py-5 sm:grid-cols-[40px_minmax(150px,0.65fr)_minmax(0,1.35fr)] sm:items-baseline sm:gap-5"
          >
            <span className="font-mono text-[10px] text-[#B3431F]">0{index + 1}</span>
            <dt className="font-display text-2xl text-[#141414]">{category.name}</dt>
            <dd className="font-mono text-xs leading-6 text-[#45433F] sm:text-sm">
              {category.items.join(' / ')}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);
