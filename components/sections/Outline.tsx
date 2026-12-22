import { Sec } from '@/components/ui/kit';
import { Stripes } from '@/components/patterns/Patterns';

/** Outline words that fill in, one line after another, as you scroll. */
export function Outline({
  bg,
  lines,
  col,
  size,
  ch,
  fill = 1,
  stripes,
}: {
  bg: string;
  lines: string[];
  col: string;
  size: number;
  ch: string;
  fill?: number;
  /** office stripes out of the bottom-left or bottom-right corner */
  stripes?: 'bl' | 'br';
}) {
  const h = lines.length * size * 1.08 + 320;
  return (
    <Sec bg={bg} ch={ch} h={h} cls="olsec">
      <h2 className="sr">{lines.join(' ')}</h2>
      {stripes && <Stripes x={stripes === 'bl' ? -180 : 1360} y={h - 330} mirror={stripes === 'br'} />}
      {lines.map((l, i) => (
        <div
          key={i}
          className="ol"
          aria-hidden
          style={{ top: `${170 + i * size * 1.08}rem`, fontSize: `${size}rem`, color: col }}
        >
          <span className="o">{l}</span>
          <span className="f" data-pre={i < fill ? 1 : 0}>
            {l}
          </span>
        </div>
      ))}
    </Sec>
  );
}
