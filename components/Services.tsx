import React from 'react';
import { ArrowUpRight, Code2, Github, Linkedin } from 'lucide-react';
import { PERSONAL_INFO } from '../constants/data';

const CAPABILITIES = [
  {
    title: 'AI & ML engineering',
    description:
      'Building practical machine learning models, computer vision pipelines, and generative AI applications with Python and modern APIs.',
  },
  {
    title: 'Data analysis',
    description:
      'Extracting clear decisions from structured and unstructured datasets using statistical methods, Pandas, Power BI, and Tableau.',
  },
  {
    title: 'Full-stack web apps',
    description:
      'Designing and shipping responsive React, TypeScript, Node.js, FastAPI, and Supabase applications built for clarity and speed.',
  },
  {
    title: 'Interface & product design',
    description:
      'Translating technical workflows into approachable, accessible user interfaces that emphasize readability over decoration.',
  },
];

const PROFILES = [
  {
    name: 'GitHub',
    handle: 'github.com/NihalDR',
    detail: 'Open-source contributions, ML pipelines, and full-stack repositories.',
    url: PERSONAL_INFO.socials.github,
    icon: Github,
  },
  {
    name: 'LinkedIn',
    handle: 'linkedin.com/in/nihaldr77',
    detail: 'Experience history, Google Summer of Code updates, and direct messages.',
    url: PERSONAL_INFO.socials.linkedin,
    icon: Linkedin,
  },
  {
    name: 'LeetCode',
    handle: 'leetcode.com/u/nihaldr77',
    detail: 'Algorithmic problem solving and competitive programming practice.',
    url: PERSONAL_INFO.socials.leetcode,
    icon: Code2,
  },
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-12 md:py-20">
      <div className="mx-auto max-w-editorial px-4 sm:px-6">
        <div className="max-w-xl">
          <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-ink sm:text-4xl">
            How I contribute
          </h2>
          <p className="mt-2.5 text-base leading-relaxed text-muted">
            Areas where I collaborate on internships, research, and product engineering.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CAPABILITIES.map((item) => (
            <div key={item.title} className="glass-tile glass-rim p-5 sm:p-6">
              <h3 className="font-display text-base font-bold tracking-[-0.01em] text-ink">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-14">
          <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-ink">
            Code &amp; profiles
          </h3>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {PROFILES.map((profile) => {
              const Icon = profile.icon;
              return (
                <a
                  key={profile.name}
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-tile glass-tile-interactive glass-rim group flex flex-col justify-between p-5 sm:p-6"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="inline-flex items-center gap-2.5 text-ink">
                      <span className="glass-pill inline-flex h-9 w-9 items-center justify-center text-accent">
                        <Icon size={17} strokeWidth={1.9} />
                      </span>
                      <span className="font-display text-base font-bold">
                        {profile.name}
                      </span>
                    </div>
                    <ArrowUpRight
                      size={16}
                      strokeWidth={1.9}
                      className="text-faint transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                    />
                  </div>
                  <p className="mt-3.5 text-sm leading-relaxed text-muted">
                    {profile.detail}
                  </p>
                  <span className="mt-4 font-mono text-xs text-faint">
                    {profile.handle}
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
