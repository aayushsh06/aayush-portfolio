const GROUPS = [
  {
    title: 'LANGUAGES',
    items: ['Python', 'C++', 'Java', 'Go', 'SQL', 'Bash'],
  },
  {
    title: 'FRAMEWORKS & LIBRARIES',
    items: ['Spring Boot', 'React', 'TypeScript', 'FastAPI', 'NumPy', 'pandas', 'STL', 'JUnit'],
  },
  {
    title: 'INFRASTRUCTURE & TOOLS',
    items: ['Linux', 'Git', 'CI/CD', 'Docker', 'AWS', 'PostgreSQL', 'Redis'],
  },
];

const Instruments = () => (
  <section id="stack">
    <div className="sec-head">
      <span className="idx">04</span>
      <h2>STACK</h2>
      <span className="line"></span>
    </div>
    <p className="sec-sub">// day-to-day tooling</p>

    <div className="instruments">
      {GROUPS.map((g) => (
        <div className="instrument-panel" key={g.title}>
          <h3>{g.title}</h3>
          <div className="instrument-list">
            {g.items.map((item) => (
              <span className="instrument" key={item}>{item}</span>
            ))}
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default Instruments;
