import type { Metadata } from 'next';
import { C, Sec, T, VF } from '@/components/ui/kit';
import { Footer, HeroE, Reel } from '@/components/sections';
import { Dots, EdgeDrips } from '@/components/patterns/Patterns';
import { PageMotion } from '@/components/motion/PageMotion';
import { SERVICES } from '@/content/services';
import { TLink } from '@/components/ui/TLink';

export const metadata: Metadata = {
  title: 'Services',
  description: 'Event management, audio-visual, brand activations and advertising. Four services, all in house.',
};

export default function Services() {
  return (
    <PageMotion>
      <HeroE
        bg={C.forest}
        wall={C.forW}
        glow={C.green}
        col={C.green}
        ch="Services"
        eyebrow="(Our services)"
        photos={[
          ['i3panel', '3i Africa Summit'],
          ['vodafone', 'Vodafone Healthline'],
          ['zenith', 'Zenith Bank Health Walk'],
        ]}
        words={['Four', 'services,', 'all in house.']}
        shards={[
          ['M1260 140 L1540 112 L1300 232 Z', C.orange],
          ['M1230 960 L1460 860 L1380 1080 L1250 1060 Z', C.yellow],
        ]}
      />
      {SERVICES.map((s, i) => {
        const left = i % 2 === 0,
          ex = left ? 60 : 908,
          tx = left ? 900 : 60,
          text = s.bg === C.cream ? C.night : s.a;
        return (
          <Sec key={s.n} bg={s.bg} ch={s.name.charAt(0) + s.name.slice(1).toLowerCase()} h={1117} a={s.a} cls="svc">
            {i > 0 && s.bg === C.cream && <EdgeDrips c={SERVICES[i - 1].bg} seed={6} />}
            {i === 1 && <Dots x={860} y={900} c={C.yellow} />}
            <div
              className="abs unb deco"
              aria-hidden
              style={{
                ...(left ? { right: '40rem' } : { left: '40rem' }),
                bottom: '20rem',
                fontSize: '520rem',
                lineHeight: 1,
                color: 'transparent',
                WebkitTextStroke: `2rem ${s.a}`,
                opacity: 0.2,
              }}
            >
              {s.n}
            </div>
            <div
              className={`abs deco ${left ? 'E' : 'Ef'}`}
              style={{
                left: `${ex + (left ? 30 : -30)}rem`,
                top: '200rem',
                width: '760rem',
                height: '700rem',
                background: s.a,
              }}
            />
            <div
              className={`abs isPh ${left ? 'E' : 'Ef'} svPh`}
              style={{
                left: `${ex}rem`,
                top: '170rem',
                width: '760rem',
                height: '700rem',
                overflow: 'hidden',
                ['--ar' as string]: '760 / 700',
                ['--o' as string]: 1,
              }}
            >
              <div className="ph" style={{ backgroundImage: `url(/assets/${s.img}.jpg)` }} />
            </div>
            <VF x={ex - 24} y={146} w={808} h={748} c={s.a} />
            <div className="cap deco" style={{ left: `${ex - 24}rem`, top: '112rem', color: s.a }}>
              ● REC
            </div>
            <div
              className="abs"
              style={{ left: `${tx}rem`, top: '200rem', width: '760rem', color: text, ['--o' as string]: 0 }}
            >
              <T fs={18} s={{ letterSpacing: '.12em' }}>{`(${s.n})  SERVICE`}</T>
              <h2
                className="unb fs"
                style={{
                  fontSize: '78rem',
                  ['--fs' as string]: 78,
                  ['--mfs' as string]: '34px',
                  lineHeight: 0.96,
                  letterSpacing: '-.03em',
                  marginTop: '20rem',
                }}
              >
                {s.name}
              </h2>
              <T fs={28} s={{ lineHeight: 1.22, opacity: 0.9, marginTop: '30rem', maxWidth: '640rem' }} m={{ fs: 17 }}>
                {s.d}
              </T>
              <div style={{ marginTop: '46rem' }}>
                {s.list.map(o => (
                  <span
                    key={o}
                    className="pill"
                    style={{
                      background: s.a,
                      color: s.fg === C.night && s.bg !== C.cream ? C.night : s.bg === C.cream ? C.night : s.bg,
                    }}
                  >
                    {o}
                  </span>
                ))}
              </div>
              <TLink
                href="/contact/"
                className="btn"
                style={{
                  marginTop: '40rem',
                  background: s.bg === C.cream ? C.night : s.a,
                  color: s.bg === C.cream ? C.cream : C.night,
                }}
              >
                Plan an event →
              </TLink>
            </div>
          </Sec>
        );
      })}
      <Reel bg={C.night} img="i3room" riders={['gubastage', 'i3speaker', 'cocacola']} />
      <Footer shard="M1060 1020 L1360 600 L1420 900 Z" />
    </PageMotion>
  );
}
