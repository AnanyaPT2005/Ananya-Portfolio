
function About() {
  return (
    <section className="section about-section" id="about">
      <div className="container">
        <p className="section-label">01 / ABOUT ME</p>

        <h2 className="section-title">
          A little about <span className="accent-text">me.</span>
        </h2>

        <div className="about-grid">
          <div className="about-intro">
            <h3>
              Turning ideas into
              <span className="accent-text"> working software.</span>
            </h3>

            <p>
              I'm Ananya, a Computer Science Engineering student
              interested in backend development and building
              practical software solutions.
            </p>

            <p>
              I enjoy working with Java, Python, databases and
              backend technologies. I like understanding how
              systems work behind the scenes and turning
              complex problems into manageable solutions.
            </p>

            <p>
              Outside programming, I enjoy reading, drawing
              and exploring new ideas.
            </p>
          </div>

          <div className="about-details">
            <div className="detail-card">
              <span className="detail-label">EDUCATION</span>
              <h4>B.E. Computer Science</h4>
              <p>Sri Venkateshwara College of Engineering</p>
              <span className="detail-meta">2023 – 2027</span>
            </div>

            <div className="detail-card">
              <span className="detail-label">CURRENT FOCUS</span>
              <h4>Backend Development</h4>
              <p>Java · Spring Boot · REST APIs · Databases</p>
            </div>

            <div className="detail-card">
              <span className="detail-label">INTERESTS</span>
              <h4>Building & Learning</h4>
              <p>Software engineering · Problem solving · System design</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
