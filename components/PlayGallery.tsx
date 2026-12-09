'use client';

import { useEffect, useRef, useState } from 'react';
import { ART, KIND_LABELS, type Art, type ArtKind } from '@/lib/play';

type Filter = 'all' | ArtKind;

export default function PlayGallery() {
  const [filter, setFilter] = useState<Filter>('all');
  const [open, setOpen] = useState<Art | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  // kinds actually in use, in the order KIND_LABELS lists them
  const kinds = (Object.keys(KIND_LABELS) as ArtKind[]).filter((k) =>
    ART.some((a) => a.kind === k)
  );
  const shown = filter === 'all' ? ART : ART.filter((a) => a.kind === filter);

  // open / close the lightbox with the native <dialog> (Escape and focus come free)
  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  if (ART.length === 0) {
    return (
      <div className="play-empty">
        <span className="resume__tag">loading sketchbook…</span>
        <span className="play-empty__name">Coming soon</span>
        <span className="resume__meta">art drops here shortly. promise.</span>
      </div>
    );
  }

  return (
    <>
      {kinds.length > 1 && (
        <div className="play-filters" role="group" aria-label="Filter the art">
          <span className="play-filters__hint" aria-hidden="true">
            pick a vibe ↷
          </span>
          {(['all', ...kinds] as Filter[]).map((f) => (
            <button
              key={f}
              type="button"
              className="play-filter"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
            >
              --{f === 'all' ? 'all' : KIND_LABELS[f]}
            </button>
          ))}
        </div>
      )}

      <ul className="play-grid">
        {shown.map((a) => (
          <li key={a.src} className="play-tile">
            <button
              type="button"
              className="play-tile__btn"
              onClick={() => setOpen(a)}
              aria-label={`Open ${a.title}`}
            >
              <img src={a.src} width={a.width} height={a.height} alt={a.alt} loading="lazy" />
              <span className="play-tile__cap">
                <span className="play-tile__meta">
                  {a.medium} · {a.year}
                </span>
                <span className="play-tile__name">{a.title}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className="play-lightbox"
        aria-label={open?.title}
        onClose={() => setOpen(null)}
        onClick={(e) => {
          // a click on the backdrop (the dialog itself, not its content) closes it
          if (e.target === e.currentTarget) setOpen(null);
        }}
      >
        {open && (
          <figure className="play-lightbox__fig">
            <img src={open.src} width={open.width} height={open.height} alt={open.alt} />
            <figcaption>
              <span className="play-tile__name">{open.title}</span>
              <span className="play-tile__meta">
                {open.medium} · {open.year}
              </span>
            </figcaption>
            <button
              type="button"
              className="play-lightbox__close"
              onClick={() => setOpen(null)}
              aria-label="Close"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" aria-hidden="true">
                <path d="M6 6L18 18M18 6L6 18" />
              </svg>
            </button>
          </figure>
        )}
      </dialog>
    </>
  );
}
