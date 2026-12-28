import React from 'react';
import { CERTIFICATES } from '../constants/data';
import EditorialHeader from './EditorialHeader';

const Certificates: React.FC = () => {
  return (
    <section id="certificates" className="pt-8 pb-12 sm:pt-10 sm:pb-16 lg:pt-12 lg:pb-20">
      <div className="mx-auto max-w-content px-4 sm:px-8">
        <EditorialHeader
          index="08"
          label="Validation"
          title="Certifications"
        />

        <ul className="mt-8 border-4 border-ink bg-paper divide-y-4 divide-ink">
          {CERTIFICATES.map((cert) => (
            <li
              key={cert.title}
              className="flex flex-col gap-2 px-6 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
            >
              <h3 className="font-display text-xl font-bold leading-snug text-ink">
                {cert.title}
              </h3>
              <span className="shrink-0 text-xs font-extrabold uppercase tracking-[0.16em] text-accent">
                {cert.issuer}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Certificates;
