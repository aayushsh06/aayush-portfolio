import Nums from './Nums.jsx';

// Renders **bold** spans, still highlighting numerals in the plain text.
const Rich = ({ text }) => (
  <>
    {text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
      i % 2 === 1
        ? <strong key={i}><Nums text={part} /></strong>
        : <Nums text={part} key={i} />
    )}
  </>
);

const PROJECTS = [
  {
    name: 'Algorithmic Trading System',
    date: '11/2025 — 05/2026',
    body: '**High-throughput market data pipeline** in Python ingesting **terabytes** of intraday data at 5-minute resolution. **FinBERT** sentiment signals fed into a **backtesting engine** with strict **point-in-time data access** to kill **lookahead bias**.',
    tags: ['Python', 'pandas', 'Backtesting'],
  },
  {
    name: 'Probabilistic Forecasting Platform',
    date: '06/2026 — 07/2026',
    body: '**Poisson** and **Dixon–Coles** goal models pricing hundreds of betting markets per match for the **Jump Trading Probability Cup**, calibrated against historical World Cup data. **Multiprocess pipeline** reconstructing missing match events despite no event-level APIs. Placed **1st at UMich** and 13th in the US — top 50 of 3,500+ competitors globally.',
    tags: ['Python', 'Probability', 'Modeling'],
  },
  {
    name: 'Fault-Tolerant Sharded KV Store',
    date: '03/2026 — 04/2026',
    body: '**Sharded key-value store** in **Go** on **Paxos**-based replication. Concurrent multi-instance Paxos, **shard rebalancing**, and **at-most-once semantics** — consistent through node failures, network partitions, and concurrent workloads.',
    tags: ['Go', 'Distributed Systems'],
  },
  {
    name: 'Custom Database & Query Engine',
    date: '03/2025 — 04/2025',
    body: '**Relational database engine** in **C++** with a **custom SQL-like query language** — SELECT, JOIN, and friends. Hand-rolled **parser** and **interpreter** with **BST** and **hash-map indexing** for query optimization.',
    tags: ['C++', 'Parsers', 'Indexing'],
  },
  {
    name: 'MapReduce Framework',
    date: '10/2025 — 11/2025',
    body: '**Distributed MapReduce framework** in **Python** with **fault-tolerant scheduling**, **worker recovery**, socket-based IPC, and multi-threaded workers coordinating parallel batch jobs across machines on **AWS**.',
    tags: ['Python', 'Distributed'],
  },
  {
    name: 'Code Collab',
    date: '04/2025 — 05/2025',
    link: 'https://github.com/aayushsh06/code-collab',
    body: 'Real-time multi-user **collaborative code IDE** — **Monaco** editor with syntax highlighting, **Socket.IO** for live sync, persistent session state in **Redis**, deployed with **Docker**.',
    tags: ['React', 'Socket.IO', 'Redis'],
  },
];

const Book = () => (
  <section id="projects">
    <div className="sec-head">
      <span className="idx">05</span>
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
            <p><Rich text={t.body} /></p>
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
