'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { ArrowUpRight, Github } from 'lucide-react';
import { portfolioData } from '@/data/portfolio-data';

const cardClassName =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold transition-colors';

const ProjectCard = ({
  project,
  index,
}: {
  project: (typeof portfolioData.projects)[number];
  index: number;
}) => (
  <motion.article
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: (index % 2) * 0.1 }}
    className="flex h-full flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-[#161924]"
  >
    <div className="relative aspect-[16/9] overflow-hidden bg-[#0F111A]">
      <Image
        src={project.image}
        alt={`${project.title} project screenshot`}
        fill
        sizes="(max-width: 767px) 100vw, (max-width: 1152px) 50vw, 576px"
        className="object-cover"
      />
      {project.category && (
        <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-[#0A0C14]/85 px-3 py-1 text-xs font-bold uppercase tracking-wider text-indigo-200">
          {project.category}
        </span>
      )}
    </div>

    <div className="flex flex-1 flex-col p-6 sm:p-8">
      <div>
        <h3 className="text-2xl font-bold text-white">{project.title}</h3>
        <p className="mt-1 text-sm font-medium text-indigo-300">{project.subtitle}</p>
      </div>
      <div className="mt-6">
        <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-stone-300">Problem</h4>
        <p className="mt-2 text-sm leading-relaxed text-stone-200">{project.problem}</p>
      </div>
      <div className="mt-5">
        <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-stone-300">What I built</h4>
        <ul className="mt-3 space-y-2">
          {project.built.map((item) => (
            <li key={item} className="flex gap-3 text-sm leading-relaxed text-stone-200">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
      <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${project.title} technologies`}>
        {project.stack.map((technology) => (
          <li
            key={technology}
            className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-stone-200"
          >
            {technology}
          </li>
        ))}
      </ul>
      <div className="mt-auto flex flex-wrap gap-3 pt-7">
        {project.link ? (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className={`${cardClassName} border-indigo-400/40 bg-indigo-500/15 text-white hover:bg-indigo-500/30`}
          >
            Live Demo <ArrowUpRight className="h-4 w-4" />
          </a>
        ) : (
          <span
            aria-disabled="true"
            title="No public demo link provided"
            className={`${cardClassName} cursor-not-allowed border-white/10 text-stone-400`}
          >
            Live Demo
          </span>
        )}
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className={`${cardClassName} border-white/15 text-stone-100 hover:bg-white/10`}
        >
          <Github className="h-4 w-4" /> Source Code
        </a>
      </div>
    </div>
  </motion.article>
);

export const Projects = () => {
  const featuredProjects = portfolioData.projects.slice(0, 4);
  const moreProjects = portfolioData.projects.slice(4);

  return (
    <section id="projects" className="py-24 px-6 sm:px-8 md:py-32 md:px-24 bg-[#0F111A]">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-14">
          <span className="text-indigo-300 font-bold tracking-widest uppercase text-xs mb-4 block">Selected Work</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-5">Projects</h2>
          <p className="text-stone-300 text-lg font-light leading-relaxed">
            Production-minded applications and tools built to solve specific user problems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredProjects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>

        {moreProjects.length > 0 && (
          <div className="mt-20">
            <h3 className="text-2xl font-bold text-white mb-7">More projects</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {moreProjects.map((project, index) => (
                <ProjectCard key={project.title} project={project} index={index} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
