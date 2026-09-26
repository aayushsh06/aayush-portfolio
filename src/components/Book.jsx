import Nums from './Nums.jsx';

const PROJECTS = [
  {
    name: 'Algorithmic Trading System',
    date: '11/2025 — 05/2026',
    body: 'High-throughput market data pipeline in Python ingesting terabytes of intraday data at 5-minute resolution. FinBERT sentiment signals fed into a backtesting engine with strict point-in-time data access to kill lookahead bias.',
    stats: [
      { label: 'SHARPE', value: '1.80' },
      { label: 'DATA', value: 'TB-SCALE' },
      { label: 'LANG', value: 'PYTHON' },
    ],
    tags: ['Python', 'pandas', 'Backtesting'],
  },
  {
    name: 'Probabilistic Forecasting Platform',
    date: '06/2026 — 07/2026',
    body: 'Poisson and Dixon–Coles goal models pricing hundreds of betting markets per match for the Jump Trading Probability Cup, calibrated against historical World Cup data. Multiprocess pipeline reconstructing missing match events despite no event-level APIs. Placed 1st at UMich and 13th in the US — top 50 of 3,500+ competitors globally.',
    stats: [
      { label: 'UMICH', value: '1ST 🏆' },
      { label: 'US', value: '13TH' },
      { label: 'GLOBAL', value: 'TOP 50/3,500+' },
    ],
    tags: ['Python', 'Probability', 'Modeling'],
  },
  {
    name: 'Fault-Tolerant Sharded KV Store',
    date: '03/2026 — 04/2026',
    body: 'Sharded key-value store in Go on Paxos-based replication. Concurrent multi-instance Paxos, shard rebalancing, and at-most-once semantics — consistent through node failures, network partitions, and concurrent workloads.',
    stats: [
      { label: 'FAULT-TOL', value: 'YES ✓' },
      { label: 'LANG', value: 'GO' },
    ],
    tags: ['Go', 'Distributed Systems'],
  },
  {
    name: 'Custom Database & Query Engine',
    date: '03/2025 — 04/2025',
    body: 'Relational database engine in C++ with a custom SQL-like query language — SELECT, JOIN, and friends. Hand-rolled parser and interpreter with BST and hash-map indexing for query optimization.',
    stats: [
      { label: 'QUERY SPEED', value: '+20%' },
      { label: 'INTERFACE', value: 'SQL-LIKE' },
      { label: 'LANG', value: 'C++' },
    ],
    tags: ['C++', 'Parsers', 'Indexing'],
  },
  {
    name: 'MapReduce Framework',
    date: '10/2025 — 11/2025',
    body: 'Distributed MapReduce framework in Python with fault-tolerant scheduling, worker recovery, socket-based IPC, and multi-threaded workers coordinating parallel batch jobs across machines on AWS.',
    stats: [
      { label: 'FAULT-TOL', value: 'YES ✓' },
      { label: 'DEPLOY', value: 'AWS' },
      { label: 'LANG', value: 'PYTHON' },
    ],
    tags: ['Python', 'Distributed'],
  },
  {
    name: 'ML Trading Signal Models',
    date: '11/2025 — 05/2026',
    body: 'XGBoost, Random Forest, and linear models for trading signal prediction — feature engineering, hyperparameter tuning, cross-validation. Integrated into a custom backtester that consistently beat buy-and-hold baselines.',
    stats: [
      { label: 'AUC', value: '0.69' },
      { label: 'VS BUY-HOLD', value: 'OUTPERF ▲' },
      { label: 'LANG', value: 'PYTHON' },
    ],
    tags: ['Python', 'scikit-learn'],
  },
  {
    name: 'ProjectVerse',
    date: '05/2025 — 07/2025',
    body: 'Social platform for developers to showcase projects and generate custom portfolios — React frontend, Express and PostgreSQL backend, with dozens of user-submitted projects.',
    stats: [
      { label: 'VISITORS', value: '2,000+' },
      { label: 'USERS', value: '200+' },
      { label: 'DB', value: 'POSTGRES' },
    ],
    tags: ['React', 'Express', 'PostgreSQL'],
  },
  {
    name: 'Code Collab',
    date: '04/2025 — 05/2025',
    link: 'https://github.com/aayushsh06/code-collab',
    body: 'Real-time multi-user collaborative code IDE — Monaco editor with syntax highlighting, Socket.IO for live sync, persistent session state in Redis, deployed with Docker.',
    stats: [
      { label: 'SYNC', value: 'REAL-TIME' },
      { label: 'STATE', value: 'REDIS' },
      { label: 'DEPLOY', value: 'DOCKER' },
    ],
    tags: ['React', 'Socket.IO', 'Redis'],
  },
];

const Book = () => (
  <section id="projects">
    <div className="sec-head">
      <span className="idx">04</span>
      <h2>PROJECTS</h2>
      <span className="line"></span>
    </div>
    <p className="sec-sub">// selected systems & models</p>

    <div className="book-grid">
      {PROJECTS.map((t) => (
        <div className="trade-card" key={t.name}>
          <div className="trade-head">
            <span className="name">
              {t.link
                ? <a href={t.link} target="_blank" rel="noreferrer">{t.name} ↗</a>
                : t.name}
            </span>
            <span className="trade-date">{t.date}</span>
          </div>
          <div className="trade-body">
            <p><Nums text={t.body} /></p>
            <div className="proj-stats">
              {t.stats.map((s) => (
                <div className="proj-stat" key={s.label}>
                  <div className="label">{s.label}</div>
                  <div className="value">{s.value}</div>
                </div>
              ))}
            </div>
            <div className="trade-tags">
              {t.tags.map((tag) => (
                <span className="tag" key={tag}>{tag}</span>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default Book;
