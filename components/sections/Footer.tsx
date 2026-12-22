import { Abs, C, Sec, T, Wall } from '@/components/ui/kit';
import { CONTACT, LINKS } from '@/content/site';
import { TLink } from '@/components/ui/TLink';
import { EdgeDrips, Shard } from '@/components/patterns/Patterns';

/** The footer: wallpaper, links, the Let's talk chunk and the logo. */
export function Footer({
  talk = true,
  drips,
  shard = 'M1080 1065 L1470 675 L1380 1080 Z',
}: {
  talk?: boolean;
  /** colour of the section above, running down over the top of the footer */
  drips?: string;
  /** the orange shard behind Let's talk (path in footer coordinates) */
  shard?: string;
}) {
  return (
    <Sec bg={C.night} ch="Let’s talk" h={1460} cls="footer">
      {drips && <EdgeDrips c={drips} seed={9} h={120} />}
      <div className="fin" style={{ position: 'absolute', inset: 0 }}>
        <div
          className="abs dOnly"
          style={{ left: 0, top: '300rem', width: '100%', height: '860rem', overflow: 'hidden' }}
        >
          <Wall c={C.footW} n={11} />
        </div>
        <nav className="abs" aria-label="Footer" style={{ left: '32rem', top: '120rem' }}>
          {LINKS.map(([h, l]) => (
            <T key={h} fs={20} c={C.yellow} s={{ lineHeight: 1.3 }}>
              <TLink href={h}>{l}</TLink>
            </T>
          ))}
        </nav>
        <Abs x={420} y={120} fs={20} c={C.yellow} s={{ lineHeight: 1.3 }}>
          {CONTACT.offices[0]}
          <br />
          <a href={CONTACT.tel}>{CONTACT.phone}</a>
          <br />
          {CONTACT.email}
        </Abs>
        <Abs x={820} y={120} fs={20} c={C.yellow} s={{ lineHeight: 1.3 }}>
          {CONTACT.offices[1]}
          <br />
          {CONTACT.mena}
        </Abs>
        <Abs x={1440} y={120} fs={20} c={C.yellow} s={{ lineHeight: 1.3 }}>
          {CONTACT.socials[0]}
          <br />
          {CONTACT.socials[1]}
        </Abs>
        {talk && <Shard h={1460} paths={[[shard, C.orange]]} />}
        {talk && (
          <TLink
            href="/contact/"
            className="abs E talk chunk"
            style={{
              left: '484rem',
              top: '400rem',
              width: '760rem',
              height: '540rem',
              background: C.yellow,
              display: 'block',
            }}
          >
            <T
              fs={88}
              c={C.night}
              s={{ position: 'absolute', left: '44rem', top: '34rem', lineHeight: 1.15 }}
              cls="abs"
            >
              Let’s
              <br />
              talk.
            </T>
            <T fs={52} c={C.night} s={{ position: 'absolute', left: '44rem', bottom: '44rem' }} cls="abs">
              Plan your event.
            </T>
          </TLink>
        )}
        <div
          className="abs dOnly"
          style={{ left: 0, top: '1100rem', width: '100%', height: '360rem', background: C.night }}
        />
        <img
          className="abs fglo"
          src="/assets/globe.png"
          alt=""
          style={{ left: '32rem', top: '1160rem', width: '170rem' }}
        />
        <img
          className="abs fwm"
          src="/assets/wordmark.png"
          alt="E-volution International"
          style={{ left: '232rem', top: '1185rem', width: '1464rem' }}
        />
        <Abs x={32} y={1420} fs={16} c={C.yellow} s={{ opacity: 0.7 }}>
          © 2026 E-volution International
        </Abs>
      </div>
    </Sec>
  );
}
