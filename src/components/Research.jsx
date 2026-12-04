import Nums from './Nums.jsx';

const PAPERS = [
  {
    name: 'System Neglect and Sequential Bayesian Inference in LLMs',
    date: '12/2025 — Present',
    link: 'https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7742899',
    venue: 'Sole Author · SSRN Working Paper',
    body: 'Replicated a published human regime-shift detection experiment on 11 LLMs, feeding each simulated subject the exact sequences seen by one of the 30 original participants. Mid-size models reproduce human errors, small open-weight models neglect the system entirely, and the strongest proprietary models beat humans.',
    tags: ['LLMs', 'Bayesian Inference', 'Behavioral Experiments'],
  },
  {
    name: 'Trading Volume and Calibration in Prediction Markets',
    date: '06/2026 — 11/2026',
    link: 'https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7735339',
    venue: 'Sole Author · SSRN Working Paper',
    body: 'Showed that in-play volume and an omitted variance control explain 70%+ of the apparent volume–calibration link in Kalshi and Polymarket tick data across all 104 matches of the 2026 FIFA World Cup.',
    tags: ['Prediction Markets', 'Kalshi', 'Polymarket', 'Econometrics'],
  },
];

const Research = () => (
  <section id="research">
    <div className="sec-head">
      <span className="idx">03</span>
      <h2>RESEARCH</h2>
      <span className="line"></span>
    </div>
    <p className="sec-sub">// working papers</p>

    <div className="book-grid">
      {PAPERS.map((p) => (
        <div className="trade-card" key={p.name}>
          <div className="trade-head">
            <span className="name">
              <a href={p.link} target="_blank" rel="noreferrer">{p.name} ↗</a>
            </span>
            <span className="trade-date">{p.date}</span>
          </div>
          <div className="trade-body">
            <p className="trade-venue">{p.venue}</p>
            <p><Nums text={p.body} /></p>
            <div className="trade-tags">
              {p.tags.map((tag) => (
                <span className="tag" key={tag}>{tag}</span>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default Research;
