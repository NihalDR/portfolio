import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { PATENTS, PERSONAL_INFO, PROJECTS, RESEARCH_PAPERS } from '../constants/data';

const Hero: React.FC = () => {
  const leadProject = PROJECTS[0];
  const patent = PATENTS[0];
  const paper = RESEARCH_PAPERS[0];

  return (
    <section
      id="top"
      className="pt-[108px] pb-12 sm:pt-[124px] sm:pb-16 lg:pt-[136px] lg:pb-16"
    >
      <div className="mx-auto max-w-content px-4 sm:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* 40% Editorial Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <div className="mb-5 flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.2em] text-accent sm:mb-6">
              <span aria-hidden="true" className="inline-block h-3 w-3 bg-accent" />
              <span>Archive · Vol. 2026</span>
            </div>

            <h1 className="font-display text-[2.65rem] font-bold leading-[0.92] tracking-[-0.035em] text-ink sm:text-[4.25rem] lg:text-[4.75rem] xl:text-[5.2rem]">
              BUILDING
              <br />
              IDEAS INTO
              <br />
              REALITY.
            </h1>

            <p className="mt-6 max-w-[40ch] text-[1rem] leading-[1.75] text-ink-soft sm:mt-8 sm:text-[1.1rem]">
              AI &amp; Data Science engineer and software builder focused on intelligent
              systems, open-source engineering, and practical research from Bangalore.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:gap-4">
              <a href="#projects" className="bp-btn-primary w-full sm:w-auto">
                <span>View Projects</span>
                <ArrowDownRight size={16} strokeWidth={2.5} aria-hidden="true" />
              </a>
              <a href="#contact" className="bp-btn-secondary w-full sm:w-auto">
                Get in Touch
              </a>
            </div>
          </motion.div>

          {/* 60% Architectural Blueprint Working Board — direct deep links */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            <div className="bp-card-layered overflow-hidden">
              {/* Sheet header strip */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b-4 border-ink bg-layer px-4 py-3 text-[11px] font-extrabold uppercase tracking-[0.14em] text-ink sm:px-5 sm:tracking-[0.16em]">
                <span>Sheet 01 — Working Index</span>
                <span translate="no">{PERSONAL_INFO.name}</span>
              </div>

              {/* Inner drafting grid board */}
              <div className="bp-mini-grid p-4 sm:p-6 lg:p-7">
                <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
                  {/* Primary Featured Work Block → #projects */}
                  <a
                    href="#projects"
                    className="group flex flex-col justify-between border-4 border-ink bg-paper p-4 transition-colors hover:bg-ink hover:text-paper sm:col-span-2 sm:p-5"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <span className="border-2 border-ink bg-accent px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-white group-hover:border-paper">
                        GSoC 2026
                      </span>
                      <ArrowUpRight size={20} strokeWidth={2.5} aria-hidden="true" className="shrink-0" />
                    </div>
                    <div className="mt-4 sm:mt-5">
                      <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-ink-muted group-hover:text-paper/70">
                        Featured Open Source · CCExtractor
                      </p>
                      <h2 className="mt-1.5 font-display text-2xl font-bold leading-tight tracking-[-0.02em] sm:text-3xl">
                        {leadProject.title}
                      </h2>
                      <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-ink-soft group-hover:text-paper/85">
                        {leadProject.description}
                      </p>
                    </div>
                  </a>

                  {/* Patent Filed Block → #patent-aloecharge */}
                  <a
                    href="#patent-aloecharge"
                    className="group flex flex-col justify-between border-4 border-ink bg-paper p-4 transition-colors hover:bg-ink hover:text-paper sm:p-5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-accent">
                        Patent Filed
                      </span>
                      <span className="tabular-nums font-sans text-xs font-extrabold">+15% η</span>
                    </div>
                    <div className="mt-3 sm:mt-4">
                      <h3 className="font-display text-xl font-bold tracking-[-0.015em]">
                        {patent.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-soft group-hover:text-paper/80">
                        Bio-electrochemical cell innovation for sustainable organic energy.
                      </p>
                    </div>
                  </a>

                  {/* IEEE Xplore Paper Block → #paper-trust-risk */}
                  <a
                    href="#paper-trust-risk"
                    className="group flex flex-col justify-between border-4 border-ink bg-paper p-4 transition-colors hover:bg-ink hover:text-paper sm:p-5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-accent">
                        Published
                      </span>
                      <span translate="no" className="text-[11px] font-extrabold uppercase tracking-[0.08em]">
                        IEEE Xplore
                      </span>
                    </div>
                    <div className="mt-3 sm:mt-4">
                      <h3 className="font-display text-xl font-bold leading-snug tracking-[-0.015em]">
                        {paper.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-soft group-hover:text-paper/80">
                        SBERT, stylometry &amp; GraphSAGE for AI-plagiarism detection.
                      </p>
                    </div>
                  </a>
                </div>

                {/* Spec footer bar → #about */}
                <a
                  href="#about"
                  className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t-4 border-ink pt-4 text-xs font-bold uppercase tracking-[0.08em] text-ink-soft transition-colors hover:text-accent"
                >
                  <span>B.E. AI &amp; DS · CMRIT ({PERSONAL_INFO.education.graduation})</span>
                  <span className="tabular-nums text-ink">CGPA {PERSONAL_INFO.education.cgpa}</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
