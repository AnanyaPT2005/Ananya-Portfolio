
import skills from '../data/skills';

function Skills() {
  return (
    <section className="section skills-section" id="skills">
      <div className="container">

        <p className="section-label">02 / WHAT I WORK WITH</p>

        <h2 className="section-title">
          My Tech <span className="accent-text">Stack.</span>
        </h2>

        <p className="section-description">
          Tools and technologies I use to bring ideas to life
          and build practical software solutions.
        </p>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-card" key={skill.name}>
              <span className="skill-number">
                {String(index + 1).padStart(2, '0')}
              </span>

              <h3>{skill.name}</h3>

              <span className="skill-indicator"></span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;
