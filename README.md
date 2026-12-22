# E-volution International · website

The E-volution International website, built from the **iteration 3** designs in Figma
(file *Evolution website*, page "main designs - iteration 3").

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

| URL | File |
|---|---|
| `/` | `app/page.tsx` |
| `/about/` | `app/about/page.tsx` |
| `/services/` | `app/services/page.tsx` |
| `/work/` | `app/work/page.tsx` |
| `/work/3i-africa-summit/` | `app/work/3i-africa-summit/page.tsx` |
| `/contact/` | `app/contact/page.tsx` |

## How layout works

* **Desktop (768px and wider)** reproduces the Figma frames exactly. `html { font-size: 100vw / 1728 }`,
  so `1rem` is one design pixel of the 1728px frame, and every element is placed at its Figma
  coordinates with `<Abs x y w h>` (see `components/kit.tsx`).
* **Phones (below 768px)** drop those coordinates: each `<Abs>` falls into a single column in source
  order, photos keep their proportions and type is rescaled from its design size. Fine-tune an element
  on phones with its `m` prop (`hide`, `o` order, `fs` size in px, `al`, `mt`, `w`).
  Section-specific phone rules live at the bottom of `app/globals.css`.

## Main pieces

* `components/Shell.tsx`: header, menu, tagline badge, chapter counter, custom cursor, grain,
  the loader (once per browser session), smooth scroll, and the yellow E swipe between pages.
* `components/LogoPlay.tsx`: the playable logo hero (Home, About). Drag the globe to spin it,
  click to spill the photos, grab and throw them, click again to tuck them back. Works with touch
  and the keyboard (Enter, arrow keys).
* `components/SpinSeal.tsx`: the small globe seal in the other heroes; drag or click to spin.
* `components/PageMotion.tsx`: all scroll motion (pins, swings, stacks, fills, marquees…).
  Phones get a lighter set; `prefers-reduced-motion` turns the ambient motion off.
* `components/blocks.tsx`: shared sections (photo-in-the-E hero, outline words, wave sign-off,
  showreel, footer).
* `components/BriefForm.tsx`: the "Send the brief" form.

## Brand rules followed

* Only the official logo artwork (`public/assets/globe.png`, `wordmark.png`), never recoloured or stretched.
* Real E-volution photos only (`public/assets`).
* Only E-volution's own copy. Anything not yet supplied says "to confirm" / "to come from E-volution".

## Still to do (needs E-volution)

* **Form:** set `NEXT_PUBLIC_BRIEF_ENDPOINT` (for example a Formspree or Basin URL) at build time and
  the brief form posts there. Until then it tells visitors sending isn't switched on yet.
* Email address, office addresses, Abu Dhabi phone and email, social links.
* 3i Africa Summit challenge, approach and outcome; Advertising description; the rest of the 14 events.
* The showreel video (the play button is in place).
