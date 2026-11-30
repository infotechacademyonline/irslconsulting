/**
 * Central imagery library.
 *
 * We serve real photography from Unsplash's CDN rather than hand-rolled SVGs
 * everywhere. Each entry names the concept the image stands for so callers
 * never hard-code a photo id — swap the URL here and every use updates.
 *
 * All URLs use Unsplash's `auto=format&fit=crop` pipeline so the CDN picks
 * AVIF/WebP for the viewer, and Next's remote image optimiser caches the
 * result at `images.unsplash.com` (allowlisted in `next.config.mjs` and in
 * the CSP `img-src` in `middleware.ts`).
 *
 * Unsplash licence is permissive for commercial use; attribution is optional
 * but considered best practice — carry the author credit next to any image
 * where editorial context calls for it.
 */

interface ImageRef {
  src: string;
  alt: string;
  credit?: { name: string; href: string };
}

const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const imagery = {
  // A boardroom-style meeting — plays as "the practice at work"
  teamMeeting: {
    src: u('photo-1521737604893-d14cc237f11d'),
    alt: 'Advisory team working through a client engagement',
    credit: { name: 'Annie Spratt', href: 'https://unsplash.com/@anniespratt' },
  } satisfies ImageRef,

  // Business discussion, professional context
  advisorySession: {
    src: u('photo-1600880292203-757bb62b4baf'),
    alt: 'Two advisors reviewing a report at a desk',
    credit: { name: 'Jason Goodman', href: 'https://unsplash.com/@jasongoodman_youxventures' },
  } satisfies ImageRef,

  // Analytics / dashboards — signals "technology & data"
  analyticsScreens: {
    src: u('photo-1551288049-bebda4e38f71'),
    alt: 'Multiple analytics dashboards on a screen',
    credit: { name: 'Carlos Muza', href: 'https://unsplash.com/@kmuza' },
  } satisfies ImageRef,

  // Data server / infrastructure — for SAP / platform context
  enterpriseData: {
    src: u('photo-1558494949-ef010cbdcc31'),
    alt: 'Illuminated enterprise server rack',
    credit: { name: 'Taylor Vick', href: 'https://unsplash.com/@tvick' },
  } satisfies ImageRef,

  // Lagos street / skyline — "we are on the ground in Nigeria"
  lagosCity: {
    src: u('photo-1580501170888-80668882ca0c'),
    alt: 'Lagos cityscape at dusk',
    credit: { name: 'Nupo Deyon Daniel', href: 'https://unsplash.com/@nupodaniel' },
  } satisfies ImageRef,

  // Compliance / documents — for solutions / audit context
  complianceDocuments: {
    src: u('photo-1450101499163-c8848c66ca85'),
    alt: 'Compliance workbook open on a desk with a pen',
    credit: { name: 'Mikaela Shannon', href: 'https://unsplash.com/@mikaelashannon' },
  } satisfies ImageRef,

  // Code / transformation — for the SAP page
  transformation: {
    src: u('photo-1573164713714-d95e436ab8d6'),
    alt: 'Diverse business team collaborating around a laptop',
    credit: { name: 'NESA by Makers', href: 'https://unsplash.com/@nesabymakers' },
  } satisfies ImageRef,

  // Night cityscape / connected systems
  connectedCity: {
    src: u('photo-1519452635265-7b1fbfd1e4e0'),
    alt: 'Night cityscape with connected light trails',
    credit: { name: 'Denys Nevozhai', href: 'https://unsplash.com/@dnevozhai' },
  } satisfies ImageRef,
} as const;

export type ImageryKey = keyof typeof imagery;
