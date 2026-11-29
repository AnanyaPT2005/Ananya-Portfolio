
import { motion } from 'motion/react';
import skills from '../data/skills';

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
                <h3>{skill.name}</h3>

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
