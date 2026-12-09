import Link from 'next/link';
import { WORK, liveDomain } from '@/lib/work';

// Each card opens its case study (the name is a link stretched over the whole
// card) and has its own "visit live" pill on top that opens the deployed site.
// The card is a <div>, not a <Link>, because links can't be nested.
export default function WorkSection() {
  return (
    <section className="work" aria-labelledby="work-heading">
      <p className="about__kicker" id="work-heading">Selected work</p>
      <div className="work__grid">
        {WORK.map((w) => (
          <div key={w.slug} className="work-card">
            <span className="work-card__shot">
              <img src={w.img} width={1600} height={1000} alt="" loading="lazy" />
            </span>
            <span className="work-card__tags">
              <span className="resume__tag">case study</span>
              <span className="work-card__status">
                <span className="live-dot" aria-hidden="true" />
                {w.status}
              </span>
            </span>
            <Link href={`/work/${w.slug}`} className="work-card__name">{w.name}</Link>
            <span className="resume__meta">{w.meta}</span>
            <span className="work-card__foot">
              <span className="work-card__read" aria-hidden="true">
                read case study
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12H19M13 6L19 12L13 18" />
                </svg>
              </span>
              <a
                className="work-card__visit"
                href={w.live}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit the ${w.status} ${w.name} site (opens in a new tab)`}
              >
                <span className="work-card__visit-label">visit live</span>
                <span className="work-card__visit-domain">{liveDomain(w.live)}</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M7 17L17 7M9 7H17V15" />
                </svg>
              </a>
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
