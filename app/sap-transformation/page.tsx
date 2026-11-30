import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import { CtaBand } from '@/components/layout/CtaBand';
import { Container } from '@/components/ui/Container';
import { imagery } from '@/lib/content/imagery';

export const metadata: Metadata = {
  title: 'SAP Transformation Services — Secure-by-Design SAP Transformation',
  description:
    'Plan, implement, secure and sustain SAP transformation with business processes, technology, data, identity and controls designed as one connected operating model.',
};

const challenges = [
  'Unclear readiness, scope and sequencing for SAP S/4HANA initiatives.',
  'Legacy process exceptions and customizations that create support and upgrade complexity.',
  'Finance and procurement processes that require stronger ownership, workflow and control design.',
  'Role, authorization, segregation-of-duties and privileged-access risks.',
  'Data migration, reconciliation and master-data governance concerns.',
  'Integration and extension decisions that lack clear ownership or lifecycle governance.',
  'Post-go-live instability, unresolved defects, control gaps and support backlogs.',
  'Limited user readiness, inconsistent training and weak operational handover.',
];

const services: Array<{ n: string; title: string; body: string; glyph: React.ReactNode }> = [
  {
    n: '01',
    title: 'Advisory & Readiness',
    body: 'Assess objectives, custom-code and data risks, control dependencies and delivery readiness. Out: a prioritized roadmap.',
    glyph: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M4 20h16M6 20V10m4 10V6m4 14v-8m4 8V13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    n: '02',
    title: 'S/4HANA Implementation',
    body: 'Greenfield, system-conversion and selective-transition support — fit-to-standard governance, design, testing, cutover, handover.',
    glyph: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden>
        <rect x="3" y="4" width="18" height="12" rx="1.6" stroke="currentColor" strokeWidth="1.6" />
        <path d="M7 20h10M12 16v4M7 9h6M7 12h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    n: '03',
    title: 'Finance & Source-to-Pay',
    body: 'R2R and S2P process, master-data ownership, workflow, reporting, access and controls designed as one coherent target process.',
    glyph: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden>
        <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.6" />
        <path d="M12 7v10M9 10h4.5a1.5 1.5 0 0 1 0 3H10a1.5 1.5 0 0 0 0 3h5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    n: '04',
    title: 'Security, Identity & GRC',
    body: 'Role architecture, Fiori authorization, SoD, privileged access, control monitoring, evidence and remediation.',
    glyph: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M12 3 5 6v6c0 4.4 3 7.9 7 9 4-1.1 7-4.6 7-9V6l-7-3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="m9 12 2.2 2.2L15 10.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    n: '05',
    title: 'BTP, Integration & Extensibility',
    body: 'Integration Suite, API and extension decisions with explicit ownership, architecture, risk and lifecycle considerations.',
    glyph: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden>
        <circle cx="5" cy="12" r="2" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="19" cy="6" r="2" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="19" cy="18" r="2" stroke="currentColor" strokeWidth="1.6" />
        <path d="M7 12h4l4-6m-8 6h4l4 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    n: '06',
    title: 'Data Migration & Analytics',
    body: 'Data ownership, cleansing, mapping, migration, validation and reconciliation — plus analytics aligned to the target model.',
    glyph: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden>
        <ellipse cx="7" cy="6" rx="4" ry="2" stroke="currentColor" strokeWidth="1.6" />
        <path d="M3 6v6c0 1.1 1.8 2 4 2M3 12v4c0 1.1 1.8 2 4 2" stroke="currentColor" strokeWidth="1.6" />
        <path d="m13 15 3-3 3 3M16 12v8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    n: '07',
    title: 'Change, Training & Adoption',
    body: 'Role-based learning, practical guidance, communications and readiness activities connected to the implemented process.',
    glyph: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden>
        <circle cx="9" cy="8" r="3" stroke="currentColor" strokeWidth="1.6" />
        <path d="M3 20c.8-3 3.1-4.8 6-4.8s5.2 1.8 6 4.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="17" cy="7" r="2" stroke="currentColor" strokeWidth="1.6" />
        <path d="M20 15c-.5-1.8-1.9-2.8-3-2.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    n: '08',
    title: 'Post-Go-Live Stabilization',
    body: 'Defect triage, access fixes, control gap closure, workflow friction removal — plus optional optimization and lifecycle support.',
    glyph: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M4 15a8 8 0 0 1 14-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="m18 6 1 4-4-1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M20 9a8 8 0 0 1-14 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="m6 18-1-4 4 1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

const focused = [
  {
    title: 'S/4HANA Readiness & Risk Diagnostic',
    body: 'A structured review of transformation scope, process, data, custom-code, security, control and delivery risks, resulting in a prioritized roadmap.',
  },
  {
    title: 'Secure Fit-to-Standard Blueprint',
    body: 'A cross-functional blueprint connecting process decisions, exceptions, roles, controls, data and integration impacts before build.',
  },
  {
    title: 'Finance & Procurement Control Modernization',
    body: 'A target-state review of Record-to-Report and Source-to-Pay processes, ownership, workflow, master data, access and controls.',
  },
  {
    title: 'SAP Security & GRC Transformation',
    body: 'A role, authorization, SoD, privileged-access and monitoring assessment aligned to the target SAP environment.',
  },
  {
    title: 'Post-Go-Live Stabilization & Value Recovery',
    body: 'A focused health assessment and prioritized recovery plan for defects, control gaps, ownership issues and operational friction.',
  },
  {
    title: 'Clean-Core & Integration Decision Assessment',
    body: 'An inventory and decision framework for extensions and interfaces, including ownership, supportability and modernization priorities.',
  },
];

const phases = [
  {
    n: '01',
    title: 'Discover',
    body: 'Clarify business priorities, current processes, landscape, risks, data, controls, stakeholders and delivery constraints.',
  },
  {
    n: '02',
    title: 'Decide',
    body: 'Resolve fit-to-standard choices, exceptions, ownership, architecture, data, role and control requirements.',
  },
  {
    n: '03',
    title: 'Design & Deliver',
    body: 'Translate decisions into configured processes, integrations, extensions, migration activities, roles, controls and enablement materials for the agreed scope.',
  },
  {
    n: '04',
    title: 'Validate',
    body: 'Test business scenarios, data reconciliation, access, controls, integrations, cutover readiness and user preparedness against defined acceptance criteria.',
  },
  {
    n: '05',
    title: 'Sustain',
    body: 'Transfer ownership, support stabilization, monitor agreed risks and define optimization or lifecycle-support priorities.',
  },
];

const whyIrsl: Array<{ title: string; body: string; glyph: React.ReactNode }> = [
  {
    title: 'Security and controls, embedded early',
    body: 'Identity, authorization, SoD, privacy, logging and evidence sit in the process and technology design — not after go-live.',
    glyph: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M12 3 5 6v6c0 4.4 3 7.9 7 9 4-1.1 7-4.6 7-9V6l-7-3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'Business and technical decisions, connected',
    body: 'Process ownership, data, integration, testing and support — handled as one conversation, not five parallel ones.',
    glyph: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden>
        <circle cx="6" cy="6" r="2" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="18" cy="6" r="2" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="6" cy="18" r="2" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="18" cy="18" r="2" stroke="currentColor" strokeWidth="1.6" />
        <path d="M8 6h8M8 18h8M6 8v8M18 8v8" stroke="currentColor" strokeWidth="1.3" />
      </svg>
    ),
  },
  {
    title: 'Evidence-led, not opinion-led',
    body: 'Verified facts, assumptions and recommendations are labelled separately. Every engagement ties to explicit acceptance criteria.',
    glyph: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M6 4h9l4 4v12H6z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M15 4v4h4" stroke="currentColor" strokeWidth="1.6" />
        <path d="m9 13 2 2 4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'Controlled specialist coverage',
    body: 'Named leads for every workstream. Partner and associate coverage is transparent when it adds real value.',
    glyph: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden>
        <circle cx="9" cy="9" r="3" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="17" cy="8" r="2.5" stroke="currentColor" strokeWidth="1.6" />
        <path d="M3 20c.9-3 3.2-4.6 6-4.6s5.1 1.6 6 4.6M14.5 20c.5-2.3 2-3.5 3.5-3.5s3 1.2 3.5 3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Lifecycle perspective',
    body: 'Build decisions are evaluated against supportability, governance, release readiness and day-two ownership.',
    glyph: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M4 15a8 8 0 0 1 14-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="m18 6 1 4-4-1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M20 9a8 8 0 0 1-14 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="m6 18-1-4 4 1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'Practical enablement',
    body: 'Role-based training and operational handover, so your team can run the new environment responsibly.',
    glyph: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M3 7 12 3l9 4-9 4-9-4Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M7 10v5c0 1.7 2.2 3 5 3s5-1.3 5-3v-5" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M21 7v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
];

const triggers = [
  {
    title: 'You are preparing for SAP S/4HANA',
    body: 'You need an independent view of scope, readiness, risk, data, custom code, controls and the decisions required before mobilization.',
  },
  {
    title: 'Your programme is already in design or build',
    body: 'Security, roles, controls, integrations or data governance need to be aligned with the evolving process design.',
  },
  {
    title: 'Finance or procurement needs modernization',
    body: 'Process fragmentation, manual exceptions, master-data issues or control weaknesses require a connected target-state design.',
  },
  {
    title: 'The SAP environment has integration or extension sprawl',
    body: 'Interfaces and custom solutions need clearer ownership, architecture decisions and lifecycle governance.',
  },
  {
    title: 'You are experiencing post-go-live instability',
    body: 'Role defects, workflow friction, unresolved controls, data issues or weak support ownership are limiting adoption and confidence.',
  },
  {
    title: 'Audit or cyber findings expose wider design problems',
    body: 'Remediation needs to address root causes across process, identity, data and technology — not only close individual findings.',
  },
];

const faqs = [
  {
    q: 'Does IRSL replace our existing SAP implementation partner?',
    a: 'Not necessarily. IRSL can lead defined workstreams, provide specialist delivery or assurance, or work alongside an existing systems integrator. Responsibilities and decision rights are agreed at the start.',
  },
  {
    q: 'Do you provide security-only SAP services?',
    a: 'Yes. SAP security, identity and GRC remain core IRSL services. The additional transformation service allows those capabilities to be integrated with broader process, data, technology and lifecycle requirements when appropriate.',
  },
  {
    q: 'Can IRSL support both implementation and post-go-live work?',
    a: 'Yes, for agreed workstreams with confirmed delivery leadership and capacity. Services can range from readiness and blueprinting to implementation support, stabilization, optimization and lifecycle support.',
  },
  {
    q: 'Do you guarantee compliance or a clean core?',
    a: 'No responsible provider can guarantee those outcomes through technology alone. IRSL designs and implements agreed governance, access, control, extension and monitoring requirements; effectiveness also depends on data, decisions and ongoing operation.',
  },
  {
    q: 'How do we begin?',
    a: 'Begin with a focused conversation about the business trigger, current SAP landscape, affected processes, risks, timing and decision owners. IRSL can then recommend an appropriate diagnostic, blueprint or delivery scope.',
  },
];

export default function SapTransformationPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-border py-14 md:py-20">
        <HeroBg />
        <Container className="relative z-10 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-brand/25 bg-tint px-3.5 py-2 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-brand-deep">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-brand" />
              SAP Transformation Services
            </span>
            <h1 className="mt-5 max-w-[24ch] text-[32px] font-bold leading-[1.08] tracking-tight text-ink text-balance sm:text-[40px] md:text-[48px] lg:text-[54px]">
              Secure-by-Design SAP Transformation.
            </h1>
            <p className="mt-5 text-[18px] font-medium leading-snug tracking-tight text-ink-3 sm:text-[20px]">
              Modernize critical SAP processes while integrating technology, data, security and
              controls from planning through operation.
            </p>
            <p className="mt-5 max-w-[64ch] text-[16px] leading-relaxed text-muted sm:text-[17px]">
              IRSL Consulting helps organizations plan, implement, secure and sustain defined SAP
              transformation workstreams. We connect business-process design, SAP architecture,
              data, identity, controls, testing and adoption so that the target environment is
              usable, supportable and governed after go-live.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/book-a-call"
                className="inline-flex items-center gap-2 rounded bg-brand px-6 py-3.5 text-[15px] font-semibold text-white transition hover:bg-brand-deep"
              >
                Discuss Your SAP Priorities
                <span aria-hidden>→</span>
              </Link>
              <Link
                href="/solutions"
                className="inline-flex items-center gap-2 rounded border-2 border-brand px-5 py-3 text-[15px] font-semibold text-brand transition hover:bg-tint hover:text-brand-deep"
              >
                Explore Our SAP Services
              </Link>
            </div>
          </div>

          <aside aria-label="Our difference" className="relative">
            <div className="relative overflow-hidden rounded-lg border border-border shadow-[0_10px_40px_rgba(0,0,0,0.08)]">
              <div className="relative aspect-[16/10] w-full sm:aspect-[4/3] lg:aspect-[4/5]">
                <Image
                  src={imagery.enterpriseData.src}
                  alt={imagery.enterpriseData.alt}
                  fill
                  sizes="(min-width: 1024px) 420px, 100vw"
                  className="object-cover"
                  priority
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-ink-2 via-ink-2/60 to-ink-2/10"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-7">
                <h4 className="mb-2 font-mono text-[10.5px] font-medium uppercase tracking-[0.16em] text-brand-light">
                  Our difference
                </h4>
                <p className="text-[18px] font-semibold leading-snug text-white sm:text-[20px]">
                  Security and governance aren&rsquo;t post-go-live cleanup.
                </p>
                <p className="mt-2 text-[13.5px] leading-relaxed text-white/80">
                  They&rsquo;re designed with the process, data and technology decisions that shape
                  the SAP environment.
                </p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {['Process', 'Technology', 'Data', 'Identity', 'Controls'].map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-white/25 bg-white/10 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-white backdrop-blur"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </Container>
      </section>

      {/* CHALLENGES */}
      <section className="border-b border-border py-16 md:py-20">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <div className="relative mb-7 overflow-hidden rounded-lg border border-border">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={imagery.analyticsScreens.src}
                  alt={imagery.analyticsScreens.alt}
                  fill
                  sizes="(min-width: 1024px) 480px, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
            <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-brand">
              The challenge
            </span>
            <h2 className="mt-3 max-w-[22ch] text-[26px] font-bold leading-tight tracking-tight text-ink text-balance md:text-[34px]">
              More than a technical migration.
            </h2>
            <p className="mt-4 max-w-[56ch] text-[15.5px] leading-relaxed text-ink-3">
              A system goes live on schedule and still carries fragmented processes, unclear data
              ownership, brittle integrations and excessive access. We bring those decisions into
              one transformation model.
            </p>
            <div className="mt-6 rounded-lg border border-brand/25 bg-tint px-5 py-4">
              <div className="mb-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-brand-deep">
                The goal
              </div>
              <p className="text-[14.5px] leading-relaxed text-ink">
                Process, technology, data, access and controls — tested, accepted and operated
                together.
              </p>
            </div>
          </div>
          <ul className="grid gap-px border border-border bg-border sm:grid-cols-2">
            {challenges.map((c) => (
              <li key={c} className="flex gap-3 bg-white p-5 text-[14px] leading-relaxed text-ink-3">
                <span aria-hidden className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                {c}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* SERVICES */}
      <section className="border-b border-border bg-panel py-16 md:py-20">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div>
              <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-brand">
                Services
              </span>
              <h2 className="mt-3.5 max-w-[24ch] text-[26px] font-bold leading-tight tracking-tight text-ink text-balance md:text-[36px]">
                Our SAP transformation services.
              </h2>
            </div>
            <p className="max-w-[60ch] text-[15.5px] leading-relaxed text-muted">
              IRSL leads defined workstreams and extends delivery coverage through verified
              specialists and delivery partners where required. Scope, responsibilities and
              acceptance criteria are agreed for each engagement.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <article
                key={s.n}
                className="group relative flex flex-col bg-white p-6 transition hover:bg-tint/40"
              >
                <div className="mb-5 flex items-start justify-between">
                  <span className="grid h-10 w-10 place-items-center rounded-lg bg-tint text-brand transition group-hover:bg-white">
                    <span className="inline-block h-5 w-5">{s.glyph}</span>
                  </span>
                  <span className="font-mono text-[10.5px] font-semibold tracking-[0.14em] text-brand">
                    {s.n}
                  </span>
                </div>
                <h3 className="mb-3 text-[15.5px] font-bold leading-tight tracking-tight text-ink text-balance">
                  {s.title}
                </h3>
                <p className="text-[13px] leading-relaxed text-muted">{s.body}</p>
              </article>
            ))}
          </div>

          <div className="mt-7 rounded-lg border border-brand/25 bg-tint px-6 py-5">
            <div className="mb-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-brand-deep">
              Capability principle
            </div>
            <p className="text-[14.5px] leading-relaxed text-ink-3">
              IRSL proposes only the workstreams for which accountable delivery leadership,
              specialist capacity and quality oversight are confirmed.
            </p>
          </div>
        </Container>
      </section>

      {/* FOCUSED WAYS TO BEGIN */}
      <section className="border-b border-border py-16 md:py-20">
        <Container>
          <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-brand">
            Entry points
          </span>
          <h2 className="mt-3.5 max-w-[26ch] text-[26px] font-bold leading-tight tracking-tight text-ink text-balance md:text-[36px]">
            Focused ways to begin.
          </h2>
          <p className="mt-4 max-w-[62ch] text-[15.5px] leading-relaxed text-muted">
            Organizations do not always need to begin with a full implementation. IRSL offers
            focused engagements that create the evidence and decisions required for the next stage.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {focused.map((f) => (
              <article
                key={f.title}
                className="rounded-lg border border-border bg-white p-6 transition hover:border-brand/40 hover:shadow-[0_4px_16px_rgba(0,0,0,0.04)]"
              >
                <h3 className="mb-3 text-[16px] font-bold leading-tight tracking-tight text-ink text-balance">
                  {f.title}
                </h3>
                <p className="text-[13.5px] leading-relaxed text-muted">{f.body}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* HOW WE WORK */}
      <section className="border-b border-border bg-panel py-16 md:py-20">
        <Container>
          <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-brand">
            How we work
          </span>
          <h2 className="mt-3.5 max-w-[26ch] text-[26px] font-bold leading-tight tracking-tight text-ink text-balance md:text-[36px]">
            Five phases. One accountable team.
          </h2>
          <p className="mt-4 max-w-[62ch] text-[15.5px] leading-relaxed text-muted">
            Our delivery approach aligns business, technical and control decisions throughout the
            engagement. The exact activities depend on scope, landscape, delivery method and client
            readiness.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-5">
            {phases.map((p) => (
              <div key={p.n} className="bg-white p-6">
                <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-brand">
                  Phase {p.n}
                </div>
                <h4 className="mb-2 mt-3 text-[17px] font-bold tracking-tight text-ink">
                  {p.title}
                </h4>
                <p className="text-[13px] leading-relaxed text-muted">{p.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* WHY IRSL */}
      <section className="border-b border-border py-16 md:py-20">
        <Container>
          <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-brand">
            Why IRSL Consulting
          </span>
          <h2 className="mt-3.5 max-w-[26ch] text-[26px] font-bold leading-tight tracking-tight text-ink text-balance md:text-[36px]">
            What you get, engagement after engagement.
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {whyIrsl.map((w) => (
              <div key={w.title} className="bg-white p-6">
                <span className="mb-4 inline-grid h-10 w-10 place-items-center rounded-lg bg-tint text-brand">
                  <span className="inline-block h-5 w-5">{w.glyph}</span>
                </span>
                <h3 className="mb-2 text-[15.5px] font-bold tracking-tight text-ink text-balance">
                  {w.title}
                </h3>
                <p className="text-[13.5px] leading-relaxed text-muted">{w.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* WHEN TO ENGAGE */}
      <section className="border-b border-border bg-ink-2 py-16 text-white md:py-20">
        <Container>
          <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-brand-light">
            When to engage IRSL
          </span>
          <h2 className="mt-3.5 max-w-[26ch] text-[26px] font-bold leading-tight tracking-tight text-white text-balance md:text-[36px]">
            Six signals your SAP conversation needs a second opinion.
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-7 sm:grid-cols-2">
            {triggers.map((t) => (
              <div key={t.title} className="border-l-2 border-brand-light/40 pl-5">
                <h3 className="mb-2 text-[16px] font-bold tracking-tight text-white">{t.title}</h3>
                <p className="text-[14px] leading-relaxed text-white/75">{t.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-20">
        <Container>
          <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-brand">
            Frequently asked questions
          </span>
          <h2 className="mt-3.5 mb-8 max-w-[24ch] text-[26px] font-bold leading-tight tracking-tight text-ink text-balance md:text-[36px]">
            Answers before the first conversation.
          </h2>
          <div className="overflow-hidden rounded-lg border border-border">
            {faqs.map((f, i) => (
              <details
                key={f.q}
                className="group border-b border-border bg-white last:border-0 open:bg-panel/50"
                open={i === 0}
              >
                <summary className="flex cursor-pointer items-center justify-between gap-5 px-6 py-5 text-[16px] font-semibold tracking-tight text-ink marker:content-['']">
                  {f.q}
                  <span
                    aria-hidden
                    className="font-mono text-[18px] text-brand transition group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="max-w-[82ch] px-6 pb-6 text-[15px] leading-relaxed text-muted">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}

function HeroBg() {
  return (
    <svg
      aria-hidden
      focusable="false"
      className="pointer-events-none absolute -right-20 -top-10 z-0 h-[420px] w-[420px] opacity-60 md:-right-10 md:h-[520px] md:w-[520px]"
      viewBox="0 0 500 500"
    >
      <defs>
        <radialGradient id="sap-glow" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#4B83FC" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#4B83FC" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="250" cy="250" r="230" fill="url(#sap-glow)" />
      {[220, 170, 120, 70].map((r, i) => (
        <circle
          key={r}
          cx="250"
          cy="250"
          r={r}
          fill="none"
          stroke="#2e5fcc"
          strokeWidth="0.75"
          opacity={0.15 + i * 0.1}
          strokeDasharray={i % 2 === 0 ? undefined : '3 6'}
        />
      ))}
      {/* Stacked-layer glyph: process → technology → data → identity → controls */}
      <g transform="translate(250 250)" opacity="0.75">
        {[-60, -30, 0, 30, 60].map((y, i) => (
          <rect
            key={y}
            x={-70 + i * 4}
            y={y - 10}
            width={140 - i * 8}
            height="20"
            rx="3"
            fill="none"
            stroke="#2e5fcc"
            strokeWidth="1.25"
            opacity={0.3 + i * 0.12}
          />
        ))}
      </g>
    </svg>
  );
}
