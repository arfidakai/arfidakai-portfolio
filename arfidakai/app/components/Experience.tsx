import { portfolioData } from '@/data/portfolio-data';

export const Experience = () => (
  <section id="experience" className="editorial-section">
    <div className="editorial-container">
      <div className="editorial-heading">
        <p className="section-index">02 / Experience</p>
        <div>
          <h2 className="section-title">Production work, end to end.</h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-[#45433F] sm:text-lg sm:leading-8">
            Building and maintaining public platforms, internal tools, and content systems with product and operational teams.
          </p>
        </div>
      </div>

      <div className="border-t border-[#141414]/35">
        {portfolioData.experience.map((role) => (
          <article
            key={`${role.company}-${role.role}`}
            className="grid gap-5 border-b border-[#141414]/20 py-8 md:grid-cols-[minmax(150px,0.35fr)_minmax(0,1.65fr)] md:gap-12 md:py-10"
          >
            <div className="font-mono text-xs leading-6 text-[#65615B]">
              <p>{role.period}</p>
              {role.arrangement && <p>{role.arrangement}</p>}
            </div>
            <div>
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-3">
                <h3 className="font-display text-3xl leading-tight text-[#141414]">{role.role}</h3>
                <p className="font-mono text-xs uppercase tracking-wide text-[#B3431F]">
                  {role.company}
                </p>
              </div>
              <ul className="mt-5 max-w-3xl space-y-3">
                {role.responsibilities.map((responsibility) => (
                  <li
                    key={responsibility}
                    className="grid grid-cols-[12px_minmax(0,1fr)] gap-3 text-sm leading-6 text-[#45433F] sm:text-base"
                  >
                    <span aria-hidden="true" className="font-mono text-[#B3431F]">—</span>
                    <span>{responsibility}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
      <p className="mt-5 font-mono text-[11px] leading-5 text-[#65615B]">
        Private codebases. Happy to walk through the work in an interview.
      </p>
    </div>
  </section>
);
