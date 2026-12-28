import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Github, X } from 'lucide-react';
import { PROJECTS } from '../constants/data';
import { Project, ProjectCategory } from '../types';
import EditorialHeader from './EditorialHeader';
import ProjectVisual from './ProjectVisual';

const FILTERS: ReadonlyArray<'All' | ProjectCategory> = [
  'All',
  'Open Source',
  'AI & ML',
  'Full Stack',
];

const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<'All' | ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const openProject = (project: Project) => {
    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    setSelectedProject(project);
  };

  const closeProject = () => setSelectedProject(null);

  const visibleProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  const leadProject =
    activeFilter === 'All' || visibleProjects.length === 1 ? visibleProjects[0] : null;
  const gridProjects = leadProject ? visibleProjects.slice(1) : visibleProjects;

  useEffect(() => {
    if (!selectedProject) {
      lastFocusedRef.current?.focus();
      lastFocusedRef.current = null;
      return;
    }
    const raf = window.requestAnimationFrame(() => closeButtonRef.current?.focus());
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeProject();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.cancelAnimationFrame(raf);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="py-10 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-content px-4 sm:px-8">
        <EditorialHeader
          index="04"
          label="Selected Work"
          title="Projects & Case Studies"
          description="Every project below documents what was built, why it matters, and the systems behind it. Open any sheet to inspect architecture notes, features, and links."
          action={
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap gap-2"
            >
              {FILTERS.map((filter) => {
                const isActive = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(filter)}
                    className={`border-[3px] border-ink px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.14em] transition-colors ${
                      isActive
                        ? 'bg-ink text-paper'
                        : 'bg-paper text-ink hover:bg-layer'
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          }
        />

        {/* Featured full-width blueprint panel */}
        {leadProject ? (
          <motion.article
            key={leadProject.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="bp-card-layered mt-8 grid lg:grid-cols-12"
          >
            <button
              type="button"
              onClick={() => openProject(leadProject)}
              aria-label={`Read ${leadProject.title} case study`}
              className="block w-full border-b-4 border-ink text-left lg:col-span-6 lg:border-b-0 lg:border-r-4"
            >
              <ProjectVisual projectId={leadProject.id} size="featured" />
            </button>

            <div className="flex flex-col justify-between p-5 sm:p-8 lg:col-span-6 lg:p-9">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="bp-badge-accent">Featured</span>
                  <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-ink-soft">
                    {leadProject.context || leadProject.category}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-3xl font-bold leading-[1.06] tracking-[-0.02em] text-ink sm:text-[2.25rem]">
                  <button
                    type="button"
                    onClick={() => openProject(leadProject)}
                    className="text-left transition-colors hover:text-accent"
                  >
                    {leadProject.title}
                  </button>
                </h3>

                <p className="mt-4 max-w-[54ch] text-base leading-[1.78] text-ink-soft">
                  {leadProject.description}
                </p>

                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies used">
                  {leadProject.tech.map((tech) => (
                    <li key={tech} translate="no" className="bp-tag">
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 border-t-4 border-ink pt-6">
                <button
                  type="button"
                  onClick={() => openProject(leadProject)}
                  className="bp-btn-primary"
                >
                  <span>Read Case Study</span>
                  <ArrowUpRight size={15} strokeWidth={2.5} aria-hidden="true" />
                </button>
                {leadProject.github ? (
                  <a
                    href={leadProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bp-btn-secondary"
                  >
                    <Github size={15} strokeWidth={2.2} aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                ) : null}
              </div>
            </div>
          </motion.article>
        ) : null}

        {/* Two-column editorial project grid */}
        {gridProjects.length > 0 ? (
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            {gridProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.16 }}
                transition={{ duration: 0.35, delay: (idx % 2) * 0.06, ease: 'easeOut' }}
                className="bp-card-interactive flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => openProject(project)}
                  aria-label={`Read ${project.title} case study`}
                  className="block w-full border-b-4 border-ink text-left"
                >
                  <ProjectVisual projectId={project.id} size="card" />
                </button>

                <div className="flex flex-1 flex-col p-5 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-accent">
                      {project.context || project.category}
                    </span>
                    {project.demo ? (
                      <span className="bp-badge-ink">Live</span>
                    ) : null}
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-bold leading-tight tracking-[-0.02em] text-ink">
                    <button
                      type="button"
                      onClick={() => openProject(project)}
                      className="text-left transition-colors hover:text-accent"
                    >
                      {project.title}
                    </button>
                  </h3>

                  <p className="mt-3 mb-6 text-[0.98rem] leading-[1.72] text-ink-soft">
                    {project.description}
                  </p>

                  <ul className="mb-6 flex flex-wrap gap-2" aria-label="Technologies used">
                    {project.tech.slice(0, 4).map((tech) => (
                      <li key={tech} translate="no" className="bp-tag">
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t-4 border-ink pt-5">
                    <button
                      type="button"
                      onClick={() => openProject(project)}
                      className="inline-flex items-center gap-1.5 text-[12px] font-extrabold uppercase tracking-[0.14em] text-ink transition-colors hover:text-accent"
                    >
                      <span>Case Study</span>
                      <ArrowUpRight size={15} strokeWidth={2.5} aria-hidden="true" />
                    </button>

                    <div className="flex items-center gap-4 text-[12px] font-extrabold uppercase tracking-[0.12em]">
                      {project.github ? (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-ink-soft underline decoration-2 underline-offset-4 transition-colors hover:text-accent"
                        >
                          Code
                        </a>
                      ) : null}
                      {project.demo ? (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-ink underline decoration-2 underline-offset-4 transition-colors hover:text-accent"
                        >
                          Demo
                        </a>
                      ) : null}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        ) : null}
      </div>

      {/* Sharp Editorial Case Study Sheet */}
      <AnimatePresence>
        {selectedProject ? (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeProject}
              className="absolute inset-0 bg-ink/70"
            />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="bp-card-layered relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto"
            >
              {/* Modal bar */}
              <div className="flex items-center justify-between gap-4 border-b-4 border-ink bg-layer px-6 py-4">
                <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-ink">
                  Case Study · {selectedProject.context || selectedProject.category}
                </span>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeProject}
                  aria-label="Close case study"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center border-[3px] border-ink bg-paper text-ink transition-colors hover:bg-accent hover:border-accent hover:text-white"
                >
                  <X size={18} strokeWidth={2.5} aria-hidden="true" />
                </button>
              </div>

              <div className="border-b-4 border-ink">
                <ProjectVisual projectId={selectedProject.id} size="card" />
              </div>

              <div className="p-6 sm:p-9">
                <h4
                  id="case-study-title"
                  className="font-display text-3xl font-bold leading-tight tracking-[-0.025em] text-ink sm:text-4xl"
                >
                  {selectedProject.title}
                </h4>

                <div className="mt-6 border-l-4 border-accent pl-5">
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-accent">
                    Overview &amp; Problem
                  </p>
                  <p className="mt-2 text-base leading-[1.78] text-ink-soft">
                    {selectedProject.description}
                  </p>
                </div>

                <div className="mt-8 grid gap-8 border-t-4 border-ink pt-7 sm:grid-cols-2">
                  <div>
                    <h5 className="text-xs font-extrabold uppercase tracking-[0.16em] text-ink">
                      Architecture &amp; Features
                    </h5>
                    <ul className="mt-4 space-y-2.5 text-[0.95rem] text-ink-soft">
                      {selectedProject.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-3">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-2 w-2 shrink-0 bg-accent"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h5 className="text-xs font-extrabold uppercase tracking-[0.16em] text-ink">
                      Technology Stack
                    </h5>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {selectedProject.tech.map((tech) => (
                        <li key={tech} translate="no" className="bp-tag">
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-9 flex flex-wrap items-center gap-3 border-t-4 border-ink pt-6">
                  {selectedProject.github ? (
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bp-btn-primary"
                    >
                      <Github size={16} strokeWidth={2.2} aria-hidden="true" />
                      <span>View Repository</span>
                    </a>
                  ) : null}
                  {selectedProject.demo ? (
                    <a
                      href={selectedProject.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bp-btn-secondary"
                    >
                      <ArrowUpRight size={16} strokeWidth={2.5} aria-hidden="true" />
                      <span>Open Live Demo</span>
                    </a>
                  ) : null}
                  {!selectedProject.github && !selectedProject.demo ? (
                    <p className="text-sm font-medium text-ink-muted">
                      Source repository and live demo are currently private.
                    </p>
                  ) : null}
                </div>
              </div>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
