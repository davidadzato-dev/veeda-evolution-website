import type { Metadata } from 'next';
import { C, Sec, T, VF } from '@/components/kit';
import { Footer, HeroE, Reel } from '@/components/blocks';
import { PageMotion } from '@/components/PageMotion';
import { TLink } from '@/components/TLink';

export const metadata: Metadata = { title: 'Services', description: 'Event management, audio-visual, brand activations and advertising. Four services, all in house.' };

type S = { n: string; name: string; d: string; list: string[]; img: string; bg: string; a: string; fg: string };
const SERVICES: S[] = [
  { n: '01', name: 'EVENT MANAGEMENT', d: 'From conceptualisation to execution, we create and manage scripted and unscripted events.', list: ['Seminars', 'Conferences', 'Workshops', 'Awards ceremonies', 'Anniversary celebrations', 'Corporate end-of-year celebrations'], img: 'guba', bg: C.night, a: C.orange, fg: C.night },
  { n: '02', name: 'AUDIO-VISUAL', d: 'Young and vibrant talents who bring ideas to life and create quality content for a diverse audience.', list: ['Event production', 'TV programmes', 'Radio and TV commercials', 'Professional audio-visual coverage'], img: 'vodafone', bg: C.night, a: C.yellow, fg: C.night },
  { n: '03', name: 'BRAND ACTIVATIONS', d: 'Connecting brands and consumers, creating a sense of belonging and inducing purchasing behaviour.', list: ['Street activations and floats', 'Direct marketing', 'Product and corporate launches', 'Sales and loyalty promotions', 'Sampling', 'Equipment rental'], img: 'zenith', bg: C.forest, a: C.green, fg: C.forest },
  { n: '04', name: 'ADVERTISING', d: 'Advertising and media buying. Description to come from E-volution.', list: ['TV', 'Radio', 'Print and digital', 'Outdoor'], img: 'eatghana', bg: C.cream, a: C.orange, fg: C.night },
];

export default function Services() {
  return (
    <PageMotion>
      <HeroE bg={C.forest} wall={C.forW} glow={C.green} col={C.green} ch="Services" eyebrow="(Our services)"
        photos={[['i3panel', '3i Africa Summit'], ['vodafone', 'Vodafone Healthline'], ['zenith', 'Zenith Bank Health Walk']]} words={['Four', 'services,', 'all in house.']} />
      {SERVICES.map((s, i) => {
        const left = i % 2 === 0, ex = left ? 60 : 908, tx = left ? 900 : 60, text = s.bg === C.cream ? C.night : s.a;
        return (
          <Sec key={s.n} bg={s.bg} ch={s.name.charAt(0) + s.name.slice(1).toLowerCase()} h={1117} a={s.a} cls="svc">
            <div className="abs unb deco" aria-hidden style={{ ...(left ? { right: '40rem' } : { left: '40rem' }), bottom: '20rem', fontSize: '520rem', lineHeight: 1, color: 'transparent', WebkitTextStroke: `2rem ${s.a}`, opacity: .2 }}>{s.n}</div>
            <div className={`abs deco ${left ? 'E' : 'Ef'}`} style={{ left: `${ex + (left ? 30 : -30)}rem`, top: '200rem', width: '760rem', height: '700rem', background: s.a }} />
            <div className={`abs isPh ${left ? 'E' : 'Ef'} svPh`} style={{ left: `${ex}rem`, top: '170rem', width: '760rem', height: '700rem', overflow: 'hidden', ['--ar' as string]: '760 / 700', ['--o' as string]: 1 }}><div className="ph" style={{ backgroundImage: `url(/assets/${s.img}.jpg)` }} /></div>
            <VF x={ex - 24} y={146} w={808} h={748} c={s.a} />
            <div className="cap deco" style={{ left: `${ex - 24}rem`, top: '112rem', color: s.a }}>● REC</div>
            <div className="abs" style={{ left: `${tx}rem`, top: '200rem', width: '760rem', color: text, ['--o' as string]: 0 }}>
              <T fs={18} s={{ letterSpacing: '.12em' }}>{`(${s.n})  SERVICE`}</T>
              <h2 className="unb fs" style={{ fontSize: '78rem', ['--fs' as string]: 78, ['--mfs' as string]: '34px', lineHeight: .96, letterSpacing: '-.03em', marginTop: '20rem' }}>{s.name}</h2>
              <T fs={28} s={{ lineHeight: 1.22, opacity: .9, marginTop: '30rem', maxWidth: '640rem' }} m={{ fs: 17 }}>{s.d}</T>
              <div style={{ marginTop: '46rem' }}>{s.list.map(o => <span key={o} className="pill" style={{ background: s.a, color: s.fg === C.night && s.bg !== C.cream ? C.night : s.bg === C.cream ? C.night : s.bg }}>{o}</span>)}</div>
              <TLink href="/contact/" className="btn" style={{ marginTop: '40rem', background: s.bg === C.cream ? C.night : s.a, color: s.bg === C.cream ? C.cream : C.night }}>Plan an event  →</TLink>
            </div>
          </Sec>
        );
      })}
      <Reel bg={C.night} img="i3room" riders={['gubastage', 'i3speaker', 'cocacola']} />
      <Footer />
    </PageMotion>
  );
}
