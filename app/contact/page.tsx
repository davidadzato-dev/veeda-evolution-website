import type { Metadata } from 'next';
import { Abs, C, Glow, Orbit, Sec, T, Wall } from '@/components/ui/kit';
import { Footer, Outline, Wave } from '@/components/sections';
import { Dots, ChunkDrips, Shard } from '@/components/patterns/Patterns';
import { PageMotion } from '@/components/motion/PageMotion';
import { SpinSeal } from '@/components/interactive/SpinSeal';
import { BriefForm } from '@/components/interactive/BriefForm';

import { CONTACT } from '@/content/site';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Tell us about the room, the date, the people and the goal. Offices in Accra and Abu Dhabi.',
};

export default function Contact() {
  return (
    <PageMotion>
      <Sec bg={C.red} ch="Contact" h={1117} cls="hero" a={C.orange}>
        <Wall c={C.redW} />
        <Glow x={214} y={80} w={1300} h={1000} c={C.orange} />
        <Abs x={364} y={130} fs={20} c={C.orange}>
          (Contact)
        </Abs>
        <ChunkDrips c={C.orange} x={430} y={760} w={700} h={245} seed={11} />
        <Abs x={364} y={170} w={1000} h={700} cls="E heroChunk chunk" s={{ background: C.orange }}>
          <h1
            className="fs abs"
            style={{
              position: 'absolute',
              left: '46rem',
              top: '30rem',
              fontSize: '190rem',
              ['--fs' as string]: 190,
              ['--mfs' as string]: '64px',
              letterSpacing: '-.04em',
              color: C.red,
              fontWeight: 700,
              lineHeight: 1.1,
            }}
          >
            Let’s
          </h1>
          <div
            className="fs abs"
            style={{
              position: 'absolute',
              left: '406rem',
              top: '430rem',
              fontSize: '190rem',
              ['--fs' as string]: 190,
              ['--mfs' as string]: '64px',
              letterSpacing: '-.04em',
              color: C.red,
              lineHeight: 1.1,
            }}
          >
            talk.
          </div>
        </Abs>
        <div
          className="abs Eb badge"
          style={{ left: '100rem', top: '300rem', width: '230rem', height: '200rem', background: C.yellow }}
        >
          <T fs={26} cls="unb" c={C.night} s={{ position: 'absolute', left: '30rem', top: '85rem' }} m={{ fs: 14 }}>
            ACCRA
          </T>
        </div>
        <div
          className="abs Ebf badge"
          style={{ left: '1390rem', top: '620rem', width: '260rem', height: '210rem', background: C.green }}
        >
          <T
            fs={26}
            cls="unb"
            c={C.forest}
            s={{ position: 'absolute', left: '120rem', top: '62rem', lineHeight: 1 }}
            m={{ fs: 14 }}
          >
            ABU
            <br />
            DHABI
          </T>
        </div>
        <SpinSeal x={1150} y={60} glow={C.orange} />
      </Sec>

      <Outline
        bg={C.night}
        lines={['TELL US ABOUT', 'THE ROOM.', 'THE DATE,', 'THE PEOPLE,', 'THE GOAL.']}
        col={C.yellow}
        stripes="br"
        size={120}
        ch="The brief"
        fill={2}
      />

      <Sec bg={C.cream} ch="Send the brief" h={1300}>
        <Dots x={470} y={800} c={C.orange} />
        <Abs x={60} y={170} w={520} h={600} cls="E chunk" s={{ background: C.orange }} m={{ o: 0 }}>
          <h2
            className="unb fs abs"
            style={{
              position: 'absolute',
              left: '40rem',
              top: '40rem',
              fontSize: '72rem',
              ['--fs' as string]: 72,
              lineHeight: 0.96,
              letterSpacing: '-.03em',
              color: C.night,
            }}
          >
            Send
            <br />
            the
            <br />
            brief.
          </h2>
          <T
            fs={12}
            c={C.night}
            cls="abs"
            s={{ position: 'absolute', left: '40rem', top: '550rem', letterSpacing: '.08em' }}
          >
            Nº 0001 · E-VOLUTION INTERNATIONAL · ACCRA + ABU DHABI
          </T>
        </Abs>
        <BriefForm col={C.night} />
      </Sec>

      <Sec bg={C.forest} ch="Offices" h={1117}>
        <h2 className="sr">Offices</h2>
        <Orbit x={14} y={250} w={1700} h={520} rot={-3} c={C.green} />
        <Abs x={60} y={190} w={760} h={620} cls="E office chunk" s={{ background: C.green, color: C.forest }}>
          <T fs={18} cls="abs" s={{ position: 'absolute', left: '40rem', top: '40rem' }}>
            (01)
          </T>
          <T
            fs={90}
            cls="unb abs"
            s={{ position: 'absolute', left: '40rem', top: '80rem', letterSpacing: '-.03em' }}
            m={{ fs: 40 }}
          >
            Accra
          </T>
          <T fs={28} cls="abs" s={{ position: 'absolute', left: '40rem', top: '370rem' }}>
            <a href={CONTACT.tel}>{CONTACT.phone}</a>
          </T>
          <T fs={20} cls="abs" s={{ position: 'absolute', left: '40rem', top: '420rem', opacity: 0.7 }}>
            Address to confirm
          </T>
        </Abs>
        <Shard h={1117} paths={[['M1480 150 L1700 110 L1560 260 Z', C.yellow]]} />
        <Abs
          x={908}
          y={190}
          w={760}
          h={620}
          cls="Ef office chunk"
          s={{ background: C.cream, color: C.forest }}
          m={{ mt: 10 }}
        >
          <T fs={18} cls="abs" s={{ position: 'absolute', left: '152rem', top: '40rem' }}>
            (02)
          </T>
          <T
            fs={90}
            cls="unb abs"
            s={{ position: 'absolute', left: '152rem', top: '80rem', letterSpacing: '-.03em' }}
            m={{ fs: 40 }}
          >
            Abu Dhabi
          </T>
          <T fs={28} cls="abs" s={{ position: 'absolute', left: '152rem', top: '370rem' }}>
            E-volution International MENA
          </T>
          <T fs={20} cls="abs" s={{ position: 'absolute', left: '152rem', top: '420rem', opacity: 0.7 }}>
            Phone and email to confirm
          </T>
        </Abs>
        <div
          className="abs unb ride"
          style={{
            left: '790rem',
            top: '180rem',
            width: '150rem',
            height: '150rem',
            borderRadius: '50%',
            background: C.yellow,
            color: C.night,
            fontSize: '15rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            lineHeight: 1.2,
          }}
        >
          ACCRA
          <br />↔<br />
          ABU DHABI
        </div>
        <Abs x={60} y={880} fs={18} c={C.green} s={{ letterSpacing: '.08em' }} m={{ mt: 12 }}>
          FOLLOW · Facebook · X
        </Abs>
      </Sec>

      <Wave bg={C.night} rows={['PLAN YOUR', 'EVENT.']} cols={[C.orange, C.yellow]} />
      <Footer talk={false} />
    </PageMotion>
  );
}
