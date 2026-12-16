'use client';

import Image from 'next/image';
import { useState } from 'react';
import { portfolioData } from '@/data/portfolio-data';

type Project = (typeof portfolioData.projects)[number];

const ProjectScreenshot = ({ project }: { project: Project }) => {
  const [imageUnavailable, setImageUnavailable] = useState(false);

  if (imageUnavailable) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#E8E2D6] px-4 text-center font-mono text-xs tracking-wide text-[#65615B]">
        Screenshot coming soon
      </div>
    );
  }

  return (
    <Image
      src={project.image}
      alt={
        project.imageAlt
          ? project.imageAlt
          : `${project.title} project screenshot`
      }
      fill
      sizes="(max-width: 767px) 90vw, (max-width: 1023px) 40vw, 360px"
      className="object-cover"
      onError={() => setImageUnavailable(true)}
    />
  );
};

const ProjectRow = ({
  project,
  index,
}: {
  project: Project;
  index: number;
}) => (
  <article className="group grid gap-8 border-b border-[#141414]/20 py-8 transition-colors hover:border-[#B3431F] md:grid-cols-[minmax(0,1.15fr)_minmax(220px,0.85fr)] md:gap-10 md:py-10">
    <div className="flex flex-col items-start">
      <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.16em] text-[#B3431F]">
        {String(index + 1).padStart(2, '0')} / {project.category ?? (index === 0 ? 'Featured' : 'Project')}
      </p>
      <h3
        className={`font-display leading-[0.95] tracking-tight text-[#141414] transition-colors group-hover:text-[#B3431F] ${
          index === 0 ? 'text-5xl sm:text-6xl md:text-7xl' : 'text-4xl sm:text-5xl'
        }`}
      >
        {project.title}
      </h3>
      <p className="mt-2 font-mono text-xs uppercase tracking-wide text-[#65615B]">
        {project.subtitle}
      </p>

      <div className="mt-7 max-w-2xl">
        <h4 className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#B3431F]">
          Problem
        </h4>
        <p className="mt-2 text-sm leading-6 text-[#45433F] sm:text-base">
          {project.problem}
        </p>
      </div>

      <div className="mt-5">
        <h4 className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#B3431F]">
          What I built
        </h4>
        <ul className="mt-2 space-y-1">
          {project.built.map((item) => (
            <li
              key={item}
              className="grid grid-cols-[12px_minmax(0,1fr)] gap-2 text-sm leading-6 text-[#45433F] sm:text-base"
            >
              <span aria-hidden="true" className="font-mono text-[#B3431F]">—</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-5 font-mono text-[10px] uppercase leading-6 tracking-wide text-[#65615B] sm:text-xs">
        {project.stack.join(' / ')}
      </p>

      <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 font-mono text-xs uppercase tracking-wide">
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link inline-flex min-h-11 items-center text-[#141414]"
          >
            Live <span className="text-[#B3431F]">↗</span>
          </a>
        )}
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="editorial-link inline-flex min-h-11 items-center text-[#141414]"
        >
          Code <span className="text-[#B3431F]">↗</span>
        </a>
      </div>
    </div>

    <div className="relative aspect-[4/5] overflow-hidden border border-[#141414]/15 bg-[#E8E2D6] opacity-100 transition duration-500 md:aspect-[4/5] lg:scale-[0.97] lg:opacity-0 lg:group-hover:scale-100 lg:group-hover:opacity-100 lg:group-focus-within:scale-100 lg:group-focus-within:opacity-100">
      <ProjectScreenshot project={project} />
    </div>
  </article>
);

export const Projects = () => {
  const featuredProjects = portfolioData.projects.slice(0, 3);
  const moreProjects = portfolioData.projects.slice(3);

  return (
    <section id="projects" className="editorial-section">
      <div className="editorial-container">
        <div className="editorial-heading">
          <p className="section-index">04 / Selected Work</p>
          <div>
            <h2 className="section-title">Projects</h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-[#45433F] sm:text-lg sm:leading-8">
              Production-minded applications and tools built to solve specific user problems.
            </p>
          </div>
        </div>

        <div className="border-t border-[#141414]/35">
          {featuredProjects.map((project, index) => (
            <ProjectRow key={project.title} project={project} index={index} />
          ))}
        </div>

        {moreProjects.length > 0 && (
          <div className="mt-16">
            <h3 className="mb-3 font-mono text-xs uppercase tracking-[0.16em] text-[#B3431F]">
              More projects
            </h3>
            {moreProjects.map((project, index) => (
              <ProjectRow
                key={project.title}
                project={project}
                index={featuredProjects.length + index}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
