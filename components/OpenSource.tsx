import React from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import { PERSONAL_INFO, PROJECTS } from '../constants/data';
import EditorialHeader from './EditorialHeader';

const PUBLIC_REPOS = PROJECTS.filter((project) => Boolean(project.github));

const OpenSource: React.FC = () => {
  return (
    <section id="open-source" className="py-10 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-content px-4 sm:px-8">
        <EditorialHeader
          index="05"
          label="Code Archive"
          title="Open Source Contributions"
          description="Public repositories, code reviews, automated testing pipelines, and collaborative software work on GitHub."
          action={
            <a
              href={PERSONAL_INFO.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="bp-btn-secondary w-full sm:w-auto"
            >
              <Github size={16} strokeWidth={2.2} aria-hidden="true" />
              <span translate="no">GitHub Profile</span>
              <ArrowUpRight size={15} strokeWidth={2.5} aria-hidden="true" />
            </a>
          }
        />

        <div className="mt-8 border-4 border-ink bg-paper shadow-bp-sm sm:shadow-bp">
          {/* Column headers shown on tablet/laptop only */}
          <div className="hidden grid-cols-12 border-b-4 border-ink bg-layer px-5 py-3 text-[11px] font-extrabold uppercase tracking-[0.16em] text-ink sm:grid">
            <span className="col-span-4">Repository</span>
            <span className="col-span-7">Scope &amp; Purpose</span>
            <span className="col-span-1 text-right">Open</span>
          </div>

          <ul className="divide-y-4 divide-ink">
            {PUBLIC_REPOS.map((repo) => {
              const handle = repo.github?.split('/').filter(Boolean).pop() || repo.title;
              return (
                <li key={repo.id}>
                  <a
                    href={repo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col gap-2 px-5 py-5 transition-colors hover:bg-ink hover:text-paper sm:grid sm:grid-cols-12 sm:items-center sm:gap-4"
                  >
                    <div className="flex items-start justify-between gap-3 sm:col-span-4 sm:block sm:min-w-0">
                      <div className="min-w-0">
                        <span
                          translate="no"
                          className="block break-words font-display text-lg font-bold leading-snug tracking-[-0.01em] sm:truncate"
                        >
                          {handle}
                        </span>
                        <span className="mt-0.5 block text-[11px] font-extrabold uppercase tracking-[0.12em] text-accent group-hover:text-accent-soft">
                          {repo.context || repo.category}
                        </span>
                      </div>
                      <ArrowUpRight
                        size={18}
                        strokeWidth={2.5}
                        aria-hidden="true"
                        className="mt-1 shrink-0 sm:hidden"
                      />
                    </div>

                    <div className="sm:col-span-7 sm:min-w-0">
                      <p className="text-sm leading-relaxed text-ink-soft group-hover:text-paper/85 sm:line-clamp-2">
                        {repo.description}
                      </p>
                    </div>

                    <div className="hidden justify-end sm:col-span-1 sm:flex">
                      <ArrowUpRight
                        size={20}
                        strokeWidth={2.5}
                        aria-hidden="true"
                        className="transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </div>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default OpenSource;
