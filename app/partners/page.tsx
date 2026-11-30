import type { Metadata } from 'next';
import Link from 'next/link';

import { Container } from '@/components/ui/Container';
import { CtaBand } from '@/components/layout/CtaBand';
import { PartnerStrip } from '@/components/sections/PartnerStrip';

export const metadata: Metadata = { title: 'Partners & ecosystem' };

export default function PartnersPage() {
  return (
    <>
      <section className="py-16">
        <Container>
          <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-brand">
            Partners &amp; ecosystem
          </span>
          <h1 className="mt-3.5 max-w-[24ch] text-4xl font-bold leading-tight tracking-tight text-ink md:text-5xl">
            The ecosystem behind our delivery.
          </h1>
          <p className="mt-6 max-w-[64ch] text-[17px] leading-relaxed text-muted">
            SAP Partner leads. The wider technology and delivery partners we work with in-country
            follow below. Vendor logos will replace the text badges once display permissions are
            confirmed.
          </p>
        </Container>
      </section>
      <PartnerStrip />

      {/* SAP focus card — anchors the partner page to the SAP Transformation offering */}
      <section className="border-y border-border bg-tint py-12">
        <Container className="grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded border border-brand/25 bg-white px-3 py-1.5">
              <span
                aria-label="SAP"
                className="inline-flex h-5 items-center justify-center rounded-sm bg-gradient-to-r from-[#003D82] to-[#0FAAFF] px-1.5 text-[10.5px] font-extrabold tracking-tight text-white"
              >
                SAP
              </span>
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-ink">
                Partner
              </span>
            </div>
            <h2 className="max-w-[26ch] text-[22px] font-bold leading-tight tracking-tight text-ink md:text-[28px]">
              Deep native SAP capability, connected to the wider ecosystem.
            </h2>
            <p className="mt-3 max-w-[60ch] text-[15.5px] leading-relaxed text-ink-3">
              From S/4HANA readiness through security, GRC and post-go-live stabilization — IRSL
              leads defined SAP workstreams and extends delivery through verified specialists.
            </p>
            <Link
              href="/sap-transformation"
              className="mt-5 inline-flex items-center gap-2 rounded bg-brand px-5 py-3 text-[14.5px] font-semibold text-white hover:bg-brand-deep"
            >
              SAP Transformation Services
              <span aria-hidden>→</span>
            </Link>
          </div>
          <ul className="grid grid-cols-2 gap-2">
            {['S/4HANA Readiness', 'Fit-to-Standard', 'Security & GRC', 'BTP & Integration', 'Data Migration', 'Stabilization'].map((label) => (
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

      <CtaBand />
    </>
  );
}
