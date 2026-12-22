import type { Metadata } from 'next';
import { Abs, C, Glow, Orbit, Sec, T, Wall } from '@/components/ui/kit';
import { Footer, WallSlogan } from '@/components/sections';
import { LogoPlay } from '@/components/interactive/LogoPlay';
import { Dots, Shard, Stripes } from '@/components/patterns/Patterns';
import { PageMotion } from '@/components/motion/PageMotion';
import { YEARS, CITIES, NUMBERS, PROMISES } from '@/content/about';

export const metadata: Metadata = {
  title: 'About us',
  description:
    'Since September 2010: five people, one laptop, no clients. Now a marketing communications firm in Accra and Abu Dhabi.',
};

export default function About() {
  return (
    <PageMotion>
      <LogoPlay
        ch="About us"
        bg={C.red}
        wall={C.redW}
        col={C.orange}
        eyebrow="(About us)"
        words={['Five people,', 'one laptop,', 'no clients.']}
        capL="September 2010 · Osu Ring Way Estates, Accra"
        capR="01 / 03   The crew"
        photos={[
          { img: 'crew', label: 'The crew, 2010' },
          { img: 'guba', label: 'GUBA Awards' },
          { img: 'zenith', label: 'Zenith Bank Health Walk' },
          { img: 'gubastage', label: 'GUBA stage' },
          { img: 'i3room', label: '3i Africa Summit' },
          { img: 'eatghana', label: 'Eat Ghana' },
        ]}
      />

      <Sec bg={C.night} ch="We are" h={1117}>
        <Stripes x={1340} y={760} mirror />
        <h2 className="sr">We are</h2>
        <Abs x={60} y={380} fs={190} c={C.yellow} cls="unb weL" m={{ fs: 56, o: 0 }}>
          WE
        </Abs>
        <Abs r={60} y={380} fs={190} c={C.yellow} cls="unb weR" m={{ fs: 56, o: 0 }}>
          ARE
        </Abs>
        <Abs x={560} y={200} fs={15} c={C.yellow} s={{ opacity: 0.8 }} m={{ o: 1 }}>
          (01) since 2010
        </Abs>
        <Abs x={1000} y={200} fs={15} c={C.yellow} s={{ opacity: 0.8 }} m={{ o: 1 }}>
          (02) Accra · Abu Dhabi
        </Abs>
        <Abs x={560} y={250} w={600} h={300} cls="E weP" ph="i3room" m={{ o: 2 }} />
        <Abs x={560} y={580} w={600} fs={22} c={C.yellow} cls="unb" s={{ lineHeight: 1.18 }} m={{ o: 3 }}>
          A GLOBAL MARKETING COMMUNICATIONS FIRM WITH FOOTPRINTS IN AFRICA, EUROPE, NORTH AMERICA AND THE MIDDLE EAST.
        </Abs>
        <Abs x={560} y={820} w={600} fs={18} c={C.yellow} s={{ lineHeight: 1.25, opacity: 0.8 }} m={{ o: 4 }}>
          From conceptualisation to execution, we create and manage scripted and unscripted events, with content that
          excites.
        </Abs>
      </Sec>

      <Sec bg={C.forest} ch="Since 2010" h={1117} cls="yearPin">
        <Dots x={1330} y={120} c={C.green} />
        <Wall c="#102D1B" n={16} size={92} />
        <Glow x={314} y={60} w={1100} h={760} c={C.green} o={0.22} />
        <Abs x={60} y={110} fs={18} c={C.green} s={{ opacity: 0.8 }}>
          [ since 2010 ]
        </Abs>
        <div
          className="abs tilt ySwap isPh"
          style={{
            left: '464rem',
            top: '150rem',
            width: '800rem',
            height: '560rem',
            overflow: 'hidden',
            transform: 'rotate(-7deg)',
            boxShadow: '0 30rem 50rem rgba(0,0,0,.5)',
            ['--ar' as string]: '800 / 560',
            ['--o' as string]: 1,
          }}
        >
          {YEARS.map((y, i) => (
            <div
              key={y.y}
              className="ph"
              style={{ backgroundImage: `url(/assets/${y.img}.jpg)`, opacity: i ? 0 : 1 }}
            />
          ))}
        </div>
        <div
          className="abs ystack"
          style={{ left: 0, top: 0, width: '100%', height: '1117rem', overflow: 'hidden', ['--o' as string]: 2 }}
        >
          <div className="in">
            {YEARS.map(y => (
              <div
                key={y.y}
                className="unb si"
                data-cap={y.cap}
                style={{
                  height: '170rem',
                  lineHeight: '170rem',
                  textAlign: 'center',
                  fontSize: '150rem',
                  color: C.green,
                }}
              >
                {y.y}
              </div>
            ))}
          </div>
        </div>
        <Abs x={464} y={790} w={800} fs={26} c={C.green} cls="yCap" s={{ textAlign: 'center' }} m={{ o: 3 }}>
          {YEARS[0].cap}
        </Abs>
        <div
          className="abs"
          style={{
            left: '200rem',
            top: '930rem',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '16rem 80rem',
            color: C.green,
            ['--o' as string]: 4,
          }}
        >
          {[
            ['SEPTEMBER 2010', '01 laptop · 01 modem · 00 clients'],
            ['WHERE', 'Osu Ring Way Estates, Accra'],
            ['FIRST CLIENTS', 'Daviva runway show, Holiday Inn · Brussels Airlines’ launch in Ghana'],
          ].map(([a, b]) => (
            <div key={a} style={{ width: '400rem', maxWidth: '100%' }}>
              <T fs={12} s={{ letterSpacing: '.14em', opacity: 0.7 }}>
                {a}
              </T>
              <T fs={18} s={{ lineHeight: 1.25, marginTop: '6rem' }}>
                {b}
              </T>
            </div>
          ))}
        </div>
      </Sec>

      <Sec bg={C.night} ch="On tour" h={1500} a={C.orange}>
        <Wall c={C.nightW} n={18} />
        <Abs x={544} y={140} w={640} h={300} cls="Ew chunk" s={{ background: C.orange }}>
          <T fs={96} c={C.night} cls="abs" s={{ position: 'absolute', left: '36rem', top: '20rem' }}>
            On
          </T>
          <T fs={96} c={C.night} cls="abs" s={{ position: 'absolute', left: '356rem', top: '160rem' }}>
            tour.
          </T>
        </Abs>
        <Abs
          x={544}
          y={480}
          w={640}
          fs={26}
          c={C.orange}
          s={{ textAlign: 'center', lineHeight: 1.2 }}
          m={{ al: 'left' }}
        >
          Footprints in Africa, Europe, North America and the Middle East.
        </Abs>
        <Orbit x={-86} y={640} w={1900} h={560} rot={-4} c={C.orange} />
        <div className="abs cities" style={{ left: 0, top: 0, width: '100%', height: '100%' }}>
          <Shard h={1500} paths={[['M830 660 L1070 600 L910 790 Z', C.yellow]]} />
          {CITIES.map(([n, c, p], i) => {
            const x = 40 + i * 420,
              y = 700 + (i % 2 ? 60 : 0),
              solid = p.startsWith('#');
            return (
              <div
                key={n}
                className="cityW"
                style={{ position: 'absolute', left: `${x}rem`, top: `${y}rem`, width: '380rem' }}
              >
                <div
                  className={`${i % 2 ? 'Ef' : 'E'} city`}
                  style={{
                    position: 'relative',
                    width: '380rem',
                    height: '420rem',
                    overflow: 'hidden',
                    background: solid ? p : 'none',
                  }}
                >
                  {solid ? (
                    <T
                      fs={40}
                      c={C.night}
                      cls="unb"
                      s={{ position: 'absolute', left: `${i % 2 ? 90 : 30}rem`, top: '170rem' }}
                    >
                      {n.split('  ')[1]}
                    </T>
                  ) : (
                    <div className="ph" style={{ backgroundImage: `url(/assets/${p}.jpg)` }} />
                  )}
                </div>
                <div style={{ marginTop: '20rem', color: C.orange }}>
                  <T fs={22} s={{ letterSpacing: '.06em' }}>
                    {n}
                  </T>
                  <T fs={18} s={{ opacity: 0.8, marginTop: '6rem' }}>
                    {c}
                  </T>
                </div>
              </div>
            );
          })}
        </div>
        <div
          className="abs unb ride"
          style={{
            left: '1500rem',
            top: '600rem',
            width: '170rem',
            height: '170rem',
            borderRadius: '50%',
            background: C.yellow,
            color: C.night,
            fontSize: '22rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            lineHeight: 1.05,
          }}
        >
          4<br />
          REGIONS
        </div>
      </Sec>

      <Sec bg={C.cream} ch="By the numbers" h={1240}>
        <h2 className="sr">By the numbers</h2>
        <Dots x={1560} y={110} c={C.orange} />
        <div className="abs nums" style={{ left: 0, top: 0, width: '100%', height: '560rem' }}>
          {NUMBERS.map(([n, l, c], i) => (
            <div
              key={l}
              className="num"
              style={{
                position: 'absolute',
                left: `${60 + i * 420}rem`,
                top: '120rem',
                width: '340rem',
                color: C.night,
              }}
            >
              <T
                fs={190}
                cls="unb"
                s={{
                  letterSpacing: '-.04em',
                  ...(i ? { color: 'transparent', WebkitTextStroke: `2.5rem ${C.night}` } : {}),
                }}
                m={{ fs: 64 }}
              >
                {n}
              </T>
              <T fs={16} s={{ letterSpacing: '.14em', marginTop: '10rem' }}>
                {l}
              </T>
              <T fs={20} s={{ lineHeight: 1.25, opacity: 0.85, marginTop: '12rem' }}>
                {c}
              </T>
            </div>
          ))}
        </div>
        <div className="abs proms" style={{ left: 0, top: 0, width: '100%', height: '100%' }}>
          {PROMISES.map(([n, c, bg, fg], i) => (
            <div
              key={n}
              className={`${i % 2 ? 'Ef' : 'E'} prom`}
              style={{
                position: 'absolute',
                left: `${60 + i * 410}rem`,
                top: '620rem',
                width: '380rem',
                height: '520rem',
                background: bg,
                color: fg,
                padding: `40rem 36rem 0 ${i % 2 ? 110 : 36}rem`,
              }}
            >
              <T fs={14} s={{ letterSpacing: '.1em' }}>{`Promise 0${i + 1}`}</T>
              <T fs={32} cls="unb" s={{ lineHeight: 1, marginTop: '16rem', width: '260rem' }}>
                {n}
              </T>
              <T fs={19} s={{ lineHeight: 1.25, marginTop: '150rem', width: '250rem' }}>
                {c}
              </T>
            </div>
          ))}
        </div>
      </Sec>
      <WallSlogan
        ch="Go big"
        bg={C.yellow}
        c={C.night}
        shadow={C.orange}
        lines={[
          { t: 'GO BIG', x: 60, y: 150, fs: 400 },
          { t: 'OR GO HOME', x: 313, y: 540, fs: 400 },
        ]}
      />
      <Footer drips={C.yellow} />
    </PageMotion>
  );
}
