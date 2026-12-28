import React from 'react';
import { PERSONAL_INFO } from '../constants/data';
import EditorialHeader from './EditorialHeader';

const PERSONAL_FACTS = [
  { label: 'Currently Exploring', value: 'Multi-modal AI & Trust-Risk Systems' },
  { label: 'Building', value: 'Open-Source Software & Practical ML Products' },
  { label: 'Interested In', value: 'Human-Centered AI, Systems & Research' },
  { label: 'Education', value: `${PERSONAL_INFO.education.institution} (${PERSONAL_INFO.education.graduation})` },
] as const;

const About: React.FC = () => {
  return (
    <section id="about" className="py-10 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-content px-4 sm:px-8">
        <EditorialHeader
          index="01"
          label="About"
          title="The story behind the work."
        />

        <div className="mt-8 grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: Editorial Narrative */}
          <div className="lg:col-span-6">
            <div className="max-w-[760px] space-y-6 text-[1.0625rem] leading-[1.85] text-ink-soft sm:text-[1.125rem]">
              <p>
                I started building software out of simple curiosity — wanting to understand
                how complex systems actually work beneath the surface, and how code can turn
                an abstract idea into something useful.
              </p>
              <p>
                Today, as a Computer Science student specializing in Artificial Intelligence
                and Data Science at CMR Institute of Technology, I divide my time between
                research, open-source engineering, and full-stack product development.
              </p>
              <p>
                Whether contributing to Ultimate Alarm Clock during Google Summer of Code
                2026 with CCExtractor, filing a patent for an organic bio-electrochemical
                cell, or publishing multi-modal AI research on IEEE Xplore, the thread is
                always the same: understand the problem deeply, design with discipline, and
                build work that lasts.
              </p>
            </div>

            {/* Slightly rotated Manifesto Card (used sparingly per design.md) */}
            <blockquote className="mt-8 border-4 border-ink bg-paper p-6 shadow-bp sm:-rotate-1 sm:p-7">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-accent">
                Working Principle
              </p>
              <p className="mt-3 font-display text-2xl font-bold leading-snug tracking-[-0.015em] text-ink sm:text-[1.75rem]">
                “The final result matters. The reasoning, structure, and craftsmanship behind it matter more.”
              </p>
            </blockquote>
          </div>

          {/* Right: Portrait Frame + Editorial Facts */}
          <div className="space-y-8 lg:col-span-6">
            <figure className="bp-card-layered p-3 sm:p-4">
              <div className="aspect-[4/3.6] overflow-hidden border-4 border-ink bg-layer">
                <img
                  src={PERSONAL_INFO.profileImage}
                  alt={PERSONAL_INFO.name}
                  width={560}
                  height={504}
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold uppercase tracking-[0.12em] text-ink-soft">
                <span translate="no">{PERSONAL_INFO.name}</span>
                <span className="tabular-nums text-ink">
                  CGPA {PERSONAL_INFO.education.cgpa}
                </span>
              </figcaption>
            </figure>

            <dl className="border-4 border-ink bg-paper">
              {PERSONAL_FACTS.map((fact) => (
                <div
                  key={fact.label}
                  className="border-b-4 border-ink px-6 py-4 last:border-b-0"
                >
                  <dt className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-accent">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 text-[0.98rem] font-bold text-ink">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
