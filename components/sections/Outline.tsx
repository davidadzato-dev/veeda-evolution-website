import { Sec } from '@/components/ui/kit';

/** Outline words that fill in, one line after another, as you scroll. */
export function Outline({
  bg,
  lines,
  col,
  size,
  ch,
  fill = 1,
}: {
  bg: string;
  lines: string[];
  col: string;
  size: number;
  ch: string;
  fill?: number;
}) {
  const h = lines.length * size * 1.08 + 320;
  return (
    <Sec bg={bg} ch={ch} h={h} cls="olsec">
      <h2 className="sr">{lines.join(' ')}</h2>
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
