/** Section blocks shared by several pages. */
import { Abs, C, Glow, Ph, Sec, T, VF, Wall, Btn } from './kit';
import { SpinSeal } from './SpinSeal';
import { TLink } from './TLink';

/** Hero with photos cycling inside a breathing E, three big words and the spinnable seal. */
export function HeroE({ bg, wall, glow, col, ch, eyebrow, photos, words }: {
  bg: string; wall: string; glow: string; col: string; ch: string; eyebrow: string; photos: [string, string][]; words: [string, string, string];
}) {
  return (
    <Sec bg={bg} ch={ch} h={1117} cls="hero" a={col}>
      <Wall c={wall} />
      <Glow x={214} y={80} w={1300} h={1000} c={glow} />
      <Abs x={410} y={110} fs={20} c={col} m={{ o: 1 }}>{eyebrow}</Abs>
      <Abs x={374} y={150} w={980} h={860} cls="E heroE isPh" s={{ overflow: 'hidden', ['--ar' as string]: '980 / 860' }} m={{ o: 3 }}>
        {photos.map(([p, cap], i) => <div key={p} className="ph dim cyc" data-cap={cap} style={{ backgroundImage: `url(/assets/${p}.jpg)`, opacity: i ? 0 : 1 }} />)}
      </Abs>
      <h1 className="sr">{words.join(' ')}</h1>
      <div className="w hw abs" aria-hidden style={{ color: col, right: `${1728 - 374 - 980 * .84 + 36}rem`, top: '178rem', ['--o' as string]: 2 }}>{words[0]}</div>
      <div className="w hw abs" aria-hidden style={{ color: col, left: '410rem', top: '510rem', ['--o' as string]: 2 }}>{words[1]}</div>
      <div className="w hw abs" aria-hidden style={{ color: col, left: `${374 + 980 * .42}rem`, top: '880rem', ['--o' as string]: 2 }}>{words[2]}</div>
      <SpinSeal x={254} y={830} glow={col} />
      <Abs x={374 + 980 * .84 - 260} y={1028} w={260} fs={16} c={col} cls="capC" s={{ textAlign: 'right' }} m={{ o: 4 }}>{`01 / 0${photos.length}\u00a0\u00a0 ${photos[0][1]}`}</Abs>
    </Sec>
  );
}

/** Outline words that fill in, one line after another, as you scroll. */
export function Outline({ bg, lines, col, size, ch, fill = 1 }: { bg: string; lines: string[]; col: string; size: number; ch: string; fill?: number }) {
  const h = lines.length * size * 1.08 + 320;
  return (
    <Sec bg={bg} ch={ch} h={h} cls="olsec">
      <h2 className="sr">{lines.join(' ')}</h2>
      {lines.map((l, i) => (
        <div key={i} className="ol" aria-hidden style={{ top: `${170 + i * size * 1.08}rem`, fontSize: `${size}rem`, color: col }}>
          <span className="o">{l}</span><span className="f" data-pre={i < fill ? 1 : 0}>{l}</span>
        </div>
      ))}
    </Sec>
  );
}

/** A closing line whose letters ride a wave. */
export function Wave({ bg, rows, cols, ch = 'Sign-off' }: { bg: string; rows: string[]; cols: string[]; ch?: string }) {
  return (
    <Sec bg={bg} ch={ch} h={820}>
      <h2 className="sr">{rows.join(' ')}</h2>
      <div className="wave" aria-hidden>
        {rows.map((r, ri) => [...r].map((chr, ci) => chr === ' ' ? <span key={`${ri}-${ci}`} data-r={ri} data-sp="1" style={{ display: 'none' }} /> : <span key={`${ri}-${ci}`} data-r={ri} style={{ color: cols[ri] }}>{chr}</span>))}
      </div>
      {rows.map((r, i) => <div key={i} className="waveM mOnly" aria-hidden style={{ color: cols[i] }}>{r}</div>)}
    </Sec>
  );
}

/** Full-width showreel: the tile opens up to fill the screen while the section is pinned. */
export function Reel({ bg, img, riders, col = C.yellow, ch = 'Showreel' }: { bg: string; img: string; riders?: string[]; col?: string; ch?: string }) {
  return (
    <Sec bg={bg} ch={ch} h={1117}>
      <div className="abs reelFull" style={{ left: 0, top: 0, width: '1728rem', height: '1117rem', overflow: 'hidden' }}><Ph img={img} /></div>
      <VF x={80} y={66} w={1568} h={908} c={col} />
      <Abs x={440} y={40} fs={18} c={C.orange} m={{ hide: true }}>● REC</Abs>
      <svg className="abs deco" aria-hidden style={{ left: '-186rem', top: '250rem', width: '2100rem', height: '620rem', transform: 'rotate(-10deg)', overflow: 'visible' }} viewBox="0 0 2100 620"><ellipse cx="1050" cy="310" rx="1049" ry="309" fill="none" stroke={col} strokeOpacity=".8" strokeWidth="1.5" /></svg>
      {(riders ?? []).map((p, i) => {
        const pos = [[90, 520, -8], [1460, 300, 6], [1300, 820, -5]][i];
        return <div key={p} className="abs rider" style={{ left: `${pos[0]}rem`, top: `${pos[1]}rem`, width: '170rem', height: '112rem', transform: `rotate(${pos[2]}deg)`, border: `3rem solid ${col}` }}><Ph img={p} /></div>;
      })}
      <button className="abs playb unb" aria-label="Play the showreel (video to come from E-volution)" style={{ left: '200rem', top: '860rem', width: '170rem', height: '170rem', borderRadius: '50%', background: col, color: C.night, fontSize: '20rem', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', lineHeight: 1.1 }}>PLAY<br />REEL ▶</button>
      <Abs x={32} y={1010} fs={22} c={col}>E-volution® Showreel</Abs>
    </Sec>
  );
}

/** The footer: wallpaper, links, the Let's talk chunk and the logo. */
export function Footer({ talk = true }: { talk?: boolean }) {
  return (
    <Sec bg={C.night} ch="Let’s talk" h={1460} cls="footer">
      <div className="fin" style={{ position: 'absolute', inset: 0 }}>
        <div className="abs dOnly" style={{ left: 0, top: '300rem', width: '100%', height: '860rem', overflow: 'hidden' }}><Wall c={C.footW} n={11} /></div>
        <nav className="abs" aria-label="Footer" style={{ left: '32rem', top: '120rem' }}>
          {[['/', 'Home'], ['/about/', 'About us'], ['/services/', 'Services'], ['/work/', 'Work'], ['/contact/', 'Contact']].map(([h, l]) => (
            <T key={h} fs={20} c={C.yellow} s={{ lineHeight: 1.3 }}><TLink href={h}>{l}</TLink></T>
          ))}
        </nav>
        <Abs x={420} y={120} fs={20} c={C.yellow} s={{ lineHeight: 1.3 }}>Accra, Ghana<br /><a href="tel:+233544357800">+233 54 435 7800</a><br />Email to confirm</Abs>
        <Abs x={820} y={120} fs={20} c={C.yellow} s={{ lineHeight: 1.3 }}>Abu Dhabi, UAE<br />E-volution International MENA</Abs>
        <Abs x={1440} y={120} fs={20} c={C.yellow} s={{ lineHeight: 1.3 }}>Facebook<br />X</Abs>
        {talk && (
          <TLink href="/contact/" className="abs E talk chunk" style={{ left: '484rem', top: '400rem', width: '760rem', height: '540rem', background: C.yellow, display: 'block' }}>
            <T fs={88} c={C.night} s={{ position: 'absolute', left: '44rem', top: '34rem', lineHeight: 1.15 }} cls="abs">Let’s<br />talk.</T>
            <T fs={52} c={C.night} s={{ position: 'absolute', left: '44rem', bottom: '44rem' }} cls="abs">Plan your event.</T>
          </TLink>
        )}
        <div className="abs dOnly" style={{ left: 0, top: '1100rem', width: '100%', height: '360rem', background: C.night }} />
        <img className="abs fglo" src="/assets/globe.png" alt="" style={{ left: '32rem', top: '1160rem', width: '170rem' }} />
        <img className="abs fwm" src="/assets/wordmark.png" alt="E-volution International" style={{ left: '232rem', top: '1185rem', width: '1464rem' }} />
        <Abs x={32} y={1420} fs={16} c={C.yellow} s={{ opacity: .7 }}>© 2026 E-volution International</Abs>
      </div>
    </Sec>
  );
}

export { Btn };
