import { Abs, C, Ph, Sec, T, Btn } from '@/components/ui/kit';
import { Footer, Outline, Reel, Wave, WallSlogan } from '@/components/sections';
import { LogoPlay } from '@/components/interactive/LogoPlay';
import { ChunkDrips, EdgeDrips, Shard } from '@/components/patterns/Patterns';
import { PageMotion } from '@/components/motion/PageMotion';
import { CASES, EVENTS } from '@/content/home';
import { TLink } from '@/components/ui/TLink';

export default function Home() {
  return (
    <PageMotion>
      <LogoPlay
        ch="E-volution"
        bg={C.red}
        wall={C.redW}
        col={C.orange}
        words={['From', 'concept to', 'show day.']}
        capL="Accra · Abu Dhabi · since 2010"
        capR="03 / 06   GUBA Awards"
        photos={[
          { img: 'guba', label: 'GUBA Awards' },
          { img: 'i3speaker', label: '3i Africa Summit' },
          { img: 'zenith', label: 'Zenith Bank Health Walk' },
          { img: 'gubastage', label: 'GUBA stage' },
          { img: 'intercem', label: 'Intercem Africa' },
          { img: 'eatghana', label: 'Eat Ghana' },
        ]}
      />

      <Sec bg={C.night} ch="Our story" h={1500}>
        <p
          className="abs mani fs"
          style={{
            left: '32rem',
            top: '170rem',
            width: '1660rem',
            fontSize: '86rem',
            ['--fs' as string]: 86,
            ['--mfs' as string]: '30px',
            lineHeight: 1.12,
            letterSpacing: '-.015em',
            textIndent: '360rem',
            color: C.yellow,
          }}
        >
          In September 2010, five people walked out with one laptop, a modem and no clients. Original content, and new
          ways to make everyday work better. Your brand leads every decision, so the results are strong.
        </p>
        <Abs x={32} y={1130} fs={22} c={C.yellow} s={{ lineHeight: 1.2 }}>
          Since 2010, from Accra
          <br />
          to London to Abu Dhabi.
        </Abs>
        <Btn href="/about/" x={32} y={1230}>
          About us
        </Btn>
        <Shard h={1500} paths={[['M540 1160 L750 1050 L670 1160 L782 1148 L580 1332 L642 1210 Z', C.orange]]} />
        <Abs x={836} y={920} w={860} h={480} cls="reelTile" ph="zenith" s={{ cursor: 'pointer' }} m={{ mt: 12 }} />
        <Abs x={836} y={1414} fs={22} c={C.yellow}>
          E-volution® Showreel
        </Abs>
      </Sec>

      <Reel bg={C.night} img="gubastage" riders={['guba', 'intercem', 'vodafone']} />

      <Sec bg={C.forest} ch="What we do" h={1117}>
        <h2 className="sr">What we do</h2>
        <Abs x={60} y={250} fs={150} c={C.green} cls="unb" s={{ lineHeight: 0.92 }} m={{ fs: 52 }}>
          WHAT
          <br className="dOnly" /> WE
        </Abs>
        <Abs r={32} y={236} fs={260} c={C.green} cls="unb" m={{ fs: 52 }}>
          DO
        </Abs>
        <div className="dash deco" style={{ left: '700rem', top: '386rem', width: '440rem', height: '56rem' }} />
        <Abs
          x={700}
          y={262}
          w={440}
          h={300}
          cls="svlist"
          s={{
            overflow: 'hidden',
            WebkitMaskImage: 'linear-gradient(transparent,#000 30%,#000 70%,transparent)',
            maskImage: 'linear-gradient(transparent,#000 30%,#000 70%,transparent)',
          }}
        >
          <div className="in">
            {[
              'Event management',
              'Audio-visual',
              'Brand activations',
              'Advertising',
              'Event management',
              'Audio-visual',
            ].map((s, i) => (
              <T
                key={i}
                fs={24}
                c={C.green}
                s={{ height: '62rem', lineHeight: '62rem', textAlign: 'center' }}
                m={{ fs: 20 }}
              >
                {s}
              </T>
            ))}
          </div>
        </Abs>
        <Abs x={700} y={660} w={440} fs={20} c={C.green} s={{ textAlign: 'center', lineHeight: 1.25 }}>
          From conceptualisation to execution, we create and manage scripted and unscripted events.
        </Abs>
        <div className="abs strip" style={{ left: '32rem', top: '830rem', display: 'flex', gap: '12rem' }}>
          {[
            'guba',
            'i3speaker',
            'zenith',
            'intercem',
            'cocacola',
            'vodafone',
            'eatghana',
            'crew',
            'guba',
            'i3speaker',
            'zenith',
            'intercem',
          ].map((p, i) => (
            <div key={i} style={{ position: 'relative', width: '196rem', height: '124rem', flex: 'none' }}>
              <Ph img={p} />
            </div>
          ))}
        </div>
      </Sec>

      {/* pinned: one E morphs and recolours through the case studies; the photo and the details swap with it */}
      <Sec bg={C.forest} ch="Case studies" h={1000} cls="casePin">
        <h2 className="sr">Case studies</h2>
        <Abs x={60} y={140} fs={17} c={C.green} cls="caseCount">
          (Case studies) 01 / 0{CASES.length}
        </Abs>
        <div
          className="abs E svM"
          style={{ left: '374rem', top: '170rem', width: '980rem', height: '680rem', background: C.orange }}
        />
        {CASES.map((c, i) => (
          <div key={c.img} className="svL" data-col={c.col} style={{ position: 'absolute', inset: 0, color: c.col }}>
            <h3
              className="abs unb svN fs"
              style={{
                ...(i % 2
                  ? { left: `${374 + 980 * 0.2 + 30}rem` }
                  : { right: `${1728 - 374 - 980 + 48}rem`, textAlign: 'right' }),
                top: '210rem',
                fontSize: '78rem',
                ['--fs' as string]: 78,
                ['--mfs' as string]: '30px',
                lineHeight: 0.92,
                color: C.night,
              }}
            >
              {c.name[0]}
              <br />
              {c.name[1]}
            </h3>
            <div
              className="abs svP isPh"
              style={{
                left: `${i % 2 ? 930 : 280}rem`,
                top: '470rem',
                width: '520rem',
                height: '340rem',
                transform: `rotate(${i % 2 ? 4 : -4}deg)`,
                boxShadow: '0 30rem 50rem rgba(0,0,0,.45)',
                overflow: 'hidden',
                ['--ar' as string]: '520 / 340',
              }}
            >
              <Ph img={c.img} />
            </div>
            <div
              className="abs unb svNum fs"
              style={{
                ...(i % 2 ? { left: '60rem' } : { right: '60rem' }),
                top: '640rem',
                fontSize: '150rem',
                ['--fs' as string]: 150,
                ['--mfs' as string]: '40px',
                color: c.col,
              }}
            >
              0{i + 1}
            </div>
            <div
              className="abs svD fs"
              style={{
                ...(i % 2 ? { right: '340rem', textAlign: 'right' } : { left: '60rem' }),
                top: '880rem',
                width: '520rem',
                fontSize: '20rem',
                ['--fs' as string]: 20,
                lineHeight: 1.3,
                color: c.col,
              }}
            >
              {c.meta}
              {c.href ? (
                <>
                  <br />
                  <TLink href={c.href} style={{ textDecoration: 'underline' }}>
                    See the case →
                  </TLink>
                </>
              ) : null}
            </div>
          </div>
        ))}
        <div
          className="abs svDots"
          style={{ left: 0, width: '100%', top: '960rem', textAlign: 'center', color: C.green }}
        >
          {CASES.map((_, i) => (
            <i key={i} className={i ? '' : 'on'} />
          ))}
        </div>
      </Sec>

      <Sec bg={C.night} ch="Our work" h={860}>
        <ChunkDrips c={C.orange} x={584} y={370} w={520} h={182} seed={3} />
        <Abs x={544} y={140} w={640} h={300} cls="Ew chunk" s={{ background: C.orange }} m={{ o: 0 }}>
          <T fs={64} c={C.night} cls="abs" s={{ position: 'absolute', left: '36rem', top: '26rem' }}>
            Fourteen events,
          </T>
          <T fs={56} c={C.night} cls="abs" s={{ position: 'absolute', left: '66rem', top: '204rem' }}>
            three continents.
          </T>
        </Abs>
        <Btn href="/work/" x={1090} y={460} bg={C.orange}>
          See our work
        </Btn>
        <Abs x={560} y={560} w={560} fs={26} c={C.orange} s={{ lineHeight: 1.18 }}>
          Every room we have run, from Accra to London to Abu Dhabi.
        </Abs>
      </Sec>

      {/* pinned: scroll through the events, the sharp one sets the photo and the details */}
      <Sec bg={C.night} ch="Our work" h={1117} cls="stackPin">
        <div className="abs stack" style={{ left: 0, top: 0, width: '100%', height: '1117rem', overflow: 'hidden' }}>
          <div className="in">
            {EVENTS.map(e => (
              <div
                key={e.name}
                className="unb si"
                data-name={e.name2}
                data-where={e.where}
                data-format={e.format}
                data-href={e.case}
                style={{
                  height: '150rem',
                  lineHeight: '150rem',
                  textAlign: 'center',
                  fontSize: '84rem',
                  letterSpacing: '-.02em',
                  color: C.orange,
                }}
              >
                {e.name}
              </div>
            ))}
          </div>
        </div>
        <div
          className="abs tilt swap isPh"
          style={{
            left: '524rem',
            top: '120rem',
            width: '680rem',
            height: '440rem',
            overflow: 'hidden',
            transform: 'rotate(-6deg)',
            boxShadow: '0 30rem 50rem rgba(0,0,0,.5)',
            ['--ar' as string]: '680 / 440',
          }}
        >
          {EVENTS.map((e, i) => (
            <div
              key={e.img}
              className="ph"
              data-i={i}
              style={{ backgroundImage: `url(/assets/${e.img}.jpg)`, opacity: i ? 0 : 1 }}
            />
          ))}
        </div>
        <div
          className="abs details"
          style={{
            left: '560rem',
            top: '850rem',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '20rem 120rem',
            color: C.orange,
          }}
        >
          {(
            [
              ['WHERE', 1],
              ['FORMAT', 2],
            ] as const
          ).map(([a, k]) => (
            <div key={a}>
              <T fs={12} s={{ letterSpacing: '.14em', opacity: 0.6 }}>
                {a}
              </T>
              <T fs={18} cls={`d${k}`} s={{ marginTop: '8rem', minWidth: '240rem' }}>
                {[EVENTS[0].name2, EVENTS[0].where, EVENTS[0].format][k]}
              </T>
            </div>
          ))}
          <a
            href="/work/3i-africa-summit/"
            data-case="/work/3i-africa-summit/"
            className="cardlink dCase"
            style={{ visibility: 'hidden' }}
          >
            <T fs={16} s={{ textDecoration: 'underline', marginTop: '20rem' }}>
              SEE THE CASE →
            </T>
          </a>
        </div>
        <Btn href="/work/" x={1440} y={96} bg={C.orange}>
          See every event
        </Btn>
      </Sec>

      <Sec bg={C.cream} ch="Key facts" h={1500}>
        <EdgeDrips c={C.night} seed={4} />
        <Abs x={240} y={140} w={560} h={480} cls="E chunk" s={{ background: C.orange }}>
          <T fs={62} c={C.night} cls="abs" s={{ position: 'absolute', left: '60rem', top: '110rem', lineHeight: 1.04 }}>
            Sixteen years,
            <br />
            in three
            <br />
            numbers.
          </T>
        </Abs>
        <Abs x={900} y={210} w={520} fs={28} c={C.night} s={{ lineHeight: 1.18 }}>
          FIFA, the African Union, AfDB and eleven more.
        </Abs>
        <Btn href="/about/" x={900} y={420} bg={C.night} c={C.cream}>
          About us
        </Btn>
        {[
          ['ACCRA', 184],
          ['SINCE 2010', 384],
        ].map(([l, x]) => (
          <div key={l as string}>
            <div
              className="oval"
              style={{ left: `${x}rem`, top: '710rem', width: '170rem', height: '500rem', color: C.night }}
            />
            <div
              className="vlab dOnly"
              style={{
                left: `${(x as number) + 5}rem`,
                top: '950rem',
                width: '160rem',
                textAlign: 'center',
                color: C.night,
              }}
            >
              {l}
            </div>
          </div>
        ))}
        <Abs
          x={584}
          y={710}
          w={500}
          h={500}
          cls="circ"
          s={{ borderRadius: '50%', background: C.night, color: C.cream, textAlign: 'center', paddingTop: '90rem' }}
          m={{ w: '280px', mt: 18 }}
        >
          <T fs={16} s={{ letterSpacing: '.1em' }}>
            YEARS IN EVENTS
          </T>
          <T fs={170} cls="unb" s={{ lineHeight: 1.1 }} m={{ fs: 96 }}>
            16
          </T>
          <T fs={20} s={{ lineHeight: 1.25 }}>
            Founded in Accra,
            <br />
            September 2010.
          </T>
        </Abs>
        {[
          ['14 · CLIENTS', 1114],
          ['2 · OFFICES', 1314],
        ].map(([l, x]) => (
          <div key={l as string}>
            <div
              className="oval"
              style={{ left: `${x}rem`, top: '710rem', width: '170rem', height: '500rem', color: C.night }}
            />
            <div
              className="vlab dOnly"
              style={{
                left: `${(x as number) - 15}rem`,
                top: '950rem',
                width: '200rem',
                textAlign: 'center',
                color: C.night,
              }}
            >
              {l}
            </div>
          </div>
        ))}
        <Abs fs={18} c={C.night} cls="mOnly" m={{ mt: 10 }}>
          Accra · since 2010 · 14 clients · 2 offices
        </Abs>
      </Sec>

      <Outline
        bg={C.night}
        lines={['SUMMITS &', 'CONFERENCES', 'AWARDS NIGHTS', 'HEALTH WALKS', '& TV STUDIOS.']}
        col={C.yellow}
        size={124}
        ch="What we run"
        fill={2}
      />

      <Sec bg={C.night} ch="Clients" h={1900} a={C.green}>
        <ChunkDrips c={C.green} x={680} y={1540} w={300} h={150} seed={5} />
        <div className="marq" style={{ top: '170rem', left: 0, color: C.green }}>
          <span className="mq" style={{ display: 'inline-block' }}>
            {Array(2)
              .fill(
                'FIFA \u00a0\u00a0 African Union \u00a0\u00a0 AfDB \u00a0\u00a0 Coca-Cola ECCBC \u00a0\u00a0 Zenith Bank \u00a0\u00a0 Vodafone Ghana \u00a0\u00a0 Shoprite \u00a0\u00a0 Ghana Gas \u00a0\u00a0 Abu Dhabi Sports Council \u00a0\u00a0 Expo 2020 Dubai \u00a0\u00a0 ',
              )
              .join('')}
          </span>
        </div>
        <div
          className="abs clientsPh"
          style={{ left: 0, top: '300rem', width: '100%', height: '840rem', overflow: 'hidden' }}
        >
          <div
            className="ph"
            style={{ backgroundImage: 'url(/assets/gubastage.jpg)', filter: 'grayscale(1) contrast(1.2)' }}
          />
          <div style={{ position: 'absolute', inset: 0, background: C.green, mixBlendMode: 'multiply' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(11,34,20,.35)' }} />
        </div>
        <Abs
          x={540}
          y={1080}
          w={560}
          h={520}
          cls="chunk clientsChunk"
          s={{ background: C.green, clipPath: 'polygon(0 0,78% 0,78% 16%,100% 16%,82% 100%,22% 100%)' }}
        >
          <T fs={64} c={C.night} cls="abs" s={{ position: 'absolute', left: '34rem', top: '30rem' }}>
            Headline
          </T>
          <T fs={64} c={C.night} cls="abs" s={{ position: 'absolute', left: '220rem', top: '400rem' }}>
            clients.
          </T>
        </Abs>
        <Abs x={1110} y={1460} w={380} fs={24} c={C.green} s={{ lineHeight: 1.2 }}>
          FIFA, the African Union, AfDB and eleven more.
        </Abs>
      </Sec>

      <Wave bg={C.night} rows={['FROM CONCEPT', 'TO SHOW DAY.']} cols={[C.orange, C.yellow]} />
      <WallSlogan
        ch="No excuses"
        bg={C.orange}
        c="#FFFFFF"
        shadow="#B33A00"
        drips={C.night}
        lines={[{ t: 'NO EXCUSES', x: -155, y: 290, fs: 560 }]}
      />
      <Footer />
    </PageMotion>
  );
}
