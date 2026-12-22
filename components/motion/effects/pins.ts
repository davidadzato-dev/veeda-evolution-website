/**
 * Pinned scroll stories (desktop): the section holds still while scrolling drives what happens inside it.
 *   reelPin      Home, Services: the showreel tile opens up to fill the screen
 *   casesPin     Home "Case studies": one E morphs and recolours through the case studies; photo and details follow
 *   eventsPin    Home "Our work": the event names scroll through; the sharp one sets the photo and details
 *   yearsPin     About "Since 2010": the years roll through; the photo and caption follow
 *   typesPin     Work "Events by type": the highlight steps down the types; photo, heading and event follow
 */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { E_SHAPES, focusLine, swapText, wipePhoto, type MotionCtx } from '../utils';

export function reelPin({ $, $$ }: MotionCtx) {
  $$('.reelTile').forEach(t =>
    gsap.fromTo(
      t,
      { scale: 1 },
      {
        scale: 1.35,
        transformOrigin: '100% 100%',
        scrollTrigger: { trigger: t, start: 'top 90%', end: 'bottom 30%', scrub: true },
      },
    ),
  );
  $$('.reelFull').forEach(r => {
    const sec = r.closest('.sec')!;
    const rest = [...sec.children].filter(c => c !== r);
    gsap
      .timeline({ scrollTrigger: { trigger: sec, start: 'top top', end: '+=100%', pin: true, scrub: 0.5 } })
      .fromTo(
        r,
        { clipPath: 'inset(24% 30% 24% 30%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 1, ease: 'power2.inOut' },
      )
      .fromTo($('.ph', r), { scale: 1.3 }, { scale: 1, duration: 1, ease: 'power2.inOut' }, 0)
      .fromTo(rest, { opacity: 0 }, { opacity: 1, duration: 0.3, stagger: 0.02 }, 0.75);
  });
}

export function casesPin({ $, $$, rem }: MotionCtx) {
  $$('.casePin').forEach(sec => {
    const E = $('.svM', sec),
      services = $$('.svL', sec),
      dots = $$('.svDots i', sec),
      count = $('.caseCount', sec),
      n = services.length;
    const shapes = [E_SHAPES.E, E_SHAPES.Ef, E_SHAPES.Eb, E_SHAPES.Ebf];
    const parts = (l: HTMLElement) => [$('.svN', l), $('.svP', l), $('.svNum', l), $('.svD', l)].filter(Boolean);
    const activate = (i: number) => services.forEach((l, j) => l.toggleAttribute('data-on', j === i));
    activate(0);

    services.forEach((l, i) => gsap.set(parts(l), { opacity: i ? 0 : 1, y: i ? 120 * rem() : 0 }));
    gsap.set(E, { clipPath: shapes[0] });
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sec,
        start: 'top top',
        end: '+=300%',
        pin: true,
        scrub: 0.6,
        onUpdate: st => {
          const i = Math.min(n - 1, Math.round(st.progress * (n - 1)));
          dots.forEach((d, j) => d.classList.toggle('on', j === i));
          activate(i);
          if (count) count.textContent = `(Case studies) 0${i + 1} / 0${n}`;
          document.documentElement.style.setProperty('--a', services[i].dataset.col!);
        },
      },
    });
    tl.from(E, { scale: 0.55, rotation: -8, duration: 0.5, ease: 'back.out(1.4)' });
    for (let i = 1; i < n; i++) {
      tl.to(
        parts(services[i - 1]),
        { opacity: 0, y: -120 * rem(), stagger: 0.05, duration: 0.35, ease: 'power2.in' },
        '+=.35',
      )
        .to(
          E,
          {
            clipPath: shapes[i],
            backgroundColor: services[i].dataset.col,
            rotation: i % 2 ? 3 : -3,
            duration: 0.7,
            ease: 'power3.inOut',
          },
          '<',
        )
        .to(parts(services[i]), { opacity: 1, y: 0, stagger: 0.06, duration: 0.4, ease: 'power3.out' }, '-=.3');
    }
    tl.to({}, { duration: 0.35 });
  });
}

export function eventsPin({ $, $$, rem }: MotionCtx) {
  $$('.stackPin').forEach(sec => {
    const items = $$('.si', $('.stack', sec)),
      list = $('.stack .in', sec);
    const photos = $$('.swap .ph', sec),
      frame = $('.swap', sec);
    // the detail fields shown under the photo (any of name / where / format; a missing one is skipped)
    const fields = (['name', 'where', 'format'] as const)
        .map((k, i) => [$('.d' + i, sec), k] as const)
        .filter(([el]) => el),
      details = fields.map(([el]) => el),
      caseLink = $('.dCase', sec);
    const u = rem(),
      n = items.length;
    let current = 0;

    const show = (a: number, forward: boolean) => {
      const item = items[a];
      wipePhoto(photos, a, forward);
      gsap.fromTo(
        frame,
        { rotation: -6 + (forward ? 3 : -3) },
        { rotation: a % 2 ? -3 : -6, duration: 0.7, ease: 'back.out(2)' },
      );
      swapText(
        details,
        fields.map(([, k]) => item.dataset[k]!),
        u,
        () => {
          if (caseLink) caseLink.style.visibility = item.dataset.href ? 'visible' : 'hidden';
        },
      );
    };
    const update = (p: number) => {
      gsap.set(list, { y: 590 * u - p * 150 * u * (n - 1) }); // 590: the sharp line sits under the photo
      focusLine(items, p);
      const a = Math.round(p * (n - 1));
      if (a !== current) {
        show(a, a > current);
        current = a;
      }
    };
    update(0);
    ScrollTrigger.create({
      trigger: sec,
      start: 'top top',
      end: '+=220%',
      pin: true,
      scrub: true,
      onUpdate: s => update(s.progress),
    });
  });
}

export function yearsPin({ $, $$, rem }: MotionCtx) {
  $$('.yearPin').forEach(sec => {
    const items = $$('.si', $('.ystack', sec)),
      list = $('.ystack .in', sec);
    const photos = $$('.ySwap .ph', sec),
      caption = $('.yCap', sec),
      frame = $('.ySwap', sec);
    const n = items.length,
      u = rem();
    let current = 0;

    const update = (p: number) => {
      gsap.set(list, { y: 330 * u - p * 170 * u * (n - 1) });
      focusLine(items, p);
      const a = Math.round(p * (n - 1));
      if (a === current) return;
      // two years can share a photo: then just swap without the wipe
      if (photos[a].style.backgroundImage !== photos[current].style.backgroundImage) wipePhoto(photos, a, a > current);
      else
        photos.forEach((l, j) => {
          l.style.opacity = j === a ? '1' : '0';
        });
      gsap.fromTo(
        frame,
        { rotation: -7 + (a > current ? 4 : -4) },
        { rotation: a % 2 ? -4 : -7, duration: 0.7, ease: 'back.out(2)' },
      );
      swapText([caption], [items[a].dataset.cap!], rem());
      current = a;
    };
    update(0);
    ScrollTrigger.create({
      trigger: sec,
      start: 'top top',
      end: '+=180%',
      pin: true,
      scrub: true,
      onUpdate: s => update(s.progress),
    });
  });
}

export function typesPin({ $, $$, rem }: MotionCtx) {
  $$('.typePin').forEach(sec => {
    const types = $$('.type', sec),
      highlight = $('.typeChunk', sec),
      photos = $$('.tSwap .ph', sec),
      n = types.length;
    const texts = ['.tHead', '.tName', '.tMeta', '.tCount'].map(c => $(c, sec));
    let current = 0;

    const update = (p: number) => {
      const a = Math.min(n - 1, Math.floor(p * n * 0.999));
      if (a === current) return;
      gsap.to(highlight, { top: (156 + a * 130) * rem(), duration: 0.45, ease: 'power3.out' });
      types.forEach((t, i) =>
        gsap.to(t, {
          color: i === a ? '#120E0E' : '#FFC21A',
          opacity: i === a ? 1 : 0.28,
          x: i === a ? 18 * rem() : 0,
          duration: 0.35,
        }),
      );
      wipePhoto(photos, a, a > current);
      const t = types[a];
      const values = [t.dataset.head!, t.dataset.name!, t.dataset.meta!, `(EVENTS BY TYPE)  0${a + 1} / 0${n}`];
      // only the text fields the page actually shows
      swapText(
        texts.filter(Boolean),
        values.filter((_, k) => texts[k]),
        rem(),
      );
      current = a;
    };
    ScrollTrigger.create({
      trigger: sec,
      start: 'top top',
      end: '+=240%',
      pin: true,
      scrub: true,
      onUpdate: s => update(s.progress),
    });
  });
}
