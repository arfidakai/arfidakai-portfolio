'use client';

import { motion } from 'motion/react';
import { portfolioData } from '@/data/portfolio-data';

export const About = () => {
  const { about } = portfolioData;
  
  return (
    <section id="about" className="py-24 px-6 sm:px-8 md:py-32 md:px-24 bg-[#0F111A] relative overflow-hidden">
      <div className="absolute left-0 top-0 w-1 h-32 bg-gradient-to-b from-indigo-500 to-transparent"></div>
      
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-indigo-400 font-bold tracking-widest uppercase text-xs mb-4 block">{about.label}</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 leading-tight">
              {about.title}
            </h2>
            <div className="space-y-5 text-stone-300 text-lg leading-relaxed font-light">
              {about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-10">
              {about.stats.map((stat) => (
                <div key={stat.label} className="border-l-2 border-indigo-500/60 pl-4">
                  <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
                  <div className="text-sm leading-relaxed text-stone-300">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="rounded-[2.5rem] bg-gradient-to-br from-indigo-600/20 to-purple-600/10 p-1">
              <div className="rounded-[2.45rem] bg-[#161924] border border-white/5 p-7 sm:p-10">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-300 mb-6">How I work</p>
                <div className="space-y-4">
                  {["End-to-end feature ownership", "Business and stakeholder alignment", "AI-assisted daily development", "Remote and async collaboration"].map((item) => (
                    <div key={item} className="flex items-center gap-4 rounded-2xl bg-white/5 border border-white/10 px-5 py-4">
                      <span className="w-2 h-2 rounded-full bg-indigo-400 shrink-0" />
                      <span className="text-sm sm:text-base font-medium text-stone-200">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
