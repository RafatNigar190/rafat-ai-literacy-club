
const AMBASSADOR_FORM = "https://forms.gle/KwM5861wKjQw2BhJ6";
const SPONSOR_FORM = "https://forms.gle/mxSMBDyboeD3hdXY9";

function CircuitArtwork() {
  return (
    <div className="robot-art" aria-label="Abstract futuristic AI artwork">
      <div className="robot-orbit orbit-one" />
      <div className="robot-orbit orbit-two" />
      <div className="robot-head">
        <div className="robot-brain">
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="robot-eye" />
        <div className="robot-ear" />
        <div className="robot-jaw" />
        <div className="robot-neck" />
        <div className="robot-circuit circuit-one" />
        <div className="robot-circuit circuit-two" />
      </div>
      <div className="art-label">
        <span className="status-dot" />
        ARTIFICIAL INTELLIGENCE / HUMAN POTENTIAL
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <header className="navbar">
        <a href="#" className="brand">
          <span className="brand-symbol">✳</span>
          RAFAT <span>AI</span>
        </a>

        <nav>
          <a href="/">Home</a>
          <a href="/#about">About Us</a>
          <a href="/sessions">Book a Session</a>
          <a href="/resources">Resources</a>
        </nav>

        <a href="#join" className="nav-cta">JOIN THE CLUB ↗</a>
      </header>

      <section className="hero" id="home">
        <div className="hero-glow" />

        <div className="hero-visual">
          <CircuitArtwork />
        </div>

        <div className="hero-content">
          <div className="eyebrow">
            <span className="status-dot" />
            STUDENT-LED AI LITERACY INITIATIVE
          </div>

          <h1>
            EMPOWERING THE NEXT GENERATION THROUGH
            <span> AI LITERACY.</span>
          </h1>

          <p className="hero-description">
            Making artificial intelligence understandable,
            accessible and meaningful for everyone.
            Learn. Explore. Build. Lead.
          </p>

          <div className="hero-actions">
            <a href="#join" className="button-primary">
              JOIN THE MOVEMENT ↗
            </a>
            <a href="#about" className="button-secondary">
              DISCOVER OUR MISSION
            </a>
          </div>

          <div className="hero-note">
            <span className="note-line" />
            THE FUTURE IS BUILT BY THOSE WHO UNDERSTAND IT.
          </div>
        </div>

        <div className="hero-bottom">
          <span>01 / INTRODUCTION</span>
          <span>ARTIFICIAL INTELLIGENCE · EDUCATION · INNOVATION</span>
        </div>
      </section>

      <section className="join-section" id="join">
        <div className="section-heading">
          <span className="eyebrow">BE PART OF THE CHANGE</span>
          <h2>Choose your <span>role.</span></h2>
          <p>
            Whether you want to spread AI awareness or support
            the initiative, there's a place for you.
          </p>
        </div>

        <div className="join-grid">
          <article className="join-card">
            <div className="card-icon">✳</div>
            <span className="card-number">01 / AMBASSADOR</span>
            <h3>Become an Ambassador/Student </h3>
            <p>
              Help promote AI literacy, spread awareness and
              encourage responsible AI learning in your community.
            </p>
            <a href={AMBASSADOR_FORM} target="_blank" rel="noreferrer"
              className="card-link">
              APPLY AS AMBASSADOR/STUDENT <span>↗</span>
            </a>
          </article>

          <article className="join-card">
            <div className="card-icon">◇</div>
            <span className="card-number">02 / SPONSOR</span>
            <h3>Become a Sponsor</h3>
            <p>
              Support educational initiatives, workshops and
              opportunities that make AI learning more accessible.
            </p>
            <a href={SPONSOR_FORM} target="_blank" rel="noreferrer"
              className="card-link">
              BECOME A SPONSOR <span>↗</span>
            </a>
          </article>
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="about-left">
          <span className="eyebrow">02 / WHO WE ARE</span>
          <h2>
            The future needs
            <span> AI-literate minds.</span>
          </h2>
        </div>

        <div className="about-right">
          <p>
            Rafat AI Literacy Club is a student-led initiative
            focused on making artificial intelligence education
            more accessible, understandable and responsible.
          </p>
          <p>
            We aim to encourage students to explore AI beyond
            the hype — understanding how it works, where it can
            help, its limitations and how to use it thoughtfully.
          </p>
          <div className="about-values">
            <div>
              <span>01</span>
              <strong>LEARN</strong>
              <small>Understand AI fundamentals.</small>
            </div>
            <div>
              <span>02</span>
              <strong>EXPLORE</strong>
              <small>Discover practical applications.</small>
            </div>
            <div>
              <span>03</span>
              <strong>EMPOWER</strong>
              <small>Build responsible AI awareness.</small>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <a href="#" className="brand">
          <span className="brand-symbol">✳</span>
          RAFAT <span>AI</span>
        </a>
        <p>MAKING AI LITERACY ACCESSIBLE TO EVERYONE.</p>
        <span>© 2026 RAFAT AI LITERACY CLUB</span>
      </footer>
    </main>
  );
}
