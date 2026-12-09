// Case studies, shared by the home page cards (components/WorkSection.tsx) and
// the case study pages (app/work/<slug>/page.tsx). Add a project here only once
// its page exists under app/work/<slug>.
//
// `live` is the deployed site. `status` is the small badge on the home card
// ("live", or "live preview" for a site that isn't on its real domain yet).

export type Work = {
  slug: string;
  name: string;
  meta: string;
  img: string;
  live: string;
  status: string;
};

export const WORK: Work[] = [
  {
    slug: 'mr-plastic-repair',
    name: 'Mr. Plastic Repair',
    meta: 'phone-first site for a Toronto bumper welding shop',
    img: '/work/mr-plastic-repair/hero-desktop.webp',
    live: 'https://www.mrplasticrepair.com',
    status: 'live',
  },
  {
    slug: 'deccan-produce',
    name: 'Deccan Produce',
    meta: 'mobile-first site for an Indian fruit exporter',
    img: '/work/deccan-produce/hero-desktop.webp',
    live: 'https://deccan-produce-website.vercel.app',
    status: 'live preview',
  },
];

export function getWork(slug: string): Work {
  const w = WORK.find((x) => x.slug === slug);
  if (!w) throw new Error(`No work entry for "${slug}"`);
  return w;
}

// "https://www.mrplasticrepair.com" -> "mrplasticrepair.com"
export function liveDomain(url: string): string {
  return new URL(url).hostname.replace(/^www\./, '');
}
