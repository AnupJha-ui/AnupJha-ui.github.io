import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import {
  PORTFOLIO_CONFIG,
  type PortfolioProject,
  type ProjectCategory,
} from '../data/portfolioConfig';
import ProjectBlueprintVisual from './ProjectBlueprintVisual';

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Automation & Mechatronics',
  'Embedded Systems',
  'Python & ML',
];

export const ProjectsSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(
    null
  );

  const projects = PORTFOLIO_CONFIG.projects;
  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="relative w-full border-t border-white/10 bg-[#0C0C0C]"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-24 md:py-36">
        {/* Section Header & Filter Controls */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 md:mb-16"
        >
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-sm font-medium text-[#7C8794] tracking-wider uppercase">
              <span className="tabular-nums">03</span>
              <span aria-hidden="true">—</span>
              <span>Selected Projects</span>
            </div>
            <h2 className="section-heading-gradient text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight text-balance">
              Academic prototypes, concepts &amp; builds.
            </h2>
          </div>

          {/* Functional Category Filter Tabs */}
          <div
            role="group"
            aria-label="Filter projects by engineering category"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#141619] border border-white/10 self-start lg:self-auto"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium uppercase tracking-wider transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#BBCCD7] ${
                    active
                      ? 'bg-[#D7E2EA] text-[#0C0C0C]'
                      : 'text-[#D7E2EA]/70 hover:text-[#D7E2EA]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
          {filteredProjects.map((project, idx) => {
            const isFeaturedWide =
              filteredProjects.length % 2 === 1 && idx === 0;

            return (
              <motion.article
                key={project.id}
                layout={!prefersReducedMotion}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`group border border-white/10 bg-[#111316] flex flex-col justify-between transition-colors duration-200 hover:border-[#BBCCD7]/40 ${
                  isFeaturedWide ? 'md:col-span-2' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className={`text-left w-full flex-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BBCCD7] ${
                    isFeaturedWide
                      ? 'grid grid-cols-1 md:grid-cols-12'
                      : 'flex flex-col'
                  }`}
                >
                  {/* Project Schematic Visual */}
                  <div
                    className={`relative overflow-hidden bg-[#14171C] ${
                      isFeaturedWide
                        ? 'md:col-span-6 aspect-[4/3] md:aspect-auto md:min-h-[300px]'
                        : 'w-full aspect-[4/3]'
                    }`}
                  >
                    <ProjectBlueprintVisual
                      kind={project.visualKind}
                      label={project.visualLabel}
                      compact={!isFeaturedWide}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0C0C0C]/80 via-transparent to-transparent"
                    />
                    <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-2 text-[11px] uppercase tracking-widest text-[#D7E2EA]/90">
                      <span>{project.category}</span>
                      <span className="text-[#BBCCD7]">{project.status}</span>
                    </div>
                  </div>

                  {/* Project Body */}
                  <div
                    className={`p-6 md:p-8 flex-1 flex flex-col justify-between gap-6 ${
                      isFeaturedWide ? 'md:col-span-6 md:p-10' : ''
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#7C8794]">
                        <span>{project.stack.slice(0, 4).join(' · ')}</span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-semibold text-[#D7E2EA] group-hover:text-white transition-colors duration-200 flex items-start justify-between gap-4">
                        <span>{project.title}</span>
                        <ArrowUpRight
                          className="w-5 h-5 shrink-0 text-[#7C8794] group-hover:text-[#BBCCD7] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200 mt-1"
                          aria-hidden="true"
                        />
                      </h3>

                      <p className="text-sm md:text-base font-light text-[#D7E2EA]/75 leading-relaxed">
                        {project.summary}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs uppercase tracking-widest text-[#BBCCD7]/80">
                      <span>Inspect Architecture</span>
                      <span className="text-[#7C8794]">{project.status}</span>
                    </div>
                  </div>
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Project Technical Overview Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-black/85 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, y: 18, scale: 0.98 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 12, scale: 0.98 }
              }
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#111316] border border-white/15 text-[#D7E2EA]"
            >
              {/* Top Bar */}
              <div className="sticky top-0 z-20 flex items-center justify-between px-6 py-4 bg-[#111316]/95 border-b border-white/10 backdrop-blur-md">
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#7C8794]">
                  <span>{selectedProject.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#BBCCD7]">{selectedProject.status}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="w-9 h-9 flex items-center justify-center border border-white/15 hover:bg-[#D7E2EA] hover:text-[#0C0C0C] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BBCCD7]"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {/* Schematic Visual */}
              <div className="relative w-full aspect-[16/9] max-h-[340px] bg-[#0C0C0C] overflow-hidden border-b border-white/10">
                <ProjectBlueprintVisual
                  kind={selectedProject.visualKind}
                  label={selectedProject.visualLabel}
                />
              </div>

              {/* Content */}
              <div className="p-6 sm:p-8 md:p-10 space-y-8">
                <div className="space-y-3">
                  <h3
                    id="project-modal-title"
                    className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white"
                  >
                    {selectedProject.title}
                  </h3>
                  <p className="text-base font-light text-[#D7E2EA]/80 leading-relaxed">
                    {selectedProject.summary}
                  </p>
                </div>

                {/* Key Highlights */}
                <div className="grid grid-cols-2 sm:grid-cols-4 border-y border-white/10">
                  {selectedProject.highlights.map((item) => (
                    <div
                      key={item.label}
                      className="py-4 pr-4 border-b sm:border-b-0 sm:border-r last:border-r-0 border-white/10 sm:pl-4 first:pl-0"
                    >
                      <div className="text-xs uppercase tracking-wider text-[#7C8794]">
                        {item.label}
                      </div>
                      <div className="text-base sm:text-lg font-semibold text-[#BBCCD7] mt-1">
                        {item.value}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <h4 className="text-xs uppercase tracking-widest text-[#7C8794]">
                      Problem &amp; Context
                    </h4>
                    <p className="text-sm md:text-base font-light text-[#D7E2EA]/80 leading-relaxed">
                      {selectedProject.context}
                    </p>
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-xs uppercase tracking-widest text-[#7C8794]">
                      Implementation &amp; Design
                    </h4>
                    <p className="text-sm md:text-base font-light text-[#D7E2EA]/80 leading-relaxed">
                      {selectedProject.implementation}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-[#BBCCD7]">
                    <span className="text-[#7C8794] uppercase tracking-wider">
                      Tools &amp; Tech:
                    </span>
                    {selectedProject.stack.map((tech, idx) => (
                      <React.Fragment key={tech}>
                        <span>{tech}</span>
                        {idx < selectedProject.stack.length - 1 && (
                          <span aria-hidden="true" className="text-[#646973]">
                            ·
                          </span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>

                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 border border-white/15 bg-[#16191D] text-xs uppercase tracking-widest text-[#BBCCD7] hover:bg-[#D7E2EA] hover:text-[#0C0C0C] transition-colors duration-200"
                    >
                      <span>View Repository</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ProjectsSection;
