
import { motion } from 'motion/react';
import skills from '../data/skills';

const skillColors = {
  Programming: 'var(--skill-programming)',
  Frontend: 'var(--skill-frontend)',
  Backend: 'var(--skill-backend)',
  Database: 'var(--skill-database)',
  Platform: 'var(--skill-platform)',
  Technology: 'var(--skill-database)',
  Framework: 'var(--skill-frontend)',
  Tools: 'var(--skill-database)',
};

const sectionVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: 'easeOut',
    },
  },
};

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

        <motion.div
          className="skills-bento"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {skills.map((skill) => (
            <motion.article
              className={`skill-tile skill-${skill.size}`}
              key={skill.name}
              variants={cardVariants}
              style={{
                '--skill-color':
                  skillColors[skill.type] || '#9999c3',
              }}
            >
              <div className="skill-tile-top">
                <span className="skill-number">
                  {skill.number}
                </span>

                <span className="skill-type">
                  {skill.type}
                </span>
              </div>

              <div className="skill-tile-bottom">
                <div className="skill-title-row">
                  {skill.icon ? (
                    <img
                      className="skill-logo"
                      src={skill.icon}
                      alt={`${skill.name} logo`}
                      loading="lazy"
                    />
                  ) : (
                    <span className="skill-logo-fallback">
                      {'</>'}
                    </span>
                  )}

                  <h3>{skill.name}</h3>
                </div>

                {skill.description && (
                  <p>{skill.description}</p>
                )}
              </div>

              <span className="skill-tile-accent" />
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Skills;
