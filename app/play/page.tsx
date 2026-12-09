import type { Metadata } from 'next';
import PlayGallery from '@/components/PlayGallery';
import SiteFooter from '@/components/SiteFooter';
import { socialMeta } from '@/lib/seo';
import './play.css';

const TITLE = 'Play · Vivek Patel';
// Same links as the nav's Contact menu (components/SiteNav.tsx).
const LINKS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/vivek-patel-v7/' },
  { label: 'GitHub', href: 'https://github.com/Specterr07' },
  { label: 'Mail', href: 'mailto:patelvivek.v7@gmail.com' },
];

const DESCRIPTION = "Art, sketches and experiments Vivek makes when he isn't shipping code.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  ...socialMeta({ title: TITLE, description: DESCRIPTION, path: '/play' }),
};

// The art itself lives in lib/play.ts (ART); files go in public/play/.
export default function PlayPage() {
  return (
    <main className="play">
      <header className="play-hero">
        <p className="about__kicker">&gt; ls ./play</p>
        <h1 className="play-hero__title">Play</h1>
        <p className="play-hero__lead">Things I draw, render and doodle when I&apos;m not shipping code.</p>
      </header>

      <PlayGallery />

      <section className="play-hi" aria-labelledby="play-hi-heading">
        <p className="about__kicker">&gt; echo &quot;like something?&quot;</p>
        <p className="play-hi__line" id="play-hi-heading">
          Say hi — I&apos;m always up for a chat.
        </p>
        <div className="play-hi__links">
          {LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target={l.href.startsWith('http') ? '_blank' : undefined}
              rel={l.href.startsWith('http') ? 'noreferrer' : undefined}
            >
              {l.label} ↗
            </a>
          ))}
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
