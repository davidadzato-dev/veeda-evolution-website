import { Sec } from '@/components/ui/kit';

/** A closing line whose letters ride a wave. */
export function Wave({ bg, rows, cols, ch = 'Sign-off' }: { bg: string; rows: string[]; cols: string[]; ch?: string }) {
  return (
    <Sec bg={bg} ch={ch} h={820}>
      <h2 className="sr">{rows.join(' ')}</h2>
      <div className="wave" aria-hidden>
        {rows.map((r, ri) =>
          [...r].map((chr, ci) =>
            chr === ' ' ? (
              <span key={`${ri}-${ci}`} data-r={ri} data-sp="1" style={{ display: 'none' }} />
            ) : (
              <span key={`${ri}-${ci}`} data-r={ri} style={{ color: cols[ri] }}>
                {chr}
              </span>
            ),
          ),
        )}
      </div>
      {rows.map((r, i) => (
        <div key={i} className="waveM mOnly" aria-hidden style={{ color: cols[i] }}>
          {r}
        </div>
      ))}
    </Sec>
  );
}
