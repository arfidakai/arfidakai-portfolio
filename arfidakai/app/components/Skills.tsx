'use client';

import { motion } from 'motion/react';
import { Code, Database, Plug, Server, Wrench } from 'lucide-react';
import { portfolioData } from '@/data/portfolio-data';

const iconMap = {
  Code: <Code className="w-6 h-6" />,
  Database: <Database className="w-6 h-6" />,
  Plug: <Plug className="w-6 h-6" />,
  Server: <Server className="w-6 h-6" />,
  Wrench: <Wrench className="w-6 h-6" />,
};

export const Skills = () => {
  const skills = portfolioData.skills.map(cat => ({
    ...cat,
    icon: iconMap[cat.icon as keyof typeof iconMap]
  }));

  return (
    <section id="skills" className="py-24 px-6 sm:px-8 md:py-32 md:px-24 bg-[#0A0C14]">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 text-[10px] font-bold tracking-[0.2em] uppercase rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              Technical Skills
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Skills</h2>
            <p className="text-stone-300 text-lg font-light leading-relaxed">
              A full-stack toolkit for building and shipping production web applications.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, idx) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-[#161924] p-7 sm:p-8 rounded-[2rem] border border-white/5 relative group overflow-hidden"
            >
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${skill.color} flex items-center justify-center text-white mb-8 shadow-lg shadow-indigo-500/20`}>
                {skill.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-6">{skill.name}</h3>
              <ul className="flex flex-wrap gap-2">
                {skill.items.map((item) => (
                  <li key={item} className="text-sm font-medium text-stone-200 px-3 py-2 rounded-lg bg-white/5 border border-white/10">
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
