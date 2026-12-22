import type { Metadata } from 'next';
import { Abs, C, Glow, Hair, Ph, Sec, T, Wall } from '@/components/ui/kit';
import { Footer } from '@/components/sections';
import { Dots, EdgeDrips, Shard } from '@/components/patterns/Patterns';
import { PageMotion } from '@/components/motion/PageMotion';
import { TYPES, WORK, ROWS, FLO } from '@/content/work';
import { SpinSeal } from '@/components/interactive/SpinSeal';

export const metadata: Metadata = {
  title: 'Work',
  description: '14 events, 2015 to 2026. Summits, awards, festivals, sport, broadcast and corporate.',
};

export default function Work() {
  return (
    <PageMotion>
      <Sec bg={C.red} ch="Our work" h={1117} cls="hero" a={C.orange}>
        <Wall c={C.redW} />
        <Glow x={214} y={80} w={1300} h={1000} c={C.orange} />
        {FLO.map(([p, x, y, w, h, r, s]) => (
          <div
            key={p}
            className={`abs ${s} flo deco`}
            style={{
              left: `${x}rem`,
              top: `${y}rem`,
              width: `${w}rem`,
              height: `${h}rem`,
              transform: `rotate(${r}deg)`,
              overflow: 'hidden',
            }}
          >
            <Ph img={p} />
          </div>
        ))}
        <Shard h={1117} paths={[['M490 250 L770 205 L560 420 Z', C.yellow]]} />
        <Abs x={544} y={300} w={640} h={340} cls="Ew heroChunk chunk" s={{ background: C.orange }} m={{ mt: 20 }}>
          <h1
            className="fs abs"
            style={{
              position: 'absolute',
              left: '40rem',
              top: '18rem',
              fontSize: '110rem',
              ['--fs' as string]: 110,
              color: C.red,
              fontWeight: 700,
            }}
          >
            Our
          </h1>
          <div
            className="fs abs"
            aria-hidden
            style={{
              position: 'absolute',
              left: '336rem',
              top: '170rem',
              fontSize: '110rem',
              ['--fs' as string]: 110,
              color: C.red,
            }}
          >
            work.
          </div>
        </Abs>
        <Abs
          x={544}
          y={680}
          w={640}
          fs={24}
          c={C.orange}
          s={{ textAlign: 'center', lineHeight: 1.22 }}
          m={{ al: 'left' }}
        >
          14 events, 2015 – 2026. Summits, awards, festivals, sport, broadcast and corporate.
        </Abs>
        <SpinSeal x={394} y={490} glow={C.orange} />
      </Sec>

      <Sec bg={C.night} ch="Events by type" h={1117} cls="typePin">
        <div
          className="abs Ew typeChunk deco"
          style={{ left: '40rem', top: '156rem', width: '840rem', height: '120rem', background: C.yellow }}
        />
        <div className="abs types" style={{ left: 0, top: 0, ['--o' as string]: 1 }}>
          {TYPES.map((t, i) => (
            <div
              key={t.t}
              className="unb type fs"
              data-head={t.head}
              data-name={t.name}
              data-meta={t.meta}
              style={{
                position: 'absolute',
                left: '72rem',
                top: `${170 + i * 130}rem`,
                fontSize: '84rem',
                ['--fs' as string]: 84,
                ['--mfs' as string]: '30px',
                letterSpacing: '-.03em',
                color: i ? C.yellow : C.night,
                opacity: i ? 0.28 : 1,
              }}
            >
              {t.t}
            </div>
          ))}
        </div>
        <Abs x={1000} y={180} fs={16} c={C.yellow} cls="tCount" s={{ letterSpacing: '.1em' }}>
          (EVENTS BY TYPE) 01 / 06
        </Abs>
        <Abs x={1000} y={220} w={640} fs={56} c={C.yellow} cls="tHead" s={{ lineHeight: 1 }} as="h2">
          {TYPES[0].head}
        </Abs>
        <Shard h={1117} paths={[['M930 760 L1086 682 L1034 760 L1125 754 L956 905 L995 806 Z', C.orange]]} />
        <div
          className="abs E tSwap isPh"
          style={{
            left: '1000rem',
            top: '400rem',
            width: '640rem',
            height: '440rem',
            overflow: 'hidden',
            transform: 'rotate(-3deg)',
            ['--ar' as string]: '640 / 440',
            ['--o' as string]: 2,
          }}
        >
          {TYPES.map((t, i) => (
            <div
              key={t.img}
              className="ph"
              style={{ backgroundImage: `url(/assets/${t.img}.jpg)`, opacity: i ? 0 : 1 }}
            />
          ))}
        </div>
        <Abs x={1000} y={880} fs={24} c={C.yellow} cls="unb tName" m={{ o: 3 }}>
          {TYPES[0].name}
        </Abs>
        <Abs x={1000} y={918} fs={16} c={C.yellow} cls="tMeta" s={{ letterSpacing: '.1em', opacity: 0.8 }} m={{ o: 3 }}>
          {TYPES[0].meta}
        </Abs>
      </Sec>

      <Sec bg={C.night} ch="Selected work" h={1900} a={C.orange}>
        <Wall c={C.nightW} n={23} />
        <Dots x={1150} y={470} c={C.green} />
        <Abs x={544} y={140} w={640} h={300} cls="Ew chunk" s={{ background: C.orange }}>
          <T fs={60} c={C.night} cls="abs" s={{ position: 'absolute', left: '30rem', top: '26rem' }}>
            Fourteen events,
          </T>
          <T fs={56} c={C.night} cls="abs" s={{ position: 'absolute', left: '66rem', top: '204rem' }}>
            three continents.
          </T>
        </Abs>
        <div className="abs cardGrid" style={{ left: 0, top: 0, width: '100%' }}>
          {WORK.map(([n, c, p, href], i) => {
            const col = i % 3,
              row = Math.floor(i / 3),
              x = 40 + col * 560,
              y = 560 + row * 620 + [30, -30, 10][col];
            const inner = (
              <>
                <div
                  className="cimg"
                  style={{ position: 'relative', width: '100%', aspectRatio: '530 / 330', overflow: 'hidden' }}
                >
                  <Ph img={p} />
                </div>
                <T fs={34} c={C.orange} s={{ marginTop: '20rem' }} m={{ fs: 22 }}>
                  {n}
                </T>
                <T fs={18} c={C.orange} s={{ opacity: 0.75, marginTop: '6rem' }}>
                  {c}
                </T>
                {href && (
                  <T fs={14} c={C.orange} s={{ marginTop: '10rem', textDecoration: 'underline' }}>
                    SEE THE CASE →
                  </T>
                )}
              </>
            );
            const st = {
              position: 'absolute' as const,
              left: `${x}rem`,
              top: `${y}rem`,
              width: '530rem',
              display: 'block',
            };
            return href ? (
              <a key={n} href={href} data-case={href} className="card" style={st}>
                {inner}
              </a>
            ) : (
              <div key={n} className="card" style={st}>
                {inner}
              </div>
            );
          })}
        </div>
      </Sec>

      <Sec bg={C.cream} ch="Every event" h={1300}>
        <EdgeDrips c={C.night} seed={12} />
        <Abs x={60} y={150} fs={96} c={C.night} cls="unb" s={{ letterSpacing: '-.03em' }} as="h2" m={{ fs: 40 }}>
          Every event
        </Abs>
        <Abs x={60} y={280} fs={20} c={C.night} s={{ opacity: 0.8 }}>
          By year, newest first
        </Abs>
        {ROWS.map((r, i) => {
          const y = 380 + i * 118;
          return (
            <div key={i}>
              <Hair x={60} y={y} w={1608} c={C.night} />
              <div
                className="abs row"
                data-i={i}
                style={{ left: '60rem', top: `${y}rem`, width: '1608rem', height: '118rem', color: C.night }}
              >
                <span className="abs" style={{ left: 0, top: '40rem', fontSize: '20rem' }}>
                  {r[0]}
                </span>
                <span className="abs rn" style={{ left: '180rem', top: '30rem', fontSize: '40rem' }}>
                  {r[1]}
                </span>
                <span className="abs" style={{ left: '840rem', top: '44rem', fontSize: '20rem' }}>
                  {r[2]}
                </span>
                <span className="abs" style={{ left: '1090rem', top: '44rem', fontSize: '20rem' }}>
                  {r[3]}
                </span>
              </div>
            </div>
          );
        })}
        <Hair x={60} y={1088} w={1608} c={C.night} />
        <div
          className="abs follow Eb deco"
          style={{
            left: '1290rem',
            top: '360rem',
            width: '200rem',
            height: '150rem',
            transform: 'rotate(-6deg)',
            overflow: 'hidden',
          }}
        >
          <Ph img="i3room" />
        </div>
        <Abs x={60} y={1118} fs={18} c={C.night} s={{ opacity: 0.7 }}>
          More events to come from E-volution.
        </Abs>
      </Sec>
      <Footer shard="M1100 1040 L1300 640 L1440 1000 Z" />
    </PageMotion>
  );
}
