import React from 'react';
import { SKILLS } from '../constants/data';
import EditorialHeader from './EditorialHeader';

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-10 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-content px-4 sm:px-8">
        <EditorialHeader
          index="02"
          label="Capabilities"
          title="Skills by Discipline"
          description="Grouped technical capabilities used in real projects and research — no meaningless progress bars or percentage meters."
        />

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILLS.map((group) => (
            <article key={group.title} className="bp-card flex flex-col p-6 sm:p-7">
              <h3 className="border-b-4 border-ink pb-4 font-display text-2xl font-bold leading-tight tracking-[-0.015em] text-ink">
                {group.title}
              </h3>

              <ul className="mt-5 space-y-2.5 text-[0.98rem] font-semibold text-ink-soft">
                {group.skills.map((skill) => (
                  <li key={skill} className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="inline-block h-2 w-2 shrink-0 bg-accent"
                    />
                    <span translate="no">{skill}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
