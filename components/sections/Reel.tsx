import { Abs, C, Ph, Sec, VF } from '@/components/ui/kit';
import { Stripes } from '@/components/patterns/Patterns';

/** Full-width showreel: the tile opens up to fill the screen while the section is pinned. */
export function Reel({
  bg,
  img,
  riders,
  col = C.yellow,
  ch = 'Showreel',
}: {
  bg: string;
  img: string;
  riders?: string[];
  col?: string;
  ch?: string;
}) {
  return (
    <Sec bg={bg} ch={ch} h={1117}>
      <div
        className="abs reelFull"
        data-reel
        style={{ left: 0, top: 0, width: '1728rem', height: '1117rem', overflow: 'hidden' }}
      >
        <Ph img={img} />
      </div>
      <VF x={80} y={66} w={1568} h={908} c={col} />
      <Stripes x={1340} y={760} mirror />
      <Abs x={440} y={40} fs={18} c={C.orange} m={{ hide: true }}>
        ● REC
      </Abs>
      <svg
        className="abs deco"
        aria-hidden
        style={{
          left: '-186rem',
          top: '250rem',
          width: '2100rem',
          height: '620rem',
          transform: 'rotate(-10deg)',
          overflow: 'visible',
        }}
        viewBox="0 0 2100 620"
      >
        <ellipse cx="1050" cy="310" rx="1049" ry="309" fill="none" stroke={col} strokeOpacity=".8" strokeWidth="1.5" />
      </svg>
      {(riders ?? []).map((p, i) => {
        const pos = [
          [90, 520, -8],
          [1460, 300, 6],
          [1300, 820, -5],
        ][i];
        return (
          <div
            key={p}
            className="abs rider"
            style={{
              left: `${pos[0]}rem`,
              top: `${pos[1]}rem`,
              width: '170rem',
              height: '112rem',
              transform: `rotate(${pos[2]}deg)`,
              border: `3rem solid ${col}`,
            }}
          >
            <Ph img={p} />
          </div>
        );
      })}
      <button
        className="abs playb unb"
        data-reel
        aria-label="Play the showreel"
        style={{
          left: '200rem',
          top: '860rem',
          width: '170rem',
          height: '170rem',
          borderRadius: '50%',
          background: col,
          color: C.night,
          fontSize: '20rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          lineHeight: 1.1,
        }}
      >
        PLAY
        <br />
        REEL ▶
      </button>
      <Abs x={32} y={1010} fs={22} c={col}>
        E-volution® Showreel
      </Abs>
    </Sec>
  );
}
