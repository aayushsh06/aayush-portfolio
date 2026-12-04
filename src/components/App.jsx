import '../styles/terminal.css';
import TickerTape from './TickerTape.jsx';
import Hero from './Hero.jsx';
import Positions from './Positions.jsx';
import Book from './Book.jsx';
import Instruments from './Instruments.jsx';
import Education from './Education.jsx';
import Research from './Research.jsx';
import Honors from './Honors.jsx';
import Contact from './Contact.jsx';

const App = () => (
  <div className="terminal-root">
    <TickerTape />
    <nav className="nav">
      <a href="#top" className="nav-sym" style={{ textDecoration: 'none' }}>
        AAYUSH SHARMA <span className="dot">●</span>
      </a>
      <div className="nav-links">
        <a href="#education">EDU</a>
        <a href="#experience">EXPERIENCE</a>
        <a href="#research">RESEARCH</a>
        <a href="#stack">STACK</a>
        <a href="#projects">PROJECTS</a>
        <a href="#honors">HONORS</a>
        <a href="#contact">CONTACT</a>
      </div>
    </nav>
    <div className="page">
      <Hero />
      <Education />
      <Positions />
      <Research />
      <Instruments />
      <Book />
      <Honors />
      <Contact />
    </div>
  </div>
);

export default App;
