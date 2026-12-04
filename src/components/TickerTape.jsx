const TICKS = [
  { sym: 'EDU', val: 'UNIVERSITY OF MICHIGAN, CS \'27', chg: '', dir: 'up' },
  { sym: 'GPA', val: '3.98 / 4.00', chg: '▲', dir: 'up' },
  { sym: 'NOW', val: 'JR. SDE III @ AMAZON', chg: '', dir: 'up' },
  { sym: 'NEXT', val: 'CITADEL SECURITIES · SUMMER \'27', chg: '', dir: 'up' },
  { sym: 'LOC', val: 'ANN ARBOR, MI', chg: '', dir: 'flat' },
];

const TickerTape = () => {
  // The animation slides the track left by 50% then resets, so the first
  // half must be wider than any viewport — repeat the list to guarantee it.
  const half = Array.from({ length: 3 }, () => TICKS).flat();
  const items = [...half, ...half];
  return (
    <div className="ticker-wrap" aria-hidden="true">
      <div className="ticker-track">
        {items.map((t, i) => (
          <span className="tick" key={i}>
            <span className="sym">{t.sym}</span>
            <span className="val">{t.val}</span>
            {t.chg && <span className={`chg ${t.dir}`}>{t.chg}</span>}
          </span>
        ))}
      </div>
    </div>
  );
};

export default TickerTape;
