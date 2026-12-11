'use client';

import { motion } from 'motion/react';
import { portfolioData } from '@/data/portfolio-data';

export const Experience = () => (
  <section id="experience" className="py-24 px-6 sm:px-8 md:py-32 md:px-24 bg-[#0A0C14]">
    <div className="max-w-6xl mx-auto">
      <div className="max-w-2xl mb-14">
        <span className="text-indigo-300 font-bold tracking-widest uppercase text-xs mb-4 block">Experience</span>
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-5">Production work, end to end.</h2>
        <p className="text-stone-300 text-lg font-light leading-relaxed">
          Building and maintaining public platforms, internal tools, and content systems with product and operational teams.
        </p>
      </div>

      <div className="space-y-6">
        {portfolioData.experience.map((role, index) => (
          <motion.article
            key={`${role.company}-${role.role}`}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="rounded-[2rem] border border-white/10 bg-[#161924] p-6 sm:p-9"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h3 className="text-2xl font-bold text-white">{role.role}</h3>
                <p className="mt-1 text-lg text-indigo-300">{role.company}</p>
              </div>
              <p className="text-sm font-medium text-stone-200 sm:text-right">
                {role.period}
                {role.arrangement && <span className="block text-stone-300">{role.arrangement}</span>}
              </p>
            </div>
            <ul className="mt-7 space-y-3">
              {role.responsibilities.map((responsibility) => (
                <li key={responsibility} className="flex gap-3 text-stone-200 leading-relaxed">
                  <span className="mt-2 w-1.5 h-1.5 shrink-0 rounded-full bg-indigo-400" />
                  <span>{responsibility}</span>
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
      <p className="mt-6 text-sm text-stone-300">
        Private codebases. Happy to walk through the work in an interview.
      </p>
    </div>
  </section>
);
