import type { Metadata } from 'next';
import { Abs, C, Hair, Sec, T, VF, Btn } from '@/components/ui/kit';
import { Footer, HeroE, Outline } from '@/components/sections';
import { Dots, ChunkDrips, EdgeDrips } from '@/components/patterns/Patterns';
import { PageMotion } from '@/components/motion/PageMotion';

export const metadata: Metadata = {
  title: '3i Africa Summit, Accra 2026',
  description: 'Case study: event management for the 3i Africa Summit at the AICC, Accra, 2026.',
};

export default function Case() {
  return (
    <PageMotion>
      <HeroE
        bg={C.night}
        wall={C.nightW}
        glow={C.yellow}
        col={C.yellow}
        ch="Case study"
        eyebrow="(Case study)"
        photos={[
          ['i3speaker', 'Keynotes'],
          ['i3panel', 'Panels'],
          ['i3room', 'The room'],
        ]}
        words={['3i Africa', 'Summit,', 'Accra 2026.']}
        shards={[
          ['M1240 100 L1520 150 L1300 222 Z', C.orange],
          ['M240 1000 L520 830 L560 870 L280 1040 Z', C.yellow],
        ]}
      />

      <Sec bg={C.forest} ch="The case" h={1200}>
        <Abs x={60} y={150} fs={96} c={C.green} cls="unb" s={{ letterSpacing: '-.03em' }} as="h2" m={{ fs: 40 }}>
          The case
        </Abs>
        {[
          ['THE CHALLENGE', 'To come from E-volution.'],
          ['APPROACH', 'To come from E-volution.'],
          ['OUTCOME', 'To come from E-volution.'],
          ['WHAT WE DID', 'Event management, coordination and organising.'],
        ].map(([a, b], i) => (
          <div key={a} className="caseRow">
            <Hair x={60} y={330 + i * 150} w={780} c={C.green} />
            <Abs x={60} y={360 + i * 150} fs={16} c={C.green} s={{ letterSpacing: '.12em' }} m={{ mt: 10 }}>
              {a}
            </Abs>
            <Abs
              x={360}
              y={354 + i * 150}
              w={480}
              fs={26}
              c={C.green}
              s={{ lineHeight: 1.2, opacity: i === 3 ? 1 : 0.7 }}
            >
              {b}
            </Abs>
          </div>
        ))}
        <ChunkDrips c={C.green} x={1010} y={900} w={560} h={196} seed={8} />
        <Abs
          x={960}
          y={170}
          w={700}
          h={800}
          cls="E glance chunk"
          s={{ background: C.green, color: C.forest, padding: '40rem' }}
          m={{ mt: 24 }}
        >
          <T fs={64} cls="unb" s={{ lineHeight: 0.96 }} m={{ fs: 34 }}>
            At a<br />
            glance.
          </T>
          {[
            ['CLIENT', '3i Africa Summit'],
            ['WHERE', 'AICC, Accra'],
            ['WHEN', '2026, over three days'],
            ['FORMAT', 'Keynotes, panels and pitches'],
          ].map(([a, b]) => (
            <div key={a}>
              <T fs={14} s={{ marginTop: '40rem', letterSpacing: '.12em' }}>
                {a}
              </T>
              <T fs={30} cls="unb" s={{ marginTop: '6rem', maxWidth: '520rem' }} m={{ fs: 19 }}>
                {b}
              </T>
            </div>
          ))}
        </Abs>
      </Sec>

      <Outline
        bg={C.night}
        lines={['KEYNOTES ·', 'PANELS ·', 'PITCHES.']}
        col={C.yellow}
        stripes="bl"
        size={150}
        ch="The format"
        fill={1}
      />

      <Sec bg={C.red} ch="From the room" h={1200} a={C.orange}>
        <Dots x={40} y={60} c={C.yellow} />
        <Abs x={440} y={110} fs={20} c={C.orange} s={{ letterSpacing: '.06em' }}>
          ● REC 3i AFRICA SUMMIT, ACCRA 2026
        </Abs>
        <div
          className="abs player isPh"
          style={{
            left: '144rem',
            top: '150rem',
            width: '1440rem',
            height: '760rem',
            overflow: 'hidden',
            ['--ar' as string]: '1440 / 760',
          }}
        >
          {['i3speaker', 'i3panel', 'i3room'].map((p, i) => (
            <div
              key={p}
              className="ph pl"
              style={{ backgroundImage: `url(/assets/${p}.jpg)`, opacity: i === 1 ? 1 : 0 }}
            />
          ))}
        </div>
        <VF x={110} y={116} w={1508} h={828} c={C.orange} />
        <div
          className="abs"
          style={{
            left: '144rem',
            top: '1000rem',
            width: '1440rem',
            height: '3rem',
            background: 'rgba(255,106,0,.3)',
            ['--mw' as string]: '100%',
          }}
        >
          <div className="prog" style={{ width: '50%', height: '100%', background: C.orange }} />
        </div>
        <div className="abs chaps" style={{ left: 0, top: 0 }}>
          {[
            ['01  Keynotes', 144],
            ['02  Panels', 624],
            ['03  The room', 1104],
          ].map(([t, x], i) => (
            <T
              key={t as string}
              fs={20}
              c={C.orange}
              cls="chap"
              s={{ position: 'absolute', left: `${x}rem`, top: '1030rem', opacity: i === 1 ? 1 : 0.6 }}
            >
              {t}
            </T>
          ))}
        </div>
      </Sec>

      <Sec bg={C.cream} ch="More from 2026" h={1117}>
        <EdgeDrips c={C.red} seed={10} />
        <Abs x={60} y={150} fs={96} c={C.night} cls="unb" s={{ letterSpacing: '-.03em' }} as="h2" m={{ fs: 36 }}>
          More from 2026
        </Abs>
        {[
          ['cocacola', 'Coca-Cola ECCBC', 'Leadership meeting · 2026', 'E'],
          ['intercem', 'Intercem Africa', 'Conference · Ghana · 2026', 'Ef'],
        ].map(([p, n, c, s], i) => (
          <div key={p} className="more">
            <Abs x={60 + i * 820} y={320} w={780} h={460} cls={s} ph={p} m={{ mt: 16 }} />
            <Abs x={60 + i * 820} y={800} fs={36} c={C.night} cls="unb" m={{ fs: 20 }}>
              {n}
            </Abs>
            <Abs x={60 + i * 820} y={850} fs={18} c={C.night} s={{ opacity: 0.8 }}>
              {c}
            </Abs>
          </div>
        ))}
        <Btn href="/work/" x={60} y={930} bg={C.orange} m={{ mt: 20 }}>
          ← Back to work
        </Btn>
      </Sec>
      <Footer shard="M1120 980 L1440 700 L1350 1060 Z" />
    </PageMotion>
  );
}
