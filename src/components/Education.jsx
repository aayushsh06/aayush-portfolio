const COURSEWORK = [
  'Data Structures & Algorithms',
  'Distributed Systems',
  'Computer Architecture',
  'Software Engineering',
  'Linear Algebra',
  'Calculus III',
  'Practical Data Science',
  'Statistics',
];

const Education = () => (
  <section id="education">
    <div className="sec-head">
      <span className="idx">01</span>
      <h2>EDUCATION</h2>
      <span className="line"></span>
    </div>
    <p className="sec-sub">// university of michigan, ann arbor</p>

    <div className="edu-panel">
      <div className="edu-head">
        <span className="school">UNIVERSITY OF MICHIGAN</span>
        <span className="degree">BSE, Computer Science · College of Engineering</span>
        <span className="spacer"></span>
        <span className="status open">EXP 05/2027</span>
      </div>
      <div className="edu-body">
        <div className="edu-stats">
          <div className="edu-stat">
            <div className="label">GPA</div>
            <div className="value">3.98<span className="dir">▲</span></div>
          </div>
          <div className="edu-stat">
            <div className="label">CLASS OF</div>
            <div className="value">2027</div>
          </div>
          <div className="edu-stat">
            <div className="label">LOCATION</div>
            <div className="value">ANN ARBOR, MI</div>
          </div>
        </div>
        <div className="edu-coursework">
          <div className="label">RELEVANT COURSEWORK</div>
          <div className="position-tags">
            {COURSEWORK.map((c) => (
              <span className="tag" key={c}>{c}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Education;
