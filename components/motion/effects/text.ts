/** Type effects: the wave sign-off, the manifesto, headings rising in, outline words filling, the speed lean. */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PINNED, type MotionCtx } from '../utils';

/** Lay the wave letters out along their lines, then (desktop) let them ride a sine wave. */
export function waves({ $$, rem, mobile }: MotionCtx, reduced: boolean) {
  $$('.wave').forEach(w => {
    const letters = $$<HTMLElement>('span', w);
    const rowCount = Math.max(...letters.map(s => +s.dataset.r!)) + 1;
    for (let ri = 0; ri < rowCount; ri++) {
      const row = letters.filter(s => +s.dataset.r! === ri);
      const u = rem();
      const width = row.reduce((a, s) => a + (s.dataset.sp ? 50 * u : s.offsetWidth - 5 * u), 0);
      let x = (1728 * u - width) / 2;
      row.forEach((s, ci) => {
        if (s.dataset.sp) {
          x += 50 * u;
          return;
        }
        s.style.left = x + 'px';
        s.style.top = (220 + ri * 220) * u + 'px';
        x += s.offsetWidth - 5 * u;
        if (reduced || mobile) return;
        const phase = ci * 0.55 + ri * 1.3;
        const o = { t: 0 };
        gsap.to(o, {
          t: Math.PI * 2,
          duration: 3,
          ease: 'none',
          repeat: -1,
          onUpdate: () => {
            s.style.transform = `translateY(${Math.sin(phase + o.t) * 30 * u}px) rotate(${-Math.cos(phase + o.t) * 8}deg)`;
          },
        });
      });
    }
  });
}

/** Manifesto: words light up as you read; on desktop each line tilts in from below and folds away at the top. */
export function manifesto({ $$, rem, mobile }: MotionCtx) {
  $$('.mani').forEach(m => {
    // split into words, then group the words into their rendered lines
    const text = m.textContent!.trim();
    m.innerHTML = text
      .split(/\s+/)
      .map(w => `<span class="wd">${w}</span>`)
      .join(' ');
    const lines: HTMLElement[][] = [];
    let top: number | null = null;
    $$('.wd', m).forEach(w => {
      if (w.offsetTop !== top) {
        lines.push([]);
        top = w.offsetTop;
      }
      lines[lines.length - 1].push(w);
    });
    m.innerHTML = lines.map(g => `<div class="ln">${g.map(w => w.outerHTML).join(' ')}</div>`).join('');
    m.setAttribute('aria-label', text);

    gsap.set($$('.wd', m), { opacity: 0.3 });
    gsap.to($$('.wd', m), {
      opacity: 1,
      stagger: 0.5,
      ease: 'none',
      scrollTrigger: { trigger: m, start: 'top 75%', end: 'bottom 45%', scrub: 0.5 },
    });
    if (mobile) return;
    $$('.ln', m).forEach(l =>
      gsap
        .timeline({ scrollTrigger: { trigger: l, start: 'top bottom', end: 'bottom top', scrub: 0.5 } })
        .fromTo(
          l,
          { rotationX: 58, y: 90 * rem(), transformOrigin: '50% 100%' },
          { rotationX: 0, y: 0, duration: 0.32, ease: 'power2.out' },
        )
        .to(l, { duration: 0.43 })
        .to(l, {
          rotationX: -78,
          y: -30 * rem(),
          opacity: 0.2,
          transformOrigin: '50% 0%',
          duration: 0.25,
          ease: 'power2.in',
        }),
    );
  });
}

/** Big headings rise into place as they scroll in (desktop). */
export function headingsRise({ $$ }: MotionCtx) {
  $$('h2.unb, .sec > .abs.unb.fs').forEach(h => {
    if (h.closest(`.hero,.lp,${PINNED}`)) return;
    gsap.from(h, {
      yPercent: 40,
      opacity: 0,
      ease: 'none',
      scrollTrigger: { trigger: h, start: 'top 95%', end: 'top 65%', scrub: true },
    });
  });
}

/** Outline words fill in, one line after another, as you scroll. Lines marked data-pre start filled. */
export function outlineFill({ $$, mobile }: MotionCtx) {
  $$('.olsec').forEach(s => {
    const fills = $$('.ol .f', s);
    fills.forEach(f => gsap.set(f, { clipPath: f.dataset.pre === '1' ? 'inset(0 0% 0 0)' : 'inset(0 100% 0 0)' }));
    gsap.to(
      fills.filter(f => f.dataset.pre !== '1'),
      {
        clipPath: 'inset(0 0% 0 0)',
        stagger: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: s,
          start: mobile ? 'top 70%' : 'top 60%',
          end: mobile ? 'bottom 60%' : 'bottom 70%',
          scrub: true,
        },
      },
    );
  });
}

/** Big type leans with the scroll speed and settles when you stop (desktop). */
export function speedLean({ $$ }: MotionCtx) {
  const targets = $$('.mani .ln, .ol, .si, h2.unb, .w.hw, .type, .sec > .abs.unb.fs, .waveM');
  if (!targets.length) return;
  const setters = targets.map(el => gsap.quickTo(el, 'skewY', { duration: 0.5, ease: 'power3.out' }));
  ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate: st => {
      const lean = gsap.utils.clamp(-3.5, 3.5, st.getVelocity() / -600);
      setters.forEach(set => set(lean));
    },
  });
}
