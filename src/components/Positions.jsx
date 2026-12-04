const POSITIONS = [
  {
    sym: 'CITADEL SECURITIES',
    desc: 'Incoming Software Engineer Intern',
    period: 'SUMMER 2027 · NEW YORK, NY',
    status: 'pending',
    statusLabel: 'INCOMING',
    bullets: [
      'Joining Citadel Securities for Summer 2027.',
    ],
    tags: [],
  },
  {
    sym: 'AMAZON',
    desc: 'Jr. Software Development Engineer III',
    period: '06/2025 — PRESENT · DETROIT, MI',
    status: 'open',
    statusLabel: 'ACTIVE',
    bullets: [
      'Led design reviews to re-architect Java/Spring distributed messaging services — built low-latency reconciliation algorithms to decorate messages and helped eliminate dropped and orphaned messages, saving an estimated ~52 engineer-weeks annually.',
      'Consolidated high-volume Returns, Reviews, and seller workflows into a centralized messaging hub across React, TypeScript, Java, and Spring — a single experience for millions of sellers.',
      'Architected a recovery system to replay 140M+ failed production messages — dynamic capacity allocation, batched orchestration, and automated failure detection.',
      'Helped migrate asynchronous messaging to a real-time architecture.',
      'Built multi-region DynamoDB infrastructure with AWS CDK powering a feature-feedback platform that collects 10K+ user submissions per day.',
    ],
    tags: ['Java', 'Spring', 'React', 'TypeScript', 'AWS', 'Kinesis', 'DynamoDB', 'Distributed Systems'],
  },
  {
    sym: 'UNIV. OF WASHINGTON',
    desc: 'Research Intern',
    period: '01/2022 — 12/2023 · SEATTLE, WA',
    status: 'closed',
    statusLabel: 'CLOSED',
    bullets: [
      'Machine learning on large-scale geospatial datasets for flood prediction — improved model accuracy by 30% with simulated land-use features.',
      'Python data pipelines for raster processing, external API integration, and automated feature extraction.',
      'Produced a high-resolution dasymetric population map of the contiguous U.S. using parallel processing.',
      'Contributed to work presented at the NSF Civic Innovation Challenge.',
    ],
    tags: ['Python', 'ML', 'Data Pipelines', 'Research'],
  },
];

import Nums from './Nums.jsx';

const Positions = () => (
  <section id="experience">
    <div className="sec-head">
      <span className="idx">02</span>
      <h2>EXPERIENCE</h2>
      <span className="line"></span>
    </div>
    <p className="sec-sub">// roles, with the numbers that mattered</p>

    {POSITIONS.map((p) => (
      <div className="position" key={p.sym}>
        <div className="position-head">
          <span className="sym">{p.sym}</span>
          <span className="desc">{p.desc}</span>
          <span className="spacer"></span>
          <span className="period">{p.period}</span>
          <span className={`status ${p.status}`}>{p.statusLabel}</span>
        </div>
        <div className="position-body">
          <ul>
            {p.bullets.map((b, i) => (
              <li key={i}><Nums text={b} /></li>
            ))}
            {p.redacted && <li className="redacted">{p.redacted}</li>}
          </ul>
          {p.tags.length > 0 && (
            <div className="position-tags">
              {p.tags.map((t) => (
                <span className="tag" key={t}>{t}</span>
              ))}
            </div>
          )}
        </div>
      </div>
    ))}
  </section>
);

export default Positions;
