import { Sec } from '@/components/ui/kit';
import { EdgeDrips } from '@/components/patterns/Patterns';

type Line = { t: string; x: number; y: number; fs: number };

/**
 * A slogan from the office walls, in tall condensed type with a hard shadow, cut by the screen edges
 * the way the wall is cut by the doors. Used once on Home (NO EXCUSES) and once on About (GO BIG OR GO HOME).
 */
export function WallSlogan({
  lines,
  bg,
  c,
  shadow,
  ch,
  drips,
  h = 1117,
}: {
  lines: Line[];
  bg: string;
  c: string;
  shadow: string;
  ch: string;
  /** colour of the section above, which runs down over the top of this one */
  drips?: string;
  h?: number;
}) {
  return (
    <Sec bg={bg} ch={ch} h={h} cls="wallSec">
      {drips && <EdgeDrips c={drips} seed={7} />}
      <h2 className="sr">{lines.map(l => l.t).join(' ')}</h2>
      {lines.map((l, i) => (
        <div
          key={i}
          className="wallLine"
          aria-hidden
          data-dir={i % 2 ? 1 : -1}
          style={{
            left: `${l.x}rem`,
            top: `${l.y}rem`,
            fontSize: `${l.fs}rem`,
            color: c,
            ['--shc' as string]: shadow,
          }}
        >
          {[...l.t].map((ch, j) => (
            <span key={j} className="wl">
              {ch === ' ' ? '\u00a0' : ch}
            </span>
          ))}
        </div>
      ))}
    </Sec>
  );
}
