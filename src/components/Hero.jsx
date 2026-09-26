const Hero = () => (
  <header className="hero" id="top">
    <div className="hero-tag">
      <span className="pulse"></span>
      OPEN TO OPPORTUNITIES · SOFTWARE ENGINEERING / QUANT DEV
    </div>

    <h1>
      AAYUSH SHARMA<span className="cursor-block"></span>
    </h1>

    <p className="hero-sub">
      Software engineer who likes <span className="hl">distributed systems
      under real load</span> — messaging infrastructure at Amazon scale,
      consensus protocols, and data pipelines. Currently an SDE intern at{' '}
      <span className="hl">Amazon</span>; joining{' '}
      <span className="hl">Citadel Securities</span> as a Software Engineer
      Intern in Summer 2027.
    </p>

    <div className="hero-meta">
      <span><b>EDU</b> — University of Michigan, CS '27</span>
      <span><b>NOW</b> — SDE Intern @ Amazon</span>
      <span><b>NEXT</b> — Citadel Securities, Summer '27</span>
      <span><b>STACK</b> — C++ / Python / Java / Go</span>
    </div>

    <div className="hero-actions">
      <a className="btn buy" href="mailto:aayushksharma2006@gmail.com">
        ▶ CONTACT
      </a>
      <a className="btn" href="https://github.com/aayushsh06" target="_blank" rel="noreferrer">
        GITHUB ↗
      </a>
      <a className="btn" href="https://www.linkedin.com/in/aayushksharma" target="_blank" rel="noreferrer">
        LINKEDIN ↗
      </a>
    </div>

    <div className="term">
      <div className="term-bar">
        <span className="term-dot red"></span>
        <span className="term-dot yellow"></span>
        <span className="term-dot green"></span>
        <span className="term-title">aayush@umich — zsh</span>
      </div>
      <div className="term-body">
        <div className="term-line"><span className="prompt">$</span> whoami</div>
        <div className="term-out">
          CS junior at Michigan (GPA 3.98) · SDE intern at Amazon · incoming SWE intern at Citadel Securities
        </div>
        <div className="term-line"><span className="prompt">$</span> cat interests.txt</div>
        <div className="term-out">
          data structures &amp; algorithms · distributed systems · low-latency systems · financial markets · machine learning
        </div>
        <div className="term-line"><span className="prompt">$</span> echo $STATUS</div>
        <div className="term-out">
          open to software engineering and quant dev conversations
        </div>
        <div className="term-line">
          <span className="prompt">$</span> <span className="cursor-block term-cursor"></span>
        </div>
      </div>
    </div>
  </header>
);

export default Hero;
