import About from '../components/About';
import Skills from '../components/Skills';
import Projects from '../components/ProjectCard';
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
            <a
                href="https://github.com/AnanyaPT2005"
                target="_blank"
                rel="noreferrer"
            >
                GitHub ↗
            </a>

            <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
            >
                LinkedIn ↗
            </a>

            <a href="mailto:YOUR_EMAIL">
                Email ↗
            </a>
            </div>
        </div>
      </section>

      <About />

      <Skills />

      <Projects />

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
