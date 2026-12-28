import React from 'react';
import { motion } from 'framer-motion';
import { EXPERIENCES } from '../constants/data';
import EditorialHeader from './EditorialHeader';

const JOURNEY_STAGES = [
  { name: 'DISCOVERY', note: 'Curiosity in systems & code' },
  { name: 'LEARNING', note: 'AI, ML & CS foundations' },
  { name: 'BUILDING', note: 'Hackathons & real products' },
  { name: 'RESEARCH', note: 'AloeCharge & IEEE Xplore' },
  { name: 'IMPACT', note: 'GSoC 2026 & Open Source' },
] as const;

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-10 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-content px-4 sm:px-8">
        <EditorialHeader
          index="03"
          label="Journey & Experience"
          title="Growth Through Building"
          description="Progression from foundational curiosity to open-source engineering, research publications, and applied AI internships."
        />

        {/* Blueprint progression strip */}
        <div className="mt-8 border-4 border-ink bg-paper p-5 shadow-bp sm:p-6">
          <p className="mb-5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-ink-muted">
            Progression Map
          </p>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {JOURNEY_STAGES.map((stage, idx) => (
              <li
                key={stage.name}
                className="relative flex flex-col border-[3px] border-ink bg-canvas p-4"
              >
                <span className="tabular-nums text-[11px] font-extrabold tracking-[0.14em] text-accent">
                  0{idx + 1}
                </span>
                <span className="mt-2 font-display text-lg font-bold tracking-[-0.01em] text-ink">
                  {stage.name}
                </span>
                <span className="mt-1 text-xs leading-relaxed text-ink-soft">
                  {stage.note}
                </span>
              </li>
            ))}
          </ol>
        </div>

        {/* Stacked Editorial Timeline Cards */}
        <ol className="relative mt-10 space-y-6 pl-8 sm:space-y-8 sm:pl-14">
          {/* 4px Ink timeline spine */}
          <span
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-[6px] w-[4px] bg-ink sm:left-[9px]"
          />

          {EXPERIENCES.map((exp, idx) => (
            <motion.li
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.05, 0.2), ease: 'easeOut' }}
              className="relative"
            >
              {/* 18px Accent timeline dot */}
              <span
                aria-hidden="true"
                className="absolute top-7 -left-8 h-[16px] w-[16px] border-[3px] border-ink bg-accent sm:top-8 sm:-left-14 sm:h-[22px] sm:w-[22px]"
              />

              <article className="bp-card-layered p-5 sm:p-8 lg:p-9">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b-4 border-ink pb-5">
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-accent">
                      {exp.company}
                    </p>
                    <h3 className="mt-1.5 font-display text-2xl font-bold leading-tight tracking-[-0.02em] text-ink sm:text-[1.85rem]">
                      {exp.role}
                    </h3>
                  </div>

                  <time className="tabular-nums border-[3px] border-ink bg-layer px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.12em] text-ink">
                    {exp.duration}
                  </time>
                </div>

                {exp.description ? (
                  <p className="mt-5 max-w-[70ch] text-base leading-[1.8] text-ink-soft">
                    {exp.description}
                  </p>
                ) : null}
              </article>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Experience;
