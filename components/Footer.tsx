import React from 'react';
import { ArrowUp } from 'lucide-react';
import { PERSONAL_INFO } from '../constants/data';

const Footer: React.FC = () => {
  return (
    <footer className="dark-band border-t-4 border-paper/20 py-14 sm:py-16">
      <div className="mx-auto max-w-content px-4 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-12">
          {/* Column 1: Identity */}
          <div className="sm:col-span-2 lg:col-span-1">
            <p translate="no" className="font-display text-2xl font-bold text-paper">
              {PERSONAL_INFO.name}
            </p>
            <p className="mt-3 max-w-[36ch] text-sm leading-relaxed text-paper/75">
              A working archive of projects, experiments, patents, research papers,
              and engineering notes.
            </p>
            <p className="tabular-nums mt-5 text-xs font-extrabold uppercase tracking-[0.14em] text-paper/55">
              &copy; {new Date().getFullYear()} {PERSONAL_INFO.name}
            </p>
          </div>

          {/* Column 2: Exact section order index */}
          <nav aria-label="Footer navigation">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-accent-soft">
              Index
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm font-bold uppercase tracking-[0.1em] text-paper/85 sm:grid-cols-1">
              <li><a href="#about" className="transition-colors hover:text-accent-soft">01 About</a></li>
              <li><a href="#skills" className="transition-colors hover:text-accent-soft">02 Skills</a></li>
              <li><a href="#experience" className="transition-colors hover:text-accent-soft">03 Experience</a></li>
              <li><a href="#projects" className="transition-colors hover:text-accent-soft">04 Projects</a></li>
              <li><a href="#open-source" className="transition-colors hover:text-accent-soft">05 Open Source</a></li>
              <li><a href="#patents" className="transition-colors hover:text-accent-soft">06 Research</a></li>
              <li><a href="#achievements" className="transition-colors hover:text-accent-soft">07 Achievements</a></li>
              <li><a href="#certificates" className="transition-colors hover:text-accent-soft">08 Certifications</a></li>
              <li><a href="#contact" className="transition-colors hover:text-accent-soft">09 Contact</a></li>
            </ul>
          </nav>

          {/* Column 3: Verified External Links */}
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-accent-soft">
              Links
            </p>
            <ul className="mt-4 space-y-2.5 text-sm font-bold uppercase tracking-[0.1em] text-paper/85">
              <li>
                <a
                  href={`mailto:${PERSONAL_INFO.socials.email}`}
                  className="transition-colors hover:text-accent-soft"
                >
                  Email
                </a>
              </li>
              <li>
                <a
                  href={PERSONAL_INFO.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-accent-soft"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={PERSONAL_INFO.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-accent-soft"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={PERSONAL_INFO.socials.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-accent-soft"
                >
                  LeetCode
                </a>
              </li>
              <li>
                <a
                  href={PERSONAL_INFO.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-accent-soft"
                >
                  Resume
                </a>
              </li>
            </ul>

            <a
              href="#top"
              className="mt-8 inline-flex items-center gap-2 border-2 border-paper/40 px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.14em] text-paper transition-colors hover:border-accent hover:bg-accent hover:text-white"
            >
              <span>Back to Top</span>
              <ArrowUp size={14} strokeWidth={2.5} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
