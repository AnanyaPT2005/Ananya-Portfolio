
import { motion } from 'motion/react';
const arcDots = Array.from({ length: 45 }, (_, index) => {
  const t = index / 44;

  return {
    cx: 5 + t * 590,
    cy: 125 - 230 * t * (1 - t),
    r: index % 3 === 0 ? 4 : 3.2,
  };
});

const arcVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.035,
    },
  },
};

const dotVariants = {
  hidden: {
    opacity: 1,
    x: -600,
    y: 0,
  },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    transition: {
      duration: 1.1,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};
const contentVariants = {
  hidden: {
    opacity: 0,
    y: 25,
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

const contentContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.6,
      staggerChildren: 0.16,
    },
  },
};

function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <div className="container contact-container">

        {/* ANIMATED CIRCLE ARC */}

        <motion.svg
          className="contact-arc"
          viewBox="0 0 600 150"
          xmlns="http://www.w3.org/2000/svg"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.7 }}
          variants={arcVariants}
          aria-hidden="true"
        >
          {arcDots.map((dot, index) => (
            <motion.circle
              key={index}
              cx={dot.cx}
              cy={dot.cy}
              r={dot.r}
              fill="var(--accent)"
              variants={dotVariants}
            />
          ))}
        </motion.svg>

        {/* CONTACT CONTENT */}

        <motion.div
          className="contact-content"
          variants={contentContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.p
            className="section-label"
            variants={contentVariants}
          >
            04 / CONTACT
          </motion.p>

          <motion.h2
            className="section-title"
            variants={contentVariants}
          >
            Let's work <span className="accent-text">together.</span>
          </motion.h2>

          <motion.p
            className="contact-description"
            variants={contentVariants}
          >
            I'm currently looking for internship opportunities and ways to
            contribute to meaningful projects. If you'd like to connect,
            feel free to reach out.
          </motion.p>

          <motion.div
            className="contact-links"
            variants={contentVariants}
          >
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=ananyaptmail@gmail.com"
              target="_blank"
              rel="noreferrer"
              className="contact-button"
            >
              Email ↗
            </a>

            <a
              href="https://github.com/AnanyaPT2005"
              target="_blank"
              rel="noreferrer"
              className="contact-button"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/ananyatemkar"
              target="_blank"
              rel="noreferrer"
              className="contact-button"
            >
              LinkedIn ↗
            </a>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}

export default Contact;
