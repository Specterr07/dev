# Changelog

What changed on vpcodes.in, newest first.

## 2026-12-09

### Removed the ambient sound
- Removed the background ambience loop and its speaker toggle (bottom left):
  `components/AmbientSound.tsx`, `public/audio/ambience.mp3` and the
  `.sound-toggle` styles. The voice note stays; it no longer fires the
  `voice-note` event that used to lower the loop.

### Fixes
- Work cards sit side by side again when there's room. They were a fixed
  380px each, and two of them plus the gap (792px) never fit in the section's
  784px content box, so they always stacked. They now grow from 320px to
  380px and stack only when two don't fit, like the resume cards.
- Play: art tiles no longer get their lower half cut off when the page is
  zoomed past 100%. Each tile is now an inline-block, which a CSS column can't
  split, with a little vertical padding so the tilt and hover lift aren't
  clipped by the column.

### Live links for the case studies
- Case studies now live in `lib/work.ts` (`WORK`), with each site's `live` URL
  and a `status` badge ("live" for Mr. Plastic Repair, "live preview" for
  Deccan Produce). The home cards and both case study pages read from it.
- Work cards: a "● live" badge next to "case study", and a footer row with
  "read case study →" and a "visit live ↗" pill that opens the site in a new
  tab. The card is now a `<div>` with the name's link stretched over it, so
  the pill can be its own link. Hovering the pill fills only the pill and
  shows the domain.
- Case study pages: a "visit the live site" button under the hero chips
  (smaller on phones), a clickable browser bar with the real URL on the
  laptop screenshot, and a "see it live" card first under "Keep exploring".
- Mr. Plastic Repair's status line now says it's live at
  mrplasticrepair.com (was "working demo"). `llms.txt` updated to match.

### Play page
- Added `/play`, an art wall for drawings, renders and experiments
  (`app/play/page.tsx`, `app/play/play.css`, `components/PlayGallery.tsx`).
  - Masonry grid (3 columns, 2 on tablets, 1 on phones) of tilted outline
    tiles that straighten and fill white on hover, like the resume and work
    cards. Each tile shows the title and medium · year.
  - Click a piece to open it in a lightbox (native `<dialog>`: Escape, the ✕
    button or a click outside closes it).
  - `--all --sketches --digital --motion` filter buttons, shown only once
    there are two or more kinds of art.
  - Art is listed in `lib/play.ts` (`ART`), files in `public/play/`. With no
    entries, the page shows a dashed "Coming soon" card.
  - First piece: **5 Friends**, a digital doodle.
- A "say hi" section closes the page (`> echo "like something?"`, one
  Gaegu line, LinkedIn / GitHub / Mail links), above the usual footer.
- Nav: added a **Play** link between Work and Contact; it's white and
  underlined on `/play`.
- Added `/play` to the sitemap.

## 2026-10-18

### Planet and asteroids in the hero
- Added a dark planet with a glowing rim behind the name and 7 floating,
  tumbling asteroids (4 on phones), on a second canvas above the stars
  (`components/space.ts`). The planet rises in on arrival and sinks on
  scroll; the rocks fly outward with the warp. Mouse parallax on desktop.

### Link previews, robots.txt, sitemap and llms.txt
- Added a link-preview image, `public/og.png` (1200×630, "Option D": name,
  role and two case study cards). Source in `scripts/og/og-image.html`.
- Added Open Graph and Twitter-card tags and canonical URLs to every page
  through `socialMeta()` in the new `lib/seo.ts`. Case study pages now
  preview with their own title and description.
- Added `app/robots.ts` (`/robots.txt`, allows all crawlers and links the
  sitemap) and `app/sitemap.ts` (`/sitemap.xml`, home plus both case
  studies).
- Added `public/llms.txt`, a Markdown summary of the portfolio for LLMs.

### Nav: Work link
- Added a **Work** link to the nav bar, left of Contact
  (`components/SiteNav.tsx`).
  - Home page: smooth-scrolls to the Work section, leaving room for the fixed
    nav.
  - Case study pages: goes to `/#work`. The home page corrects the landing
    spot after the hero's scroll pinning is set up, so it doesn't stop short.
  - Clicking it closes the Contact menu if it's open.
- The Work link and the Contact menu now sit in a `.nav__links` wrapper.
- New styles in `app/globals.css`: `.nav__links` and `.nav__link`, matching
  the Contact button (size, colour, hover). It also gets Contact's taller tap
  target on tablets and phones and the same JetBrains Mono letter-spacing.

### Work section and case studies
- Added a "Selected work" section under About (`components/WorkSection.tsx`,
  `#work` anchor in `app/page.tsx`).
- Added the **Mr. Plastic Repair** case study at `/work/mr-plastic-repair`.
- Added the **Deccan Produce** case study at `/work/deccan-produce`, replacing
  its "coming soon" card. The two case studies link to each other.
- Moved the case study styles to `app/work/case-study.css` so both pages share
  them.
- The nav logo goes home from a case study page and still scrolls to the top
  on the home page.

### Docs
- `README.md` and `Context.md` now cover the Work section, the case study
  pages and the Work link.
