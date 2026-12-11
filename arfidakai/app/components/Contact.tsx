import React from 'react';
import { motion } from 'motion/react';
import { Download, Github, Linkedin, Mail } from 'lucide-react';
import { portfolioData } from '@/data/portfolio-data';

const socialIconMap: Record<string, React.ReactNode> = {
  LinkedIn: <Linkedin className="w-5 h-5" />,
  GitHub: <Github className="w-5 h-5" />,
};

export const Contact = () => {
  const { contact } = portfolioData;

  return (
    <section id="contact" className="py-24 px-6 sm:px-8 md:py-32 md:px-24 bg-[#0A0C14] relative overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 text-[10px] font-bold tracking-[0.2em] uppercase rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              {contact.label}
            </div>
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 leading-tight">
              {contact.title}
            </h2>
            <p className="text-stone-200 text-lg font-light max-w-xl leading-relaxed">
              {contact.description}
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-[1px] rounded-[2.5rem] bg-gradient-to-br from-indigo-500/50 via-purple-500/20 to-transparent shadow-2xl"
          >
            <div className="bg-[#161924] p-7 sm:p-10 md:p-12 rounded-[2.45rem] shadow-inner">
              <h3 className="text-2xl font-bold text-white">Let&apos;s connect</h3>
              <p className="mt-3 text-stone-300 leading-relaxed">
                For role inquiries, send me an email or connect with me below.
              </p>
              <div className="mt-7 flex flex-col gap-3">
                <a
                  href={`mailto:${contact.email}`}
                  className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-5 py-3 font-semibold text-white transition hover:brightness-110"
                >
                  <Mail className="h-4 w-4" /> Email Me
                </a>
                <a
                  href="/cv.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/15 px-5 py-3 font-semibold text-white transition hover:bg-white/5"
                >
                  <Download className="h-4 w-4" /> Download CV
                </a>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                {contact.socials.map((social) => (
                  <a
                    key={social.platform}
                    href={social.url}
                    aria-label={social.platform}
                    className="flex min-h-12 items-center gap-2 rounded-xl border border-white/10 px-4 py-2 text-sm font-medium text-stone-200 transition hover:border-white/30 hover:bg-white/5"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {socialIconMap[social.platform]}
                    {social.platform}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
