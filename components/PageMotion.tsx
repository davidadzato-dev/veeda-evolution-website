'use client';
/**
 * Scroll and ambient motion for a page, wired to the class names used in the sections.
 * Desktop gets the full set (pins, perspective swings, scrubbed stacks).
 * Phones get the lighter set: reveals, fills, marquees, the photo cycle.
 */
import { useEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SHP = {
  E: 'polygon(0% 10%,14% 0%,100% 0%,100% 30%,84% 30%,84% 42%,95% 42%,95% 60%,84% 60%,84% 72%,100% 72%,100% 100%,12% 100%,0% 88%)',
  Ef: 'polygon(100% 10%,86% 0%,0% 0%,0% 30%,16% 30%,16% 42%,5% 42%,5% 60%,16% 60%,16% 72%,0% 72%,0% 100%,88% 100%,100% 88%)',
  Eb: 'polygon(0% 16%,22% 0%,100% 0%,100% 32%,58% 32%,58% 44%,86% 44%,86% 58%,58% 58%,58% 70%,100% 70%,100% 100%,18% 100%,0% 84%)',
  Ebf: 'polygon(100% 16%,78% 0%,0% 0%,0% 32%,42% 32%,42% 44%,14% 44%,14% 58%,42% 58%,42% 70%,0% 70%,0% 100%,82% 100%,100% 84%)',
  E1: 'polygon(0% 16%,20% 0%,100% 0%,100% 32%,80% 32%,80% 44%,92% 44%,92% 58%,80% 58%,80% 70%,100% 70%,100% 100%,16% 100%,0% 84%)',
  E2: 'polygon(0% 6%,10% 0%,100% 0%,100% 26%,86% 26%,86% 40%,97% 40%,97% 62%,86% 62%,86% 76%,100% 76%,100% 100%,8% 100%,0% 92%)',
};

export function PageMotion({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const pg = ref.current!;
    const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = pg) => r.querySelector(s) as T;
    const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = pg) => [...r.querySelectorAll(s)] as T[];
    let mob = innerWidth < 768; const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const rem = () => innerWidth / 1728;
    let ctx: gsap.Context | null = null; let cancelled = false;

    const hdrSet = (sec: HTMLElement) => {
      document.documentElement.style.setProperty('--a', sec.dataset.a || '#FF6A00'); document.body.classList.toggle('on-cream', !!sec.dataset.cream);
      const labels: string[] = []; $$('.sec').forEach(s => { const l = (s as HTMLElement).dataset.ch!; if (!labels.includes(l)) labels.push(l); });
      const c = document.getElementById('counter'); if (c) c.textContent = `(${String(labels.indexOf(sec.dataset.ch!) + 1).padStart(2, '0')})  ${sec.dataset.ch!.toUpperCase()}`;
    };

    const init = () => {
      if (cancelled) return; mob = innerWidth < 768;
      const D = window.__evoReady ? 0 : 4.3;
      ctx = gsap.context(() => {
        hdrSet($('.sec'));
        // waves: lay letters out along a line, then let them ride
        $$('.wave').forEach(w => {
          const spans = $$<HTMLElement>('span', w); const rowsN = Math.max(...spans.map(s => +s.dataset.r!)) + 1;
          for (let ri = 0; ri < rowsN; ri++) {
            const row = spans.filter(s => +s.dataset.r! === ri); const u = rem();
            const tw = row.reduce((a, s) => a + (s.dataset.sp ? 50 * u : s.offsetWidth - 5 * u), 0); let cx = (1728 * u - tw) / 2;
            row.forEach((s, ci) => { if (s.dataset.sp) { cx += 50 * u; return; } s.style.left = cx + 'px'; s.style.top = (220 + ri * 220) * u + 'px'; cx += s.offsetWidth - 5 * u;
              if (!RM && !mob) { const ph = ci * .55 + ri * 1.3, o = { t: 0 }; gsap.to(o, { t: Math.PI * 2, duration: 3, ease: 'none', repeat: -1, onUpdate: () => { s.style.transform = `translateY(${Math.sin(ph + o.t) * 30 * u}px) rotate(${-Math.cos(ph + o.t) * 8}deg)`; } }); } });
          }
        });
        if (RM) { $$('.ol .f').forEach(f => gsap.set(f, { clipPath: 'inset(0 0% 0 0)' })); return; }

        // heroes: photo cycle in the E, words rise, the E breathes, then swings away in perspective
        $$('.hero:not(.lp)').forEach(h => {
          const lay = $$('.cyc', h), cap = $('.capC', h), he = $('.heroE', h), chunk = $('.heroChunk', h);
          if (lay.length > 1) {
            const tl = gsap.timeline({ repeat: -1, delay: D });
            lay.forEach((l, i) => { const nx = lay[(i + 1) % lay.length];
              tl.to({}, { duration: 1.8 }).add(() => { if (cap) cap.textContent = `0${(i + 1) % lay.length + 1} / 0${lay.length}\u00a0\u00a0 ${nx.dataset.cap}`; })
                .to(nx, { opacity: 1, duration: .35 }, '>').to(l, { opacity: 0, duration: .01 }, '>')
                .fromTo(he, { scaleX: .96, scaleY: 1.03 }, { scaleX: 1, scaleY: 1, duration: .4, ease: 'back.out(3)' }, '<-.3'); });
          }
          if ($$('.hw', h).length) gsap.from($$('.hw', h), { yPercent: 80, opacity: 0, stagger: .22, duration: .8, ease: 'power3.out', delay: .3 + D });
          if (he || chunk) gsap.from(he || chunk, { scale: .3, duration: 1.1, ease: 'back.out(1.6)', delay: D });
          const wall = $('.wall', h); if (wall && !mob) gsap.to(wall, { x: -220 * rem(), duration: 12, ease: 'none', repeat: -1, yoyo: true });
          const glow = $('.glow', h); if (glow) gsap.to(glow, { scale: 1.12, duration: 3, yoyo: true, repeat: -1, ease: 'sine.inOut' });
          if (he) { gsap.set(he, { clipPath: SHP.E }); gsap.timeline({ repeat: -1, yoyo: true, delay: D }).to(he, { clipPath: SHP.E1, duration: 2.6, ease: 'sine.inOut' }).to(he, { clipPath: SHP.E2, duration: 2.6, ease: 'sine.inOut' }); }
          if (!mob) {
            const out = gsap.timeline({ scrollTrigger: { trigger: h, start: 'top top', end: 'bottom top', scrub: .6 } });
            if (he) out.to(he, { rotationY: -34, x: -420 * rem(), z: -200, transformPerspective: 1600, ease: 'power1.in' }, 0);
            if ($$('.hw', h).length) out.to($$('.hw', h), { x: -700 * rem(), rotationY: -24, transformPerspective: 1600, stagger: .04, ease: 'power1.in' }, 0);
            else if (chunk) out.to(chunk, { rotationY: -24, x: -300 * rem(), transformPerspective: 1600, ease: 'power1.in' }, 0);
          }
        });
        // manifesto: words light up as you read; on desktop each line tilts in and folds away
        $$('.mani').forEach(m => {
          const text = m.textContent!.trim();
          m.innerHTML = text.split(/\s+/).map(w => `<span class="wd">${w}</span>`).join(' ');
          const ws = $$('.wd', m); const groups: HTMLElement[][] = []; let top: number | null = null;
          ws.forEach(w => { if (w.offsetTop !== top) { groups.push([]); top = w.offsetTop; } groups[groups.length - 1].push(w); });
          m.innerHTML = groups.map(g => `<div class="ln">${g.map(w => w.outerHTML).join(' ')}</div>`).join('');
          m.setAttribute('aria-label', text);
          gsap.set($$('.wd', m), { opacity: .3 });
          gsap.to($$('.wd', m), { opacity: 1, stagger: .5, ease: 'none', scrollTrigger: { trigger: m, start: 'top 75%', end: 'bottom 45%', scrub: .5 } });
          if (!mob) $$('.ln', m).forEach(l => gsap.timeline({ scrollTrigger: { trigger: l, start: 'top bottom', end: 'bottom top', scrub: .5 } })
            .fromTo(l, { rotationX: 58, y: 90 * rem(), transformOrigin: '50% 100%' }, { rotationX: 0, y: 0, duration: .32, ease: 'power2.out' })
            .to(l, { duration: .43 }).to(l, { rotationX: -78, y: -30 * rem(), opacity: .2, transformOrigin: '50% 0%', duration: .25, ease: 'power2.in' }));
        });
        if (!mob) {
          $$('.reelTile').forEach(t => gsap.fromTo(t, { scale: 1 }, { scale: 1.35, transformOrigin: '100% 100%', scrollTrigger: { trigger: t, start: 'top 90%', end: 'bottom 30%', scrub: true } }));
          $$('.reelFull').forEach(r => {
            const s = r.closest('.sec')!, rest = [...s.children].filter(c => c !== r);
            gsap.timeline({ scrollTrigger: { trigger: s, start: 'top top', end: '+=100%', pin: true, scrub: .5 } })
              .fromTo(r, { clipPath: 'inset(24% 30% 24% 30%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1, ease: 'power2.inOut' })
              .fromTo($('.ph', r), { scale: 1.3 }, { scale: 1, duration: 1, ease: 'power2.inOut' }, 0)
              .fromTo(rest, { opacity: 0 }, { opacity: 1, duration: .3, stagger: .02 }, .75);
          });
          // services: one E morphs and recolours through the four services
          $$('.svcPin').forEach(s => {
            const E = $('.svM', s), L = $$('.svL', s), dots = $$('.svDots i', s), shapes = [SHP.E, SHP.Ef, SHP.Eb, SHP.Ebf];
            const parts = (l: HTMLElement) => [$('.svN', l), $('.svNum', l), $('.svD', l)];
            L.forEach((l, i) => gsap.set(parts(l), { opacity: i ? 0 : 1, y: i ? 120 * rem() : 0 }));
            gsap.set(E, { clipPath: shapes[0] });
            const tl = gsap.timeline({ scrollTrigger: { trigger: s, start: 'top top', end: '+=300%', pin: true, scrub: .6,
              onUpdate: st => { const i = Math.min(3, Math.round(st.progress * 3)); dots.forEach((d, j) => d.classList.toggle('on', j === i)); document.documentElement.style.setProperty('--a', L[i].dataset.col!); } } });
            tl.from(E, { scale: .55, rotation: -8, duration: .5, ease: 'back.out(1.4)' });
            for (let i = 1; i < 4; i++) {
              tl.to(parts(L[i - 1]), { opacity: 0, y: -120 * rem(), stagger: .05, duration: .35, ease: 'power2.in' }, '+=.35')
                .to(E, { clipPath: shapes[i], backgroundColor: L[i].dataset.col, rotation: i % 2 ? 3 : -3, duration: .7, ease: 'power3.inOut' }, '<')
                .to(parts(L[i]), { opacity: 1, y: 0, stagger: .06, duration: .4, ease: 'power3.out' }, '-=.3');
            }
            tl.to({}, { duration: .35 });
          });
          $$('.card').forEach((c, i) => { const d = (70 + (i % 3) * 70) * rem(); gsap.fromTo(c, { y: d }, { y: -d, ease: 'none', scrollTrigger: { trigger: c, start: 'top bottom', end: 'bottom top', scrub: true } }); });
          $$('.fin').forEach(f => gsap.fromTo(f, { y: -120 * rem() }, { y: 0, ease: 'none', scrollTrigger: { trigger: f.parentNode as Element, start: 'top bottom', end: 'top top', scrub: true } }));
          $$('.playb').forEach(b => gsap.to(b, { x: 520 * rem(), y: 40 * rem(), duration: 3, yoyo: true, repeat: -1, ease: 'sine.inOut' }));
          $$('.rider').forEach((r, i) => gsap.to(r, { y: (i % 2 ? -24 : 24) * rem(), duration: 1.6 + i * .3, yoyo: true, repeat: -1, ease: 'sine.inOut' }));
          $$('.ride').forEach(r => { const off = !!r.closest('[data-ch="Offices"]'); gsap.to(r, { x: off ? 0 : -1300 * rem(), y: off ? 520 * rem() : 0, duration: 3.5, yoyo: true, repeat: -1, ease: 'sine.inOut' }); });
          // blurred stacks: the active line is sharp, the rest soften with distance
          const stack = (st: HTMLElement, step: number, start: string, end: string, base: number, p0: number) => {
            const items = $$('.si', st), inn = $('.in', st), u = rem();
            const upd = (p: number) => { gsap.set(inn, { y: base * u - p * step * u * (items.length - 1) }); items.forEach((it, i) => { const d = Math.abs(i - p * (items.length - 1)); it.style.filter = `blur(${Math.min(d * 5, 14)}px)`; it.style.opacity = String(Math.max(1 - d * .45, .25)); }); };
            upd(p0); ScrollTrigger.create({ trigger: st.closest('.sec')!, start, end, scrub: true, onUpdate: s => upd(p0 + s.progress * (1 - p0)) });
          };
          // events: the section pins, the list scrolls through, the sharp event swaps the photo and the details
          $$('.stackPin').forEach(sec => {
            const st = $('.stack', sec), items = $$('.si', st), inn = $('.in', st), lay = $$('.swap .ph', sec), tilt = $('.swap', sec), u = rem(), n = items.length;
            const d = [0, 1, 2].map(k => $('.d' + k, sec)), cs = $('.dCase', sec); let cur = 0;
            const show = (a: number, fwd: boolean) => {
              const nx = lay[a], it = items[a];
              gsap.killTweensOf(lay); lay.forEach((l, j) => { if (j !== a) gsap.to(l, { opacity: 0, duration: .35, delay: .15 }); l.style.zIndex = j === a ? '2' : '1'; });
              gsap.fromTo(nx, { opacity: 1, clipPath: fwd ? 'inset(100% 0 0 0)' : 'inset(0 0 100% 0)', scale: 1.18 }, { clipPath: 'inset(0% 0 0% 0)', scale: 1, duration: .6, ease: 'power3.out' });
              gsap.fromTo(tilt, { rotation: -6 + (fwd ? 3 : -3) }, { rotation: a % 2 ? -3 : -6, duration: .7, ease: 'back.out(2)' });
              const vals = [it.dataset.name!, it.dataset.where!, it.dataset.format!];
              gsap.timeline().to(d, { y: -14 * u, opacity: 0, duration: .15, stagger: .03 })
                .add(() => { d.forEach((el, k) => { el.textContent = vals[k]; }); if (cs) cs.style.visibility = it.dataset.href ? 'visible' : 'hidden'; })
                .fromTo(d, { y: 14 * u, opacity: 0 }, { y: 0, opacity: 1, duration: .3, stagger: .05, ease: 'power3.out' });
            };
            const upd = (p: number) => {
              gsap.set(inn, { y: 590 * u - p * 150 * u * (n - 1) });
              items.forEach((it, i) => { const dd = Math.abs(i - p * (n - 1)); it.style.filter = `blur(${Math.min(dd * 5, 14)}px)`; it.style.opacity = String(Math.max(1 - dd * .45, .25)); });
              const a = Math.round(p * (n - 1)); if (a !== cur) { show(a, a > cur); cur = a; }
            };
            upd(0);
            ScrollTrigger.create({ trigger: sec, start: 'top top', end: '+=220%', pin: true, scrub: true, onUpdate: s => upd(s.progress) });
          });
          // shared: crossfade-wipe a stack of photo layers to index a
          const wipe = (lay: HTMLElement[], a: number, fwd: boolean) => {
            gsap.killTweensOf(lay); lay.forEach((l, j) => { l.style.zIndex = j === a ? '2' : '1'; if (j !== a) gsap.to(l, { opacity: 0, duration: .35, delay: .15 }); });
            gsap.fromTo(lay[a], { opacity: 1, clipPath: fwd ? 'inset(100% 0 0 0)' : 'inset(0 0 100% 0)', scale: 1.18 }, { clipPath: 'inset(0% 0 0% 0)', scale: 1, duration: .6, ease: 'power3.out' });
          };
          const swapText = (els: (HTMLElement | null)[], vals: string[]) => {
            const e = els.filter(Boolean) as HTMLElement[];
            gsap.timeline().to(e, { y: -14 * rem(), opacity: 0, duration: .15, stagger: .03 })
              .add(() => e.forEach((el, k) => { el.textContent = vals[k]; }))
              .fromTo(e, { y: 14 * rem(), opacity: 0 }, { y: 0, opacity: 1, duration: .3, stagger: .05, ease: 'power3.out' });
          };
          // About: the years roll through while the section is pinned; the photo and caption follow the sharp year
          $$('.yearPin').forEach(sec => {
            const st = $('.ystack', sec), items = $$('.si', st), inn = $('.in', st), lay = $$('.ySwap .ph', sec), cap = $('.yCap', sec), tilt = $('.ySwap', sec), n = items.length, u = rem(); let cur = 0;
            const upd = (p: number) => {
              gsap.set(inn, { y: 330 * u - p * 170 * u * (n - 1) });
              items.forEach((it, i) => { const d = Math.abs(i - p * (n - 1)); it.style.filter = `blur(${Math.min(d * 5, 14)}px)`; it.style.opacity = String(Math.max(1 - d * .45, .25)); });
              const a = Math.round(p * (n - 1));
              if (a !== cur) { if (lay[a].style.backgroundImage !== lay[cur].style.backgroundImage) wipe(lay, a, a > cur); else { lay.forEach((l, j) => { l.style.opacity = j === a ? '1' : '0'; }); } gsap.fromTo(tilt, { rotation: -7 + (a > cur ? 4 : -4) }, { rotation: a % 2 ? -4 : -7, duration: .7, ease: 'back.out(2)' }); swapText([cap], [items[a].dataset.cap!]); cur = a; }
            };
            upd(0); ScrollTrigger.create({ trigger: sec, start: 'top top', end: '+=180%', pin: true, scrub: true, onUpdate: s => upd(s.progress) });
          });
          // Work: the highlight moves down the event types while pinned; photo, heading and event follow
          $$('.typePin').forEach(sec => {
            const types = $$('.type', sec), chunk = $('.typeChunk', sec), lay = $$('.tSwap .ph', sec), n = types.length; let cur = 0;
            const upd = (p: number) => {
              const a = Math.min(n - 1, Math.floor(p * n * .999));
              if (a === cur) return;
              gsap.to(chunk, { top: (156 + a * 130) * rem(), duration: .45, ease: 'power3.out' });
              types.forEach((t, i) => gsap.to(t, { color: i === a ? '#120E0E' : '#FFC21A', opacity: i === a ? 1 : .28, x: i === a ? 18 * rem() : 0, duration: .35 }));
              wipe(lay, a, a > cur);
              const d = ['.tHead', '.tName', '.tMeta', '.tCount'].map(c => $(c, sec));
              const it = types[a];
              swapText(d, [it.dataset.head!, it.dataset.name!, it.dataset.meta!, `(EVENTS BY TYPE)  0${a + 1} / 0${n}`]);
              cur = a;
            };
            ScrollTrigger.create({ trigger: sec, start: 'top top', end: '+=240%', pin: true, scrub: true, onUpdate: s => upd(s.progress) });
          });
          // photos drift inside their frames
          $$('.isPh:not(.tSwap):not(.ySwap):not(.swap):not(.heroE):not(.player) > .ph, .cimg > .ph, .city > .ph').forEach(ph => {
            gsap.set(ph, { scale: 1.16 });
            gsap.fromTo(ph, { yPercent: -7 }, { yPercent: 7, ease: 'none', scrollTrigger: { trigger: ph.parentElement!, start: 'top bottom', end: 'bottom top', scrub: true } });
          });
          // big headings rise into place
          $$('h2.unb, .sec > .abs.unb.fs').forEach(h => { if (h.closest('.hero,.svcPin,.typePin,.yearPin,.stackPin,.lp')) return; gsap.from(h, { yPercent: 40, opacity: 0, ease: 'none', scrollTrigger: { trigger: h, start: 'top 95%', end: 'top 65%', scrub: true } }); });
          // services page: the photo slides in with the scroll, the outline number drifts
          $$('.svc').forEach(sec => {
            const ph = $('.svPh', sec), num = $('.deco.unb', sec), back = $('.deco.E, .deco.Ef', sec);
            if (ph) gsap.fromTo(ph, { x: (ph.classList.contains('Ef') ? 260 : -260) * rem(), rotation: ph.classList.contains('Ef') ? 4 : -4 }, { x: 0, rotation: 0, ease: 'none', scrollTrigger: { trigger: sec, start: 'top bottom', end: 'top 20%', scrub: .6 } });
            if (back) gsap.fromTo(back, { x: (back.classList.contains('Ef') ? 400 : -400) * rem() }, { x: 0, ease: 'none', scrollTrigger: { trigger: sec, start: 'top bottom', end: 'top 10%', scrub: .6 } });
            if (num) gsap.fromTo(num, { yPercent: 30 }, { yPercent: -20, ease: 'none', scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: true } });
          });
          $$('.weL').forEach(e => gsap.from(e, { x: -500 * rem(), duration: 1, ease: 'power3.out', scrollTrigger: { trigger: e, start: 'top 85%' } }));
          $$('.weR').forEach(e => gsap.from(e, { x: 500 * rem(), duration: 1, ease: 'power3.out', scrollTrigger: { trigger: e, start: 'top 85%' } }));
          $$('.flo').forEach((f, i) => gsap.to(f, { y: (i % 2 ? -26 : 26) * rem(), duration: 1.6 + i * .2, yoyo: true, repeat: -1, ease: 'sine.inOut' }));
          $$('.badge').forEach((b, i) => gsap.to(b, { y: (i ? -24 : 24) * rem(), duration: 1.5, yoyo: true, repeat: -1, ease: 'sine.inOut' }));
          $$('.follow').forEach(f => { const rowsL = $$('.row', f.closest('.sec')!); const tl = gsap.timeline({ repeat: -1 }); rowsL.forEach((r, i) => { tl.to(f, { y: i * 118 * rem(), duration: .5, ease: 'power3.inOut' }).add(() => rowsL.forEach((x, j) => { x.style.opacity = j === i ? '1' : '.55'; ($('.rn', x) as HTMLElement).style.fontFamily = j === i ? 'Unb' : ''; })).to({}, { duration: 1 }); }); });
        }
        // signature transition: each section holds and sinks back as it ends; the next one rises over it,
        // opening out of an E that grows to fill the screen. Created last so pinned sections are measured first.
        if (!mob) {
          const secs = $$<HTMLElement>(':scope > .sec, :scope > .pin-spacer > .sec');
          const ownPin = (s: HTMLElement) => s.matches('.svcPin,.stackPin,.typePin,.yearPin') || !!s.querySelector('.reelFull');
          // E outline (14 points, 0..1) and the same points pushed out to the full rectangle
          const EP = [[0, .1], [.14, 0], [1, 0], [1, .3], [.84, .3], [.84, .42], [.95, .42], [.95, .6], [.84, .6], [.84, .72], [1, .72], [1, 1], [.12, 1], [0, .88]];
          const RP = [[0, 0], [0, 0], [1, 0], [1, .3], [1, .3], [1, .42], [1, .42], [1, .6], [1, .6], [1, .72], [1, .72], [1, 1], [0, 1], [0, 1]];
          secs.forEach((sec, i) => {
            sec.style.zIndex = String(i + 1);
            // pinned sections live inside a pin-spacer, which ScrollTrigger restyles: layer the wrapper too
            const wrap = sec.parentElement;
            if (wrap?.classList.contains('pin-spacer')) { wrap.style.position = 'relative'; wrap.style.zIndex = String(i + 1); }
            const next = secs[i + 1];
            if (next && !ownPin(sec)) {
              const shade = document.createElement('div'); shade.className = 'secShade'; sec.appendChild(shade);
              ScrollTrigger.create({ trigger: sec, start: 'bottom bottom', end: () => '+=' + innerHeight, pin: true, pinSpacing: false });
              gsap.timeline({ scrollTrigger: { trigger: sec, start: 'bottom bottom', end: () => '+=' + innerHeight, scrub: true } })
                .to(sec, { scale: .86, rotationX: 8, transformPerspective: 1800, transformOrigin: '50% 100%', ease: 'none' }, 0)
                .to(shade, { opacity: .75, ease: 'none' }, 0);
            }
            if (i > 0 && !ownPin(secs[i - 1])) {
              const o = { p: 0 };
              const draw = () => {
                const W = sec.offsetWidth, H = sec.offsetHeight, vh = innerHeight, t = o.p;
                if (t >= .999) { sec.style.clipPath = ''; return; }
                const top = sec.getBoundingClientRect().top;
                const ew = W * (.3 + .2 * Math.min(1, t * 2)), eh = ew * .86, ex = (W - ew) / 2;
                const ey = Math.max(0, vh / 2 - top - eh / 2);           // keep the E centred on screen
                sec.style.clipPath = 'polygon(' + EP.map((e, k) => {
                  const x = ex + e[0] * ew, y = ey + e[1] * eh, X = RP[k][0] * W, Y = RP[k][1] * H;
                  return `${(x + (X - x) * t).toFixed(1)}px ${(y + (Y - y) * t).toFixed(1)}px`;
                }).join(',') + ')';
              };
              draw();
              gsap.to(o, { p: 1, ease: 'power2.in', onUpdate: draw, scrollTrigger: { trigger: sec, start: 'top bottom', end: 'top top', scrub: true, onRefresh: draw } });
            }
          });

          // depth: the wallpaper rows slide sideways in opposite directions with the scroll
          $$('.sec:not(.lp) > .wall, .sec:not(.lp) .wall').forEach(w => {
            [...w.children].forEach((row, k) => gsap.fromTo(row, { x: (k % 2 ? -1 : 1) * 160 * rem() }, { x: (k % 2 ? 1 : -1) * 160 * rem(), ease: 'none', scrollTrigger: { trigger: w.closest('.sec')!, start: 'top bottom', end: 'bottom top', scrub: .4 } }));
          });
          // depth: blocks, badges and cards float at their own speeds (yPercent, so it never fights other motion)
          $$('.chunk, .city, .prom, .glance, .office, .rider, .circ, .num').forEach((el, k) => {
            if (el.closest('.lp,.hero,.svcPin,.typePin,.yearPin,.stackPin')) return;
            const d = [14, -10, 22, -16, 8, 18][k % 6];
            gsap.fromTo(el, { yPercent: d }, { yPercent: -d, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: .5 } });
          });
          // speed: big type leans with the scroll velocity and settles when you stop
          const lean = $$('.mani .ln, .ol, .si, h2.unb, .w.hw, .type, .sec > .abs.unb.fs, .waveM');
          if (lean.length) {
            const setters = lean.map(el => gsap.quickTo(el, 'skewY', { duration: .5, ease: 'power3.out' }));
            ScrollTrigger.create({ start: 0, end: 'max', onUpdate: st => { const v = gsap.utils.clamp(-3.5, 3.5, st.getVelocity() / -600); setters.forEach(f => f(v)); } });
          }
          // mouse depth on the photo and colour-block heroes
          $$('.hero:not(.lp)').forEach(h => {
            const layers: [HTMLElement, number][] = [[$('.wall', h), -.6], [$('.heroE', h) || $('.heroChunk', h), 1], ...$$('.hw, .flo, .badge', h).map((e, k) => [e, 1.6 + (k % 3) * .5] as [HTMLElement, number])].filter(l => l[0]) as [HTMLElement, number][];
            const qs = layers.map(([e]) => [gsap.quickTo(e, 'xPercent', { duration: .9, ease: 'power3.out' }), gsap.quickTo(e, 'yPercent', { duration: .9, ease: 'power3.out' })]);
            const mv = (e: MouseEvent) => { const r = h.getBoundingClientRect(); if (e.clientY > r.bottom) return; const nx = e.clientX / innerWidth - .5, ny = (e.clientY - r.top) / r.height - .5; layers.forEach(([, d], k) => { qs[k][0](-nx * d * 2.2); qs[k][1](-ny * d * 2.2); }); };
            h.addEventListener('mousemove', mv);
          });
        }
        // both desktop and phones
        $$('.svlist .in').forEach(l => gsap.fromTo(l, { y: 0 }, { y: () => -(l.firstElementChild as HTMLElement).offsetHeight * 4, duration: 6, ease: 'steps(4)', repeat: -1 }));
        $$('.strip').forEach(s => gsap.to(s, { x: () => -((s.firstElementChild as HTMLElement).offsetWidth + 12 * rem()) * 4, duration: 10, ease: 'none', repeat: -1 }));
        $$('.circ').forEach(c => gsap.from(c, { scaleX: .34, duration: 1, ease: 'back.out(1.5)', scrollTrigger: { trigger: c, start: 'top 80%' } }));
        $$('.olsec').forEach(s => {
          const fs = $$('.ol .f', s); fs.forEach(f => gsap.set(f, { clipPath: f.dataset.pre === '1' ? 'inset(0 0% 0 0)' : 'inset(0 100% 0 0)' }));
          gsap.to(fs.filter(f => f.dataset.pre !== '1'), { clipPath: 'inset(0 0% 0 0)', stagger: 1, ease: 'none', scrollTrigger: { trigger: s, start: mob ? 'top 70%' : 'top 60%', end: mob ? 'bottom 60%' : 'bottom 70%', scrub: true } });
        });
        $$('.mq').forEach(m => gsap.to(m, { xPercent: -50, duration: 16, ease: 'none', repeat: -1 }));
        $$('.fwm').forEach(w => gsap.from(w, { y: 140 * rem(), opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: w, start: 'top 95%' } }));
        $$('.fglo').forEach(g => gsap.from(g, { rotation: -180, scale: 0, duration: 1.2, ease: 'back.out(1.6)', scrollTrigger: { trigger: g, start: 'top 95%' } }));
        $$('.talk').forEach(t => gsap.from(t, { rotation: -8, scale: .7, duration: 1, ease: 'back.out(1.6)', scrollTrigger: { trigger: t, start: 'top 85%' } }));
        $$('.city,.prom,.flo,.glance,.typeChunk,.weP').forEach((e, i) => gsap.from(e, { y: (mob ? 40 : 120 * rem()), opacity: 0, duration: .9, ease: 'power3.out', delay: (i % 4) * .08, scrollTrigger: { trigger: e, start: 'top 92%' } }));
        $$('.player').forEach(p => { const L = $$('.pl', p), ch = $$('.chap', p.parentNode!), pr = $('.prog', p.parentNode!); const tl = gsap.timeline({ repeat: -1 }); L.forEach((l, i) => { tl.add(() => { L.forEach((x, j) => gsap.to(x, { opacity: j === i ? 1 : 0, duration: .4 })); ch.forEach((c, j) => { c.style.opacity = j === i ? '1' : '.6'; }); }).fromTo(pr, { width: `${i * 33.3}%` }, { width: `${(i + 1) * 33.3}%`, duration: 2.4, ease: 'none' }); }); });
        // header colour + chapter counter follow the section in view
        $$('.sec').forEach(s => ScrollTrigger.create({ trigger: s, start: 'top 50%', end: 'bottom 50%', onToggle: e => e.isActive && hdrSet(s) }));
      }, pg);
      ScrollTrigger.refresh();
    };

    // work cards open the case with a shared-element zoom
    const click = (e: MouseEvent) => {
      const c = (e.target as HTMLElement).closest('[data-case]') as HTMLElement | null;
      if (!c) return; e.preventDefault(); window.dispatchEvent(new CustomEvent('evo:zoom', { detail: { el: c, href: c.dataset.case } }));
    };
    pg.addEventListener('click', click);
    document.fonts.ready.then(() => requestAnimationFrame(init));
    // crossing the phone breakpoint reloads; any other width change rebuilds the motion at the new size
    let w = innerWidth, timer = 0;
    const rs = () => {
      if ((innerWidth < 768) !== (w < 768)) { location.reload(); return; }
      if (innerWidth === w) return; w = innerWidth;
      clearTimeout(timer); timer = window.setTimeout(() => { const y = scrollY; ctx?.revert(); ctx = null; init(); window.__lenis?.scrollTo(y, { immediate: true, force: true }); }, 250);
    };
    addEventListener('resize', rs);
    return () => { cancelled = true; clearTimeout(timer); ctx?.revert(); pg.removeEventListener('click', click); removeEventListener('resize', rs); };
  }, []);
  return <div ref={ref} className="page">{children}</div>;
}
