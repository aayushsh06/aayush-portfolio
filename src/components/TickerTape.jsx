const TICKS = [
  { sym: 'STATUS', val: 'OPEN TO SWE + QUANT ROLES', chg: '●', dir: 'up' },
  { sym: 'EDU', val: 'UNIVERSITY OF MICHIGAN, CS \'27', chg: '', dir: 'up' },
  { sym: 'GPA', val: '3.98 / 4.00', chg: '▲', dir: 'up' },
  { sym: 'NOW', val: 'SDE INTERN @ AMAZON', chg: '', dir: 'up' },
  { sym: 'NEXT', val: 'CITADEL SECURITIES · SUMMER \'27', chg: '', dir: 'up' },
  { sym: 'LOC', val: 'ANN ARBOR, MI', chg: '', dir: 'flat' },
];

const TickerTape = () => {
  const items = [...TICKS, ...TICKS];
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
