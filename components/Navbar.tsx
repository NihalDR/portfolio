import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { PERSONAL_INFO } from '../constants/data';

// Ordered 1-to-1 with sections top-to-bottom in App.tsx
const NAV_LINKS = [
  { name: 'ABOUT', id: 'about' },
  { name: 'SKILLS', id: 'skills' },
  { name: 'EXPERIENCE', id: 'experience' },
  { name: 'PROJECTS', id: 'projects' },
  { name: 'RESEARCH', id: 'patents' },
  { name: 'CONTACT', id: 'contact' },
] as const;

const HEADER_OFFSET = 80;

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('');
  const lockRef = useRef<{ id: string; until: number } | null>(null);

  useEffect(() => {
    let rafId = 0;

    const updateActive = () => {
      rafId = 0;

      // Respect explicit nav click while smooth scroll settles
      if (lockRef.current && Date.now() < lockRef.current.until) {
        return;
      }
      lockRef.current = null;

      // If at the bottom of the page, always highlight the final section (Contact)
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 12;
      if (nearBottom) {
        setActiveId(NAV_LINKS[NAV_LINKS.length - 1].id);
        return;
      }

      // Measure using viewport-relative getBoundingClientRect() so nested parents never skew offsetTop
      const probe = HEADER_OFFSET + 48;
      let current = '';
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probe) {
          current = link.id;
        }
      }

      setActiveId((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateActive);
    };

    // Release manual lock if the user scrolls directly with wheel/touch
    const releaseLock = () => {
      if (lockRef.current) {
        lockRef.current = null;
        onScroll();
      }
    };

    updateActive();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('wheel', releaseLock, { passive: true });
    window.addEventListener('touchmove', releaseLock, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('wheel', releaseLock);
      window.removeEventListener('touchmove', releaseLock);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (!target) return;

    // Highlight chosen section immediately & lock briefly during smooth scroll
    setActiveId(id);
    lockRef.current = { id, until: Date.now() + 900 };
    setIsOpen(false);

    const headerHeight = window.innerWidth >= 640 ? 80 : 76;
    const targetTop = Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerHeight);

    window.scrollTo({ top: targetTop, behavior: 'smooth' });
    try {
      window.history.replaceState(null, '', `#${id}`);
    } catch {
      // Ignore history API restrictions
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 h-[76px] border-b-4 border-ink bg-canvas sm:h-[80px]">
      <div className="mx-auto flex h-full max-w-shell items-center justify-between gap-4 px-4 sm:px-8">
        {/* Publication wordmark */}
        <a
          href="#top"
          translate="no"
          onClick={(e) => {
            e.preventDefault();
            lockRef.current = null;
            setActiveId('');
            setIsOpen(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
            try {
              window.history.replaceState(null, '', '#top');
            } catch {
              // Ignore
            }
          }}
          className="inline-flex shrink-0 items-center gap-2.5 font-display text-lg font-bold tracking-[-0.02em] text-ink transition-colors hover:text-accent sm:gap-3 sm:text-xl"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 items-center justify-center bg-ink font-sans text-xs font-extrabold tracking-[0.06em] text-paper"
          >
            NR
          </span>
          <span className="whitespace-nowrap">{PERSONAL_INFO.name}</span>
        </a>

        {/* Desktop & iPad Landscape Table of Contents */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-4 lg:flex xl:gap-7"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleNavClick(e, link.id)}
                aria-current={isActive ? 'true' : undefined}
                className={`whitespace-nowrap border-b-4 py-1 text-[12px] font-extrabold uppercase tracking-[0.12em] transition-colors xl:text-[13px] xl:tracking-[0.14em] ${
                  isActive
                    ? 'border-accent text-accent'
                    : 'border-transparent text-ink hover:border-ink'
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* Right Resume Action */}
        <div className="hidden shrink-0 items-center lg:flex">
          <a
            href={PERSONAL_INFO.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 whitespace-nowrap border-4 border-ink bg-paper px-4 py-2 text-[12px] font-extrabold uppercase tracking-[0.12em] text-ink transition-colors hover:bg-ink hover:text-paper"
          >
            <span>Resume</span>
            <ArrowUpRight size={14} strokeWidth={2.5} aria-hidden="true" />
          </a>
        </div>

        {/* Mobile & iPad Portrait Menu Trigger */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isOpen}
          className="inline-flex shrink-0 items-center gap-2 border-4 border-ink bg-paper px-3 py-1.5 text-[12px] font-extrabold uppercase tracking-[0.14em] text-ink lg:hidden sm:px-3.5 sm:py-2"
        >
          <span>{isOpen ? 'CLOSE' : 'MENU'}</span>
          {isOpen ? (
            <X size={16} strokeWidth={2.5} aria-hidden="true" />
          ) : (
            <Menu size={16} strokeWidth={2.5} aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Full-screen editorial mobile / iPad menu */}
      <AnimatePresence>
        {isOpen ? (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="fixed inset-x-0 top-[76px] bottom-0 z-40 overflow-y-auto bg-canvas px-5 py-8 sm:top-[80px] sm:px-8 sm:py-10 lg:hidden"
          >
            <div className="mx-auto max-w-content">
              <p className="mb-5 text-xs font-extrabold uppercase tracking-[0.2em] text-ink-muted">
                Contents
              </p>
              <ul className="border-t-4 border-ink">
                {NAV_LINKS.map((link, idx) => {
                  const isActive = activeId === link.id;
                  return (
                    <li key={link.id} className="border-b-4 border-ink">
                      <a
                        href={`#${link.id}`}
                        onClick={(e) => handleNavClick(e, link.id)}
                        aria-current={isActive ? 'true' : undefined}
                        className={`flex items-baseline justify-between py-5 font-display text-3xl font-bold tracking-[-0.02em] transition-colors sm:py-6 sm:text-4xl ${
                          isActive ? 'text-accent' : 'text-ink hover:text-accent'
                        }`}
                      >
                        <span>{link.name}</span>
                        <span className="tabular-nums font-sans text-sm font-extrabold tracking-[0.14em] text-ink-muted">
                          0{idx + 1}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={PERSONAL_INFO.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  className="bp-btn-primary w-full sm:w-auto"
                >
                  <span>Resume</span>
                  <ArrowUpRight size={15} strokeWidth={2.5} aria-hidden="true" />
                </a>
                <a
                  href={PERSONAL_INFO.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  className="bp-btn-secondary w-full sm:w-auto"
                >
                  <span>GitHub</span>
                  <ArrowUpRight size={15} strokeWidth={2.5} aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
