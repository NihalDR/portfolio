import React from 'react';

interface ProjectVisualProps {
  projectId: string;
  size?: 'featured' | 'card';
}

const HEIGHT_CLASS: Record<'featured' | 'card', string> = {
  featured: 'min-h-[280px] sm:min-h-[340px] lg:h-full',
  card: 'h-[230px]',
};

/**
 * Architectural blueprint system diagrams grounded in each project's real behavior.
 * Flat ink/paper/layer/accent linework — zero gradients, zero blur, zero stock photos.
 */
const ProjectVisual: React.FC<ProjectVisualProps> = ({ projectId, size = 'card' }) => {
  const height = HEIGHT_CLASS[size];

  if (projectId === 'p7') {
    // Ultimate Alarm Clock — reliable alarm & sync state diagram
    return (
      <div
        aria-hidden="true"
        className={`bp-mini-grid flex ${height} w-full flex-col justify-between p-5`}
      >
        <div className="flex items-center justify-between border-b-2 border-ink pb-2 text-[10px] font-extrabold uppercase tracking-[0.14em] text-ink-soft">
          <span>FIG 01 — Alarm Sync Architecture</span>
          <span className="text-accent">CI/CD</span>
        </div>

        <svg viewBox="0 0 380 170" className="my-auto h-auto w-full">
          {/* Flutter Client */}
          <rect x="10" y="34" width="108" height="96" fill="#F7F1EB" stroke="#1F2736" strokeWidth="3" />
          <rect x="10" y="34" width="108" height="22" fill="#1F2736" />
          <text x="64" y="49" textAnchor="middle" fill="#F7F1EB" fontSize="9.5" fontWeight="800">FLUTTER APP</text>
          <text x="64" y="86" textAnchor="middle" fill="#1F2736" fontSize="18" fontWeight="700" fontFamily="Libre Bodoni, Georgia, serif">06:30</text>
          <text x="64" y="106" textAnchor="middle" fill="#445166" fontSize="9" fontWeight="700">SHARED ALARM</text>
          <rect x="34" y="114" width="60" height="6" fill="#D63A35" />

          {/* Connectors */}
          <line x1="118" y1="68" x2="148" y2="68" stroke="#1F2736" strokeWidth="3" />
          <polygon points="148,63 158,68 148,73" fill="#1F2736" />
          <line x1="118" y1="100" x2="158" y2="100" stroke="#D63A35" strokeWidth="3" strokeDasharray="5 4" />

          {/* Sync Core */}
          <rect x="158" y="34" width="96" height="96" fill="#E8DDD3" stroke="#1F2736" strokeWidth="3" />
          <text x="206" y="64" textAnchor="middle" fill="#1F2736" fontSize="9.5" fontWeight="800">KOTLIN +</text>
          <text x="206" y="78" textAnchor="middle" fill="#1F2736" fontSize="9.5" fontWeight="800">FIREBASE</text>
          <line x1="172" y1="90" x2="240" y2="90" stroke="#1F2736" strokeWidth="2" />
          <text x="206" y="106" textAnchor="middle" fill="#445166" fontSize="8.5" fontWeight="700">HISTORY LOG</text>
          <text x="206" y="119" textAnchor="middle" fill="#445166" fontSize="8.5" fontWeight="700">TEST SUITE</text>

          {/* Output connectors */}
          <line x1="254" y1="68" x2="278" y2="68" stroke="#1F2736" strokeWidth="3" />
          <line x1="254" y1="102" x2="278" y2="102" stroke="#1F2736" strokeWidth="3" />

          {/* Targets */}
          <rect x="278" y="42" width="92" height="36" fill="#F7F1EB" stroke="#1F2736" strokeWidth="3" />
          <text x="324" y="64" textAnchor="middle" fill="#1F2736" fontSize="9" fontWeight="800">CALENDAR</text>

          <rect x="278" y="88" width="92" height="36" fill="#F7F1EB" stroke="#1F2736" strokeWidth="3" />
          <text x="324" y="110" textAnchor="middle" fill="#1F2736" fontSize="9" fontWeight="800">COMPANION</text>
        </svg>

        <div className="flex items-center justify-between border-t-2 border-ink pt-2 text-[10px] font-bold uppercase tracking-[0.1em] text-ink-soft">
          <span>CCExtractor</span>
          <span>GSoC 2026</span>
        </div>
      </div>
    );
  }

  if (projectId === 'p1') {
    // Lingam Aabharanam — Collaborative filtering e-commerce layout
    return (
      <div
        aria-hidden="true"
        className={`bp-mini-grid flex ${height} w-full flex-col justify-between p-5`}
      >
        <div className="flex items-center justify-between border-b-2 border-ink pb-2 text-[10px] font-extrabold uppercase tracking-[0.14em] text-ink-soft">
          <span>FIG 02 — Recommendation Flow</span>
          <span className="text-accent">LIVE</span>
        </div>

        <svg viewBox="0 0 380 160" className="my-auto h-auto w-full">
          {/* Matrix cells */}
          <rect x="14" y="28" width="110" height="104" fill="#F7F1EB" stroke="#1F2736" strokeWidth="3" />
          <rect x="14" y="28" width="110" height="22" fill="#1F2736" />
          <text x="69" y="43" textAnchor="middle" fill="#F7F1EB" fontSize="9" fontWeight="800">USER MATRIX</text>
          {[0, 1, 2].map((r) =>
            [0, 1, 2].map((c) => (
              <rect
                key={`${r}-${c}`}
                x={28 + c * 28}
                y={60 + r * 21}
                width="22"
                height="15"
                fill={(r + c) % 3 === 0 ? '#D63A35' : '#E8DDD3'}
                stroke="#1F2736"
                strokeWidth="2"
              />
            ))
          )}

          <line x1="124" y1="80" x2="156" y2="80" stroke="#1F2736" strokeWidth="3" />
          <polygon points="156,75 166,80 156,85" fill="#1F2736" />

          {/* Ranker */}
          <rect x="166" y="44" width="88" height="72" fill="#1F2736" />
          <text x="210" y="75" textAnchor="middle" fill="#F7F1EB" fontSize="9.5" fontWeight="800">COLLAB.</text>
          <text x="210" y="90" textAnchor="middle" fill="#E86A65" fontSize="9.5" fontWeight="800">FILTER</text>

          <line x1="254" y1="80" x2="278" y2="80" stroke="#1F2736" strokeWidth="3" />
          <polygon points="278,75 288,80 278,85" fill="#1F2736" />

          {/* Ranked catalog */}
          {[
            { y: 28, label: '#1 BANGLES', score: '0.94' },
            { y: 66, label: '#2 NECKLACE', score: '0.89' },
            { y: 104, label: '#3 EARRINGS', score: '0.86' },
          ].map((item, i) => (
            <g key={item.label}>
              <rect
                x="288"
                y={item.y}
                width="82"
                height="28"
                fill={i === 0 ? '#E8DDD3' : '#F7F1EB'}
                stroke="#1F2736"
                strokeWidth="2.5"
              />
              <text x="295" y={item.y + 18} fill="#1F2736" fontSize="8" fontWeight="800">{item.label}</text>
            </g>
          ))}
        </svg>

        <div className="flex items-center justify-between border-t-2 border-ink pt-2 text-[10px] font-bold uppercase tracking-[0.1em] text-ink-soft">
          <span>React · Supabase</span>
          <span>3rd Place Expo</span>
        </div>
      </div>
    );
  }

  if (projectId === 'p3') {
    // CMRIT College Bot
    return (
      <div
        aria-hidden="true"
        className={`bp-mini-grid flex ${height} w-full flex-col justify-between p-5`}
      >
        <div className="flex items-center justify-between border-b-2 border-ink pb-2 text-[10px] font-extrabold uppercase tracking-[0.14em] text-ink-soft">
          <span>FIG 03 — GenAI Query Pipeline</span>
          <span className="text-accent">LIVE</span>
        </div>

        <svg viewBox="0 0 380 156" className="my-auto h-auto w-full">
          <rect x="14" y="24" width="166" height="44" fill="#F7F1EB" stroke="#1F2736" strokeWidth="3" />
          <text x="26" y="42" fill="#D63A35" fontSize="8.5" fontWeight="800">QUERY</text>
          <text x="26" y="57" fill="#1F2736" fontSize="10" fontWeight="700">“Where is the AI &amp; DS lab?”</text>

          <line x1="180" y1="46" x2="212" y2="46" stroke="#1F2736" strokeWidth="3" />
          <polygon points="212,41 222,46 212,51" fill="#1F2736" />

          <rect x="222" y="24" width="144" height="44" fill="#1F2736" />
          <text x="294" y="44" textAnchor="middle" fill="#F7F1EB" fontSize="9.5" fontWeight="800">GEMINI API</text>
          <text x="294" y="58" textAnchor="middle" fill="#E86A65" fontSize="8" fontWeight="700">STRUCTURED CONTEXT</text>

          <line x1="294" y1="68" x2="294" y2="92" stroke="#1F2736" strokeWidth="3" />
          <polygon points="289,92 294,102 299,92" fill="#1F2736" />

          <rect x="44" y="102" width="322" height="38" fill="#E8DDD3" stroke="#1F2736" strokeWidth="3" />
          <text x="58" y="125" fill="#1F2736" fontSize="9.5" fontWeight="700">
            ANSWER → Institutional Knowledge Base Response
          </text>
        </svg>

        <div className="flex items-center justify-between border-t-2 border-ink pt-2 text-[10px] font-bold uppercase tracking-[0.1em] text-ink-soft">
          <span>TypeScript · React</span>
          <span>Gemini API</span>
        </div>
      </div>
    );
  }

  if (projectId === 'p6') {
    // Face Recognition Attendance System
    return (
      <div
        aria-hidden="true"
        className={`bp-mini-grid flex ${height} w-full flex-col justify-between p-5`}
      >
        <div className="flex items-center justify-between border-b-2 border-ink pb-2 text-[10px] font-extrabold uppercase tracking-[0.14em] text-ink-soft">
          <span>FIG 04 — Vision &amp; ROI Pipeline</span>
          <span>CV</span>
        </div>

        <svg viewBox="0 0 380 156" className="my-auto h-auto w-full">
          {/* ROI Bounding Frame */}
          <rect x="18" y="22" width="112" height="112" fill="#F7F1EB" stroke="#1F2736" strokeWidth="3" />
          <rect x="34" y="38" width="80" height="80" fill="#E8DDD3" stroke="#D63A35" strokeWidth="3" strokeDasharray="6 4" />
          <circle cx="74" cy="70" r="18" fill="#F7F1EB" stroke="#1F2736" strokeWidth="2.5" />
          <path d="M 52 108 Q 74 92 96 108" fill="none" stroke="#1F2736" strokeWidth="2.5" />
          <rect x="44" y="114" width="60" height="16" fill="#D63A35" />
          <text x="74" y="125" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="800">MATCHED</text>

          <line x1="130" y1="78" x2="156" y2="78" stroke="#1F2736" strokeWidth="3" />
          <polygon points="156,73 166,78 156,83" fill="#1F2736" />

          {/* Stages */}
          {[
            { y: 26, label: 'YOLOv8', sub: 'FRAME SKIP + ROI' },
            { y: 64, label: 'DEEPFACE', sub: 'EMBEDDING MATCH' },
            { y: 102, label: 'CSV LOG', sub: 'BILINGUAL UI' },
          ].map((stage, i) => (
            <g key={stage.label}>
              <rect
                x="166"
                y={stage.y}
                width="196"
                height="30"
                fill={i === 1 ? '#1F2736' : '#F7F1EB'}
                stroke="#1F2736"
                strokeWidth="3"
              />
              <text x="178" y={stage.y + 19} fill={i === 1 ? '#F7F1EB' : '#1F2736'} fontSize="9.5" fontWeight="800">
                {stage.label}
              </text>
              <text x="350" y={stage.y + 19} textAnchor="end" fill={i === 1 ? '#E86A65' : '#445166'} fontSize="8.5" fontWeight="700">
                {stage.sub}
              </text>
            </g>
          ))}
        </svg>

        <div className="flex items-center justify-between border-t-2 border-ink pt-2 text-[10px] font-bold uppercase tracking-[0.1em] text-ink-soft">
          <span>OpenCV · TensorFlow</span>
          <span>Real-Time</span>
        </div>
      </div>
    );
  }

  if (projectId === 'p5') {
    // Adaptive Timetable System
    return (
      <div
        aria-hidden="true"
        className={`bp-mini-grid flex ${height} w-full flex-col justify-between p-5`}
      >
        <div className="flex items-center justify-between border-b-2 border-ink pb-2 text-[10px] font-extrabold uppercase tracking-[0.14em] text-ink-soft">
          <span>FIG 05 — Constraint Matrix</span>
          <span className="text-accent">0 CONFLICTS</span>
        </div>

        <div className="my-auto grid grid-cols-4 gap-2">
          {['ML', 'DBMS', 'LAB', 'DSA', 'OS', 'AI', 'ML', 'SEM', 'DSA', 'LAB', 'CN', 'AI'].map(
            (slot, idx) => (
              <div
                key={idx}
                className={`border-[3px] border-ink py-2.5 text-center text-[11px] font-extrabold tracking-[0.08em] ${
                  idx === 2 || idx === 6 || idx === 9
                    ? 'bg-accent text-white'
                    : idx === 0 || idx === 5
                    ? 'bg-ink text-paper'
                    : 'bg-paper text-ink'
                }`}
              >
                {slot}
              </div>
            )
          )}
        </div>

        <div className="flex items-center justify-between border-t-2 border-ink pt-2 text-[10px] font-bold uppercase tracking-[0.1em] text-ink-soft">
          <span>Python · Flask</span>
          <span>Backtracking DSA</span>
        </div>
      </div>
    );
  }

  // p4: Student Performance Predictor
  return (
    <div
      aria-hidden="true"
      className={`bp-mini-grid flex ${height} w-full flex-col justify-between p-5`}
    >
      <div className="flex items-center justify-between border-b-2 border-ink pb-2 text-[10px] font-extrabold uppercase tracking-[0.14em] text-ink-soft">
        <span>FIG 06 — Regression Plot</span>
        <span>ML</span>
      </div>

      <svg viewBox="0 0 340 130" className="my-auto h-auto w-full">
        <line x1="28" y1="108" x2="324" y2="108" stroke="#1F2736" strokeWidth="3" />
        <line x1="28" y1="16" x2="28" y2="108" stroke="#1F2736" strokeWidth="3" />
        <line x1="36" y1="98" x2="314" y2="26" stroke="#D63A35" strokeWidth="3" strokeDasharray="7 5" />
        {[
          [48, 92], [80, 82], [108, 76], [140, 68],
          [170, 62], [204, 56], [238, 44], [272, 36], [302, 28],
        ].map(([cx, cy], idx) => (
          <rect
            key={idx}
            x={cx - 5}
            y={cy - 5}
            width="10"
            height="10"
            fill="#1F2736"
          />
        ))}
      </svg>

      <div className="flex items-center justify-between border-t-2 border-ink pt-2 text-[10px] font-bold uppercase tracking-[0.1em] text-ink-soft">
        <span>Scikit-learn · Pandas</span>
        <span>Matplotlib</span>
      </div>
    </div>
  );
};

export default ProjectVisual;
