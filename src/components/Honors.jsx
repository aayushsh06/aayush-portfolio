const HONORS = [
  {
    name: 'SUSQUEHANNA PREDICTIONS CUP',
    detail: 'Top 3% of ~2,000 traders · +78% return',
    date: '11/2026',
  },
  {
    name: 'JUMP TRADING PROBABILITY CUP',
    detail: '1st Place at UMich · 13th in the US · Top 50 of 3,500+ globally',
    date: '07/2026',
  },
  {
    name: 'META AI HACKATHON',
    detail: '2nd Place · Menlo Park, CA',
    date: '10/2025',
  },
  {
    name: 'USA COMPUTING OLYMPIAD',
    detail: 'Gold Division',
    date: '01/2024',
  },
  {
    name: 'Y COMBINATOR STARTUP SCHOOL',
    detail: 'Cohort Member',
    date: '07/2026',
  },
  {
    name: 'AP COMPUTER SCIENCE PRINCIPLES',
    detail: 'Perfect Score · 1 of ~400 out of 165,000 test takers',
    date: '05/2023',
  },
  {
    name: 'CONGRESSIONAL APP CHALLENGE',
    detail: 'First Runner-Up · Troy, MI',
    date: '11/2022',
  },
];

const Honors = () => (
  <section id="honors">
    <div className="sec-head">
      <span className="idx">06</span>
      <h2>HONORS</h2>
      <span className="line"></span>
    </div>
    <p className="sec-sub">// competitions & recognition</p>

    <div className="honors-panel">
      {HONORS.map((h) => (
        <div className="honor-row" key={h.name}>
          <span className="honor-name">{h.name}</span>
          <span className="honor-detail">{h.detail}</span>
          <span className="spacer"></span>
          <span className="honor-date">{h.date}</span>
        </div>
      ))}
    </div>
  </section>
);

export default Honors;
