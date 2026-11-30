import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import { CtaBand } from '@/components/layout/CtaBand';
import { EngageGrid } from '@/components/sections/EngageGrid';
import { SolutionsGrid } from '@/components/sections/SolutionsGrid';
import { Container } from '@/components/ui/Container';
import { imagery } from '@/lib/content/imagery';

export const metadata: Metadata = {
  title: 'Solutions — Nine of the problems we solve most often',
  description:
    'The nine anchor business problems IRSL Consulting solves — from access risk to platform security — plus the adjacent risk, audit and compliance work we take on.',
};

export default function SolutionsPage() {
  return (
    <>
      {/* Hero with real imagery */}
      <section className="relative overflow-hidden border-b border-border py-14 md:py-20">
        <div className="pointer-events-none absolute inset-0 z-0">
          <Image
            src={imagery.complianceDocuments.src}
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-20"
            aria-hidden
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/85 to-white/40" />
        </div>
        <Container className="relative z-10 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div>
            <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-brand">
              Solutions
            </span>
            <h1 className="mt-3 max-w-[22ch] text-[32px] font-bold leading-tight tracking-tight text-ink text-balance sm:text-[42px] md:text-[52px]">
              Nine of the problems we solve most often.
            </h1>
            <p className="mt-5 max-w-[60ch] text-[16px] leading-relaxed text-muted sm:text-[17px]">
              From access risk and SoD to platform security — plus the adjacent risk, audit and
              compliance work we take on. Every solution ties to the Nigerian circular or framework
              your examiner will quote back to you.
            </p>
          </div>
          <div className="hidden lg:block">
            <div className="grid grid-cols-3 gap-2">
              {[
                'Access Risk',
                'Controls',
                'Audit',
                'ERM',
                'IAM',
                '3rd-Party',
                'Threats',
                'Data',
                'Platform',
              ].map((label) => (
                <span
                  key={label}
                  className="rounded border border-brand/20 bg-white px-2.5 py-2 text-center font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-brand-deep"
                >
                  {label}
                </span>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <SolutionsGrid />

      {/*
       * SAP Transformation Services — additional standalone service.
       * Sits beside the nine solutions, not inside them. Links to its own
       * dedicated page at /sap-transformation.
       */}
      <section className="border-y border-border bg-tint py-14 md:py-16">
        <Container className="grid items-end gap-10 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-brand-deep">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-brand" />
              Additional service
            </span>
            <h2 className="mt-3.5 max-w-[22ch] text-[26px] font-bold leading-tight tracking-tight text-ink text-balance md:text-[34px]">
              SAP Transformation Services.
            </h2>
            <p className="mt-4 max-w-[62ch] text-[16px] leading-relaxed text-ink-3">
              Plan, implement, secure and sustain SAP transformation with business processes,
              technology, data, identity and controls designed as one connected operating model.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/sap-transformation"
                className="inline-flex items-center gap-2 rounded bg-brand px-5 py-3 text-[14.5px] font-semibold text-white hover:bg-brand-deep"
              >
                Explore SAP Transformation Services
                <span aria-hidden>→</span>
              </Link>
              <Link
                href="/book-a-call"
                className="inline-flex items-center gap-2 rounded border-2 border-brand px-5 py-2.5 text-[14.5px] font-semibold text-brand hover:bg-white"
              >
                Discuss Your SAP Priorities
              </Link>
            </div>
          </div>

          <ul className="grid grid-cols-2 gap-2 self-center">
            {['Advisory & Readiness', 'S/4HANA Implementation', 'Finance & S2P', 'Security, Identity & GRC', 'BTP & Integration', 'Data & Analytics', 'Change & Adoption', 'Stabilization'].map((label) => (
              <li
                key={label}
                className="rounded border border-brand/20 bg-white px-3 py-2 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-brand-deep"
              >
                {label}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <EngageGrid />
      <CtaBand />
    </>
  );
}
