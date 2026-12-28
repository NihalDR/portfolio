import React from 'react';
import { ACHIEVEMENTS } from '../constants/data';
import EditorialHeader from './EditorialHeader';

const Achievements: React.FC = () => {
  return (
    <section id="achievements" className="py-10 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-content px-4 sm:px-8">
        <EditorialHeader
          index="07"
          label="Honors & Leadership"
          title="Achievements"
          description="Hackathon results, national ambassador recognition, and state-level honors."
        />

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENTS.map((award) => (
            <article
              key={award.title}
              className="bp-card flex flex-col justify-between p-6 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-2 border-b-[3px] border-ink pb-3">
                  <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-accent">
                    Recognition
                  </span>
                  <span className="tabular-nums text-[11px] font-extrabold uppercase tracking-[0.12em] text-ink-muted">
                    {award.year || 'Honor'}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold leading-snug tracking-[-0.015em] text-ink">
                  {award.title}
                </h3>

                <p className="mt-3 text-[0.95rem] leading-[1.72] text-ink-soft">
                  {award.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
