import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PATENTS, RESEARCH_PAPERS } from '../constants/data';
import EditorialHeader from './EditorialHeader';

const Patents: React.FC = () => {
  return (
    <section id="patents" className="py-10 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-content px-4 sm:px-8">
        <EditorialHeader
          index="06"
          label="Research & Intellectual Property"
          title="Patents & Research Papers"
          description="Applied engineering research spanning sustainable bio-electrochemical energy cells and multi-modal AI content integrity."
        />

        <div className="mt-8 space-y-8">
          {/* Patent Filed — AloeCharge */}
          {PATENTS.map((patent) => (
            <motion.article
              id="patent-aloecharge"
              key={patent.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="bp-card-layered grid lg:grid-cols-12"
            >
              <div className="flex flex-col justify-between p-5 sm:p-8 lg:col-span-7 lg:p-10">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="bp-badge-accent">{patent.status}</span>
                    <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-ink-soft">
                      Energy Systems
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-3xl font-bold leading-tight tracking-[-0.02em] text-ink sm:text-[2.3rem]">
                    {patent.title}
                  </h3>

                  <p className="mt-4 max-w-[58ch] text-base leading-[1.8] text-ink-soft">
                    {patent.description}
                  </p>
                </div>

                <dl className="mt-8 grid gap-6 border-t-4 border-ink pt-6 sm:grid-cols-2">
                  <div>
                    <dt className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-ink-muted">
                      Innovation
                    </dt>
                    <dd className="mt-1.5 text-sm font-bold text-ink">
                      Bio-electrochemical cell optimization
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-ink-muted">
                      Outcome
                    </dt>
                    <dd className="mt-1.5 text-sm font-bold text-ink">
                      {patent.impact}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Blueprint Cell Schematic */}
              <figure className="bp-mini-grid flex flex-col justify-between border-t-4 border-ink p-6 lg:col-span-5 lg:border-t-0 lg:border-l-4">
                <div className="flex items-center justify-between border-b-2 border-ink pb-2 text-[10px] font-extrabold uppercase tracking-[0.14em] text-ink-soft">
                  <span>FIG A — Bio-Electrochemical Cell</span>
                  <span className="tabular-nums text-accent">+15% η</span>
                </div>

                <svg
                  viewBox="0 0 360 190"
                  className="my-6 h-auto w-full"
                  role="img"
                  aria-label="Schematic diagram of the AloeCharge bio-electrochemical cell showing anode, organic electrolyte chamber, cathode, and 15 percent efficiency improvement."
                >
                  {/* External circuit */}
                  <path d="M 88 64 L 88 26 L 272 26 L 272 64" fill="none" stroke="#1F2736" strokeWidth="3" />
                  <rect x="140" y="10" width="80" height="32" fill="#D63A35" stroke="#1F2736" strokeWidth="3" />
                  <text x="180" y="31" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="800">
                    +15% η
                  </text>

                  {/* Vessel */}
                  <rect x="44" y="64" width="272" height="98" fill="#F7F1EB" stroke="#1F2736" strokeWidth="3" />
                  <rect x="54" y="88" width="252" height="64" fill="#E8DDD3" stroke="#1F2736" strokeWidth="2" />

                  {/* Anode */}
                  <rect x="76" y="54" width="24" height="86" fill="#1F2736" />
                  <text x="88" y="182" textAnchor="middle" fill="#1F2736" fontSize="10.5" fontWeight="800">
                    ANODE (−)
                  </text>

                  {/* Ion transfer */}
                  <line x1="118" y1="114" x2="236" y2="114" stroke="#D63A35" strokeWidth="3" strokeDasharray="6 4" />
                  <polygon points="236,108 248,114 236,120" fill="#D63A35" />
                  <line x1="118" y1="134" x2="236" y2="134" stroke="#1F2736" strokeWidth="2" strokeDasharray="5 4" />
                  <polygon points="236,129 246,134 236,139" fill="#1F2736" />

                  <text x="180" y="104" textAnchor="middle" fill="#1F2736" fontSize="10" fontWeight="800">
                    ORGANIC ELECTROLYTE
                  </text>

                  {/* Cathode */}
                  <rect x="260" y="54" width="24" height="86" fill="#D63A35" stroke="#1F2736" strokeWidth="2" />
                  <text x="272" y="182" textAnchor="middle" fill="#1F2736" fontSize="10.5" fontWeight="800">
                    CATHODE (+)
                  </text>
                </svg>

                <figcaption className="border-t-2 border-ink pt-2 text-[11px] font-bold text-ink-soft">
                  Sustainable energy generation using organic matter.
                </figcaption>
              </figure>
            </motion.article>
          ))}

          {/* Published Research Paper — IEEE Xplore */}
          {RESEARCH_PAPERS.map((paper) => (
            <motion.article
              id="paper-trust-risk"
              key={paper.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="bp-card-layered grid lg:grid-cols-12"
            >
              <div className="flex flex-col justify-between p-5 sm:p-8 lg:col-span-7 lg:p-10">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="bp-badge-ink">{paper.status}</span>
                    <span translate="no" className="bp-badge-accent">{paper.venue}</span>
                  </div>

                  <h3 className="mt-5 font-display text-3xl font-bold leading-tight tracking-[-0.02em] text-ink sm:text-[2.2rem]">
                    {paper.title}
                  </h3>

                  <p className="mt-4 max-w-[58ch] text-base leading-[1.8] text-ink-soft">
                    {paper.description}
                  </p>

                  <ul className="mt-6 flex flex-wrap gap-2" aria-label="Methods used">
                    {paper.methods.map((method) => (
                      <li key={method} translate="no" className="bp-tag">
                        {method}
                      </li>
                    ))}
                  </ul>
                </div>

                <dl className="mt-8 grid gap-6 border-t-4 border-ink pt-6 sm:grid-cols-2">
                  <div>
                    <dt className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-ink-muted">
                      Venue
                    </dt>
                    <dd translate="no" className="mt-1.5 text-sm font-bold text-ink">
                      {paper.venue}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-ink-muted">
                      Application
                    </dt>
                    <dd className="mt-1.5 text-sm font-bold text-ink">
                      {paper.application}
                    </dd>
                  </div>
                </dl>

                {paper.link ? (
                  <div className="mt-7">
                    <a
                      href={paper.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bp-btn-secondary"
                    >
                      <span>View on {paper.venue}</span>
                      <ArrowUpRight size={15} strokeWidth={2.5} aria-hidden="true" />
                    </a>
                  </div>
                ) : null}
              </div>

              {/* Blueprint Architecture Diagram — Multi-Modal Trust-Risk Fusion */}
              <figure className="bp-mini-grid flex flex-col justify-between border-t-4 border-ink p-6 lg:col-span-5 lg:border-t-0 lg:border-l-4">
                <div className="flex items-center justify-between border-b-2 border-ink pb-2 text-[10px] font-extrabold uppercase tracking-[0.14em] text-ink-soft">
                  <span>FIG B — Fusion Architecture</span>
                  <span translate="no" className="text-accent">IEEE</span>
                </div>

                <svg
                  viewBox="0 0 360 204"
                  className="my-6 h-auto w-full"
                  role="img"
                  aria-label="Architecture diagram of the multi-modal trust-risk fusion framework combining SBERT, stylometry, and GraphSAGE into a fusion layer for detecting AI-generated plagiarism and citation manipulation."
                >
                  {/* Inputs */}
                  <rect x="8" y="16" width="104" height="44" fill="#F7F1EB" stroke="#1F2736" strokeWidth="3" />
                  <text x="60" y="36" textAnchor="middle" fill="#1F2736" fontSize="11" fontWeight="800">SBERT</text>
                  <text x="60" y="50" textAnchor="middle" fill="#445166" fontSize="8.5" fontWeight="700">SEMANTICS</text>

                  <rect x="8" y="80" width="104" height="44" fill="#E8DDD3" stroke="#1F2736" strokeWidth="3" />
                  <text x="60" y="100" textAnchor="middle" fill="#1F2736" fontSize="10.5" fontWeight="800">STYLOMETRY</text>
                  <text x="60" y="114" textAnchor="middle" fill="#445166" fontSize="8.5" fontWeight="700">WRITING SIGNAL</text>

                  <rect x="8" y="144" width="104" height="44" fill="#F7F1EB" stroke="#1F2736" strokeWidth="3" />
                  <text x="60" y="164" textAnchor="middle" fill="#1F2736" fontSize="10.5" fontWeight="800">GRAPHSAGE</text>
                  <text x="60" y="178" textAnchor="middle" fill="#445166" fontSize="8.5" fontWeight="700">CITATION GRAPH</text>

                  {/* Connectors */}
                  <path d="M 112 38 L 134 38 L 134 92 L 152 92" fill="none" stroke="#1F2736" strokeWidth="3" />
                  <line x1="112" y1="102" x2="152" y2="102" stroke="#D63A35" strokeWidth="3" />
                  <path d="M 112 166 L 134 166 L 134 112 L 152 112" fill="none" stroke="#1F2736" strokeWidth="3" />

                  {/* Fusion core */}
                  <rect x="152" y="64" width="94" height="76" fill="#1F2736" />
                  <text x="199" y="96" textAnchor="middle" fill="#F7F1EB" fontSize="10.5" fontWeight="800">TRUST-RISK</text>
                  <text x="199" y="112" textAnchor="middle" fill="#E86A65" fontSize="10.5" fontWeight="800">FUSION</text>

                  {/* Output lines */}
                  <path d="M 246 92 L 260 92 L 260 64 L 274 64" fill="none" stroke="#1F2736" strokeWidth="3" />
                  <path d="M 246 112 L 260 112 L 260 140 L 274 140" fill="none" stroke="#1F2736" strokeWidth="3" />

                  {/* Outputs */}
                  <rect x="274" y="38" width="78" height="52" fill="#F7F1EB" stroke="#1F2736" strokeWidth="3" />
                  <text x="313" y="60" textAnchor="middle" fill="#D63A35" fontSize="9.5" fontWeight="800">AI</text>
                  <text x="313" y="74" textAnchor="middle" fill="#1F2736" fontSize="8.5" fontWeight="800">PLAGIARISM</text>

                  <rect x="274" y="114" width="78" height="52" fill="#F7F1EB" stroke="#1F2736" strokeWidth="3" />
                  <text x="313" y="136" textAnchor="middle" fill="#D63A35" fontSize="9.5" fontWeight="800">CITATION</text>
                  <text x="313" y="150" textAnchor="middle" fill="#1F2736" fontSize="8" fontWeight="800">MANIPULATION</text>
                </svg>

                <figcaption className="border-t-2 border-ink pt-2 text-[11px] font-bold text-ink-soft">
                  Combining semantic, stylistic, and citation graph signals.
                </figcaption>
              </figure>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Patents;
