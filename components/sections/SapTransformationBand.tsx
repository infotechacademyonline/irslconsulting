import Link from 'next/link';

import { Container } from '@/components/ui/Container';

const pillars = [
  {
    key: 'process',
    label: 'Process',
    tone: 'from-[#2e5fcc] to-[#4B83FC]',
    glyph: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden>
        <circle cx="5" cy="6" r="2.2" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="19" cy="6" r="2.2" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="12" cy="18" r="2.2" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M7 6h10M6.5 8 11 16M17.5 8 13 16"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    key: 'technology',
    label: 'Technology',
    tone: 'from-[#1e4bad] to-[#3a6bd6]',
    glyph: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden>
        <rect x="3.5" y="4.5" width="17" height="11" rx="1.6" stroke="currentColor" strokeWidth="1.6" />
        <path d="M8 19h8M12 15.5V19" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M7 9h10M7 12h7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    key: 'data',
    label: 'Data',
    tone: 'from-[#0ea5e9] to-[#4B83FC]',
    glyph: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden>
        <ellipse cx="12" cy="6" rx="7" ry="2.5" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M5 6v6c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V6M5 12v6c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-6"
          stroke="currentColor"
          strokeWidth="1.6"
        />
      </svg>
    ),
  },
  {
    key: 'identity',
    label: 'Identity',
    tone: 'from-[#2e5fcc] to-[#5f8bff]',
    glyph: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden>
        <circle cx="12" cy="9" r="3.2" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M5 20c.9-3.4 3.7-5.3 7-5.3s6.1 1.9 7 5.3"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    key: 'controls',
    label: 'Controls',
    tone: 'from-[#1e4bad] to-[#2e5fcc]',
    glyph: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M12 3 5 6v6c0 4.4 3 7.9 7 9 4-1.1 7-4.6 7-9V6l-7-3Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="m9 12 2.2 2.2L15 10.5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

export function SapTransformationBand() {
  return (
    <section
      aria-labelledby="sap-band-title"
      className="relative overflow-hidden border-y border-border bg-ink-2 py-16 text-white md:py-20"
    >
      <SapBg />
      <Container className="relative z-10 grid items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <span className="inline-flex items-center gap-2 font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-brand-light before:h-px before:w-6 before:bg-brand-light before:content-['']">
            Additional service
          </span>
          <h2
            id="sap-band-title"
            className="mt-4 max-w-[22ch] text-[28px] font-bold leading-tight tracking-tight text-white text-balance md:text-[40px]"
          >
            Secure-by-Design SAP Transformation.
          </h2>
          <p className="mt-5 max-w-[56ch] text-[16px] leading-relaxed text-white/75">
            Process, technology, data, identity and controls designed as one connected operating
            model — from planning through go-live and into steady-state operation.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/sap-transformation"
              className="inline-flex items-center gap-2 rounded bg-brand px-5 py-3 text-[14.5px] font-semibold text-white hover:bg-brand-deep"
            >
              Explore SAP Transformation
              <span aria-hidden>→</span>
            </Link>
            <Link
              href="/book-a-call"
              className="inline-flex items-center gap-2 rounded border-2 border-brand-light px-5 py-2.5 text-[14.5px] font-semibold text-brand-light hover:bg-white/10"
            >
              Discuss Your SAP Priorities
            </Link>
          </div>
        </div>

        <PillarRing />
      </Container>
    </section>
  );

  function PillarRing() {
    return (
      /*
       * The outer wrapper is `aspect-square` so the ring has real height
       * on every viewport. Without that it collapses to the centre badge
       * (≈130px) and the chips overlap the centre on narrow screens.
       */
      <div className="relative mx-auto aspect-square w-full max-w-[320px] sm:max-w-[400px] lg:max-w-[460px]">
        {/* Rings */}
        <svg
          aria-hidden
          focusable="false"
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 400 400"
        >
          {[180, 140, 100].map((r, i) => (
            <circle
              key={r}
              cx="200"
              cy="200"
              r={r}
              fill="none"
              stroke="#89acfc"
              strokeWidth="0.7"
              opacity={0.15 + i * 0.1}
              strokeDasharray={i === 1 ? '2 6' : undefined}
            />
          ))}
        </svg>

        {/* Centre badge */}
        <div className="absolute left-1/2 top-1/2 grid aspect-square w-[32%] max-w-[140px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-brand-light/40 bg-ink-2 shadow-[0_6px_28px_rgba(46,95,204,0.25)]">
          <div className="text-center">
            <div className="font-mono text-[8.5px] font-semibold uppercase tracking-[0.18em] text-brand-light sm:text-[9.5px]">
              SAP
            </div>
            <div className="mt-1 text-[18px] font-bold leading-none tracking-tight sm:text-[22px]">
              Transform
            </div>
          </div>
        </div>

        {/* Pillar chips, positioned around the ring */}
        <ul className="absolute inset-0">
          {pillars.map((p, i) => {
            const angle = (i / pillars.length) * Math.PI * 2 - Math.PI / 2;
            const x = 50 + Math.cos(angle) * 40;
            const y = 50 + Math.sin(angle) * 40;
            return (
              <li
                key={p.key}
                className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1 sm:gap-1.5"
                style={{ left: `${x}%`, top: `${y}%` }}
              >
                <span
                  aria-hidden
                  className={`grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-gradient-to-br ${p.tone} text-white shadow-[0_4px_14px_rgba(0,0,0,0.3)] sm:h-11 sm:w-11`}
                >
                  <span className="inline-block h-4 w-4 sm:h-5 sm:w-5">{p.glyph}</span>
                </span>
                <span className="whitespace-nowrap rounded-full border border-white/15 bg-white/5 px-2 py-0.5 font-mono text-[8.5px] font-semibold uppercase tracking-[0.1em] text-white/85 sm:px-2.5 sm:text-[9.5px]">
                  {p.label}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }
}

function SapBg() {
  return (
    <svg
      aria-hidden
      focusable="false"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-40"
      viewBox="0 0 1200 500"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <pattern id="sap-dots" width="22" height="22" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="#89acfc" opacity="0.4" />
        </pattern>
        <radialGradient id="sap-glow-2" cx="15%" cy="90%" r="45%">
          <stop offset="0%" stopColor="#4B83FC" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#4B83FC" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1200" height="500" fill="url(#sap-dots)" />
      <rect width="1200" height="500" fill="url(#sap-glow-2)" />
    </svg>
  );
}
