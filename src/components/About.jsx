
import { motion } from 'motion/react';

// Shared section animation trigger
const sectionVariants = {
  hidden: {},
  visible: {},
};

// Section heading entrance
const headingContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const headingVariants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: 'easeOut',
    },
  },
};

// Introduction slides in from the left
const introVariants = {
  hidden: {
    opacity: 0,
    x: -35,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: 'easeOut',
    },
  },
};

// Detail cards slide in from the right, sequentially
const detailsVariants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.2,
      staggerChildren: 0.18,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    x: 35,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.7,
      ease: 'easeOut',
    },
  },
};

function About() {
  return (
    <section className="section about-section" id="about">
      <motion.div
        className="container"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >

        {/* SECTION HEADING */}
        <motion.div variants={headingContainerVariants}>
          <motion.p
            className="section-label"
            variants={headingVariants}
          >
            01 / ABOUT ME
          </motion.p>

          <motion.h2
            className="section-title"
            variants={headingVariants}
          >
            A little about <span className="accent-text">me.</span>
          </motion.h2>
        </motion.div>

        {/* ABOUT CONTENT */}
        <div className="about-grid">

          {/* INTRODUCTION */}
          <motion.div
            className="about-intro"
            variants={introVariants}
          >
            <h3>
              Turning ideas into
              <span className="accent-text"> working software.</span>
            </h3>

            <p>
              I'm Ananya, a Computer Science Engineering student
              interested in building practical software solutions.
            </p>

            <p>
              I like understanding how
              systems work behind the scenes and turning
              complex problems into manageable solutions.
            </p>

            <p>
              Outside programming, I enjoy reading, drawing
              and exploring new ideas.
            </p>
          </motion.div>

          {/* DETAIL CARDS */}
          <motion.div
            className="about-details"
            variants={detailsVariants}
          >
            <motion.div
              className="detail-card"
              variants={cardVariants}
            >
              <span className="detail-label">EDUCATION</span>
              <h4>B.E. Computer Science</h4>
              {/* fix link color */}
              <p style={{ color: 'var(--accent)' }}>
                <a
                  href="https://svcengg.edu.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Sri Venkateshwara College of Engineering Bengaluru ↗
                </a>
              </p>
              <span className="detail-meta">2023 – 2027</span>
            </motion.div>

            <motion.div
              className="detail-card"
              variants={cardVariants}
            >
              <span className="detail-label">CURRENT FOCUS</span>
              <h4>Backend Development</h4>
              <p>Java · Spring Boot · REST APIs · Databases</p>
            </motion.div>

            <motion.div
              className="detail-card"
              variants={cardVariants}
            >
              <span className="detail-label">INTERESTS</span>
              <h4>Building & Learning</h4>
              <p>Software engineering · Problem solving · System design</p>
            </motion.div>
          </motion.div>

        </div>
      </motion.div>
    </section>
  );
}

export default About;
