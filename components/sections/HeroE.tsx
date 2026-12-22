import { Abs, Glow, Sec, Wall } from '@/components/ui/kit';
import { SpinSeal } from '@/components/interactive/SpinSeal';
import { Shard } from '@/components/patterns/Patterns';

/** Hero with photos cycling inside a breathing E, three big words and the spinnable seal. */
export function HeroE({
  bg,
  wall,
  glow,
  col,
  ch,
  eyebrow,
  photos,
  words,
  shards,
}: {
  bg: string;
  wall: string;
  glow: string;
  col: string;
  ch: string;
  eyebrow: string;
  photos: [string, string][];
  words: [string, string, string];
  /** office shards peeking out from behind the E (paths in section coordinates) */
  shards?: [string, string][];
}) {
  return (
    <Sec bg={bg} ch={ch} h={1117} cls="hero" a={col}>
      <Wall c={wall} />
      <Glow x={214} y={80} w={1300} h={1000} c={glow} />
      <Abs x={410} y={110} fs={20} c={col} m={{ o: 1 }}>
        {eyebrow}
      </Abs>
      {shards && <Shard h={1117} paths={shards} />}
      <Abs
        x={374}
        y={150}
        w={980}
        h={860}
        cls="E heroE isPh"
        s={{ overflow: 'hidden', ['--ar' as string]: '980 / 860' }}
        m={{ o: 3 }}
      >
        {photos.map(([p, cap], i) => (
          <div
            key={p}
            className="ph dim cyc"
            data-cap={cap}
            style={{ backgroundImage: `url(/assets/${p}.jpg)`, opacity: i ? 0 : 1 }}
          />
        ))}
      </Abs>
      <h1 className="sr">{words.join(' ')}</h1>
      <div
        className="w hw abs"
        aria-hidden
        style={{ color: col, right: `${1728 - 374 - 980 * 0.84 + 36}rem`, top: '178rem', ['--o' as string]: 2 }}
      >
        {words[0]}
      </div>
      <div className="w hw abs" aria-hidden style={{ color: col, left: '410rem', top: '510rem', ['--o' as string]: 2 }}>
        {words[1]}
      </div>
      <div
        className="w hw abs"
        aria-hidden
        style={{ color: col, left: `${374 + 980 * 0.42}rem`, top: '880rem', ['--o' as string]: 2 }}
      >
        {words[2]}
      </div>
      <SpinSeal x={254} y={830} glow={col} />
      <Abs
        x={374 + 980 * 0.84 - 260}
        y={1028}
        w={260}
        fs={16}
        c={col}
        cls="capC"
        s={{ textAlign: 'right' }}
        m={{ o: 4 }}
      >{`01 / 0${photos.length}\u00a0\u00a0 ${photos[0][1]}`}</Abs>
    </Sec>
  );
}
