// Art shown on /play (app/play/page.tsx).
//
// To add a piece:
//   1. Put the file in public/play/ (webp, jpg, png or gif; keep it under ~1 MB,
//      about 1600 px on the long side is plenty).
//   2. Add an entry below. Newest first: the page shows them in this order.
//   3. width and height are the file's real pixel size. They stop the grid
//      jumping while images load and keep each tile's shape.
//
// `kind` drives the filter buttons. A filter only appears once at least one
// piece uses it, and the row hides itself until there are two or more kinds.

export type ArtKind = 'sketch' | 'digital' | 'motion';

export type Art = {
  src: string; // path under public/, e.g. '/play/moon-sketch.webp'
  title: string;
  medium: string; // e.g. 'ink on paper', 'procreate', 'blender'
  year: number;
  kind: ArtKind;
  width: number;
  height: number;
  alt: string; // what the piece shows, for screen readers
};

export const ART: Art[] = [
  {
    src: '/play/5-friends.webp',
    title: '5 Friends',
    medium: 'digital doodle',
    year: 2026,
    kind: 'digital',
    width: 1414,
    height: 2000,
    alt: 'Handwritten note in red, black and blue on white: "Imagine having 5 friends, each good at a skill you want." A yellow and red corner adds: "Best part is: they are identical to your best buddies."',
  },
];

export const KIND_LABELS: Record<ArtKind, string> = {
  sketch: 'sketches',
  digital: 'digital',
  motion: 'motion',
};
