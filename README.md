# E-volution International · website

The E-volution International website, built from the **iteration 3** designs in Figma
(file _Evolution website_, page "main designs - iteration 3").

Next.js 15 (App Router) + TypeScript, GSAP + ScrollTrigger for motion, Lenis for smooth scrolling.
It exports to a plain static site, so it can be hosted anywhere (Vercel, Netlify, cPanel, S3…).

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site written to /out
npm start          # serves /out locally
```

## Pages

| URL                       | File                                 |
| ------------------------- | ------------------------------------ |
| `/`                       | `app/page.tsx`                       |
| `/about/`                 | `app/about/page.tsx`                 |
| `/services/`              | `app/services/page.tsx`              |
| `/work/`                  | `app/work/page.tsx`                  |
| `/work/3i-africa-summit/` | `app/work/3i-africa-summit/page.tsx` |
| `/contact/`               | `app/contact/page.tsx`               |

## Project structure

```
app/                     one folder per page (the URL), plus layout.tsx (fonts, styles, site frame)
content/                 the words, lists and photo names for each page: edit text here
  home.ts  about.ts  services.ts  work.ts
  site.ts                nav links, menu captions, contact details, showreel shots
components/
  ui/                    building blocks: kit.tsx (<Abs>, <Sec>, <T>, colours…), TLink.tsx (links with the page swipe)
  sections/              sections used on several pages: HeroE, Outline, Wave, Reel, WallSlogan, Footer
  interactive/           things you play with: LogoPlay, SpinSeal, ReelPlayer, BriefForm
  patterns/              office patterns from the E-volution office murals: drips, shards, stripes, dots
  layout/                the site frame around every page
    Shell.tsx            puts the frame together
    Loader.tsx  Menu.tsx  Cursor.tsx
    useSmoothScroll.ts  useHeaderHide.ts  usePageTransitions.ts
  motion/                scroll and ambient animation
    PageMotion.tsx       runs the effects for a page, in order
    utils.ts             shared helpers (E shapes, photo wipe, text swap)
    effects/             one file per family of effects:
      pins.ts            pinned scroll stories (showreel, services E, events, years, event types)
      sectionTransition.ts  the E reveal between sections
      heroes.ts  text.ts  parallax.ts  ambient.ts  chapters.ts
lib/env.ts               small shared helpers (breakpoint, design pixel, reduced motion)
styles/                  CSS by area, loaded in order from app/layout.tsx
  base  layout  header  cursor  loader  menu  transitions  sections  logo-play  reel-player  patterns
public/assets/           official logo artwork, E-volution photos, placeholder showreel
tools/showreel/          how the placeholder showreel was made
```

**Changing text or photos:** edit the matching file in `content/` (or the page in `app/` for one-off lines).
**Changing an animation:** find its class name on the section, then the effect with that class in
`components/motion/effects/` (each file lists what it covers at the top).

## How layout works

- **Desktop (768px and wider)** reproduces the Figma frames exactly. `html { font-size: 100vw / 1728 }`,
  so `1rem` is one design pixel of the 1728px frame, and every element is placed at its Figma
  coordinates with `<Abs x y w h>` (see `components/ui/kit.tsx`).
- **Phones (below 768px)** drop those coordinates: each `<Abs>` falls into a single column in source
  order, photos keep their proportions and type is rescaled from its design size. Fine-tune an element
  on phones with its `m` prop (`hide`, `o` order, `fs` size in px, `al`, `mt`, `w`).
  Phone CSS sits in each style file, next to the desktop rules it adjusts.

## Main pieces

- **Playable logo** (`interactive/LogoPlay.tsx`, Home and About): drag the globe to spin it, click to
  spill the photos, grab and throw them, click again to tuck them back. Works with touch and the
  keyboard (Enter, arrow keys). Scrolling flies the view into the globe.
- **Seal** (`interactive/SpinSeal.tsx`): the small globe in the other heroes; drag or click to spin.
- **Motion** (`motion/`): phones get a lighter set; `prefers-reduced-motion` turns the ambient motion off.
- **Showreel player** (`interactive/ReelPlayer.tsx`): opens from any `data-reel` element.
- **Brief form** (`interactive/BriefForm.tsx`).

## Office patterns

Taken from the murals at E-volution's Accra office. Each pattern has one job, so they never feel random:

- **Drips:** paint from one section running down over the next (`EdgeDrips`), or off the bottom of a chunk (`ChunkDrips`).
- **Shards:** peeking out from behind a photo or chunk.
- **Curved stripes:** sweeping out of one corner.
- **Dots:** a small marker stuck on an edge.
- **Wall slogans:** NO EXCUSES (Home) and GO BIG OR GO HOME (About), in Bebas Neue (SIL Open Font License).

Only the brand colours. On phones only the drips and the slogans stay.

## Code style

Formatted with Prettier: `npm run format`. Type check: `npm run typecheck`.

## Brand rules followed

- Only the official logo artwork (`public/assets/globe.png`, `wordmark.png`), never recoloured or stretched.
- Real E-volution photos only (`public/assets`).
- Only E-volution's own copy. Anything not yet supplied says "to confirm" / "to come from E-volution".

## Still to do (needs E-volution)

- **Form:** set `NEXT_PUBLIC_BRIEF_ENDPOINT` (for example a Formspree or Basin URL) at build time and
  the brief form posts there. Until then it tells visitors sending isn't switched on yet.
- Email address, office addresses, Abu Dhabi phone and email, social links.
- 3i Africa Summit challenge, approach and outcome; Advertising description; the rest of the 14 events.
- The showreel video (the play button is in place).
