import { portfolioData } from '@/data/portfolio-data';

export const Contact = () => {
  const { contact } = portfolioData;

  return (
    <section id="contact" className="editorial-section border-t border-[#141414]/35">
      <div className="editorial-container">
        <div className="editorial-heading">
          <p className="section-index">05 / {contact.label}</p>
          <div>
            <h2 className="section-title">{contact.title}</h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-[#45433F] sm:text-lg sm:leading-8">
              {contact.description}
            </p>
          </div>
        </div>

        <div className="border-y border-[#141414]/20 py-8 sm:py-12">
          <a
            href={`mailto:${contact.email}`}
            className="editorial-link break-all font-display text-[clamp(2.4rem,8vw,6.5rem)] leading-none tracking-[-0.04em] text-[#141414]"
          >
            {contact.email}
          </a>
          <p className="mt-5 text-sm leading-6 text-[#65615B]">
            For role inquiries, send me an email or connect with me below.
          </p>
        </div>

        <div className="flex flex-wrap gap-x-7 gap-y-4 pt-6 font-mono text-xs uppercase tracking-wide">
          <a
            href="/cv.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link inline-flex min-h-11 items-center text-[#141414]"
          >
            Download CV ↗
          </a>
          {contact.socials.map((social) => (
            <a
              key={social.platform}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link inline-flex min-h-11 items-center text-[#141414]"
            >
              {social.platform} ↗
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
