
function Home() {
  return (
    <main>
      <section className="hero section" id="home">
        <div className="container hero-content">
          <p className="hero-greeting">
            <span className="status-dot"></span>
            AVAILABLE FOR OPPORTUNITIES
          </p>

          <h1>
            Hi, I'm <span>Ananya.</span>
            <br />
            I build things for the web.
          </h1>

          <p className="hero-description">
            Computer Science Engineering student passionate about
            backend development, problem-solving, and building
            software that solves real-world problems.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="primary-button">
              Explore my work ↗
            </a>

            <a href="/resume.pdf" className="secondary-button"
               target="_blank" rel="noreferrer">
              Resume ↓
            </a>
          </div>

          <div className="hero-socials">
            <a href="https://github.com/YOUR_USERNAME"
               target="_blank" rel="noreferrer">GitHub ↗</a>

            <a href="https://linkedin.com/in/YOUR_USERNAME"
               target="_blank" rel="noreferrer">LinkedIn ↗</a>

            <a href="mailto:YOUR_EMAIL">Email ↗</a>
          </div>
        </div>
      </section>

      <section className="section" id="about">
        <div className="container">
          <p className="section-label">01 / ABOUT</p>
          <h2 className="section-title">A little about me.</h2>
        </div>
      </section>

      <section className="section" id="skills">
        <div className="container">
          <p className="section-label">02 / SKILLS</p>
          <h2 className="section-title">My technical toolkit.</h2>
        </div>
      </section>

      <section className="section" id="projects">
        <div className="container">
          <p className="section-label">03 / PROJECTS</p>
          <h2 className="section-title">Things I've built.</h2>
        </div>
      </section>

      <section className="section" id="contact">
        <div className="container">
          <p className="section-label">04 / CONTACT</p>
          <h2 className="section-title">Let's connect.</h2>
        </div>
      </section>
    </main>
  );
}

export default Home;
