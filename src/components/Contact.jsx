
import { motion } from 'motion/react';

// Dots positioned along a circular arc
const arcDots = Array.from({ length: 45 }, (_, index) => {
  const angle = (-27.5 + (55 * index) / 44) * (Math.PI / 180);

  const radius = 650;
  const centerX = 300;
  const centerY = 700;

  return {
    cx: centerX + radius * Math.sin(angle),
    cy: centerY - radius * Math.cos(angle),
    r: index % 3 === 0 ? 4 : 3.2,
  };
});

// Animation for individual contact content elements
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

// Stagger contact content elements
const contentContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.6,
      staggerChildren: 0.16,
    },
  },
};

// Shared animation trigger
const sectionVariants = {
  hidden: {},
  visible: {},
};

// Rotate the entire arc into position
const arcRotationVariants = {
  hidden: {
    rotate: 90,
  },
  visible: {
    rotate: 0,
    transition: {
      duration: 2,
      ease: [0.45, 0, 0.2, 1],
    },
  },
};

function Contact() {
  return (
    <section className="section contact-section" id="contact">

      {/* SHARED ANIMATION TRIGGER */}
      <motion.div
        className="container contact-container"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >

        {/* ANIMATED CIRCLE ARC */}
        <motion.svg
          className="contact-arc"
          viewBox="0 0 600 150"
          xmlns="http://www.w3.org/2000/svg"
          variants={arcRotationVariants}
          style={{
            transformOrigin: '300px 700px',
            transformBox: 'view-box',
          }}
          aria-hidden="true"
        >
          {arcDots.map((dot, index) => (
            <circle
              key={index}
              cx={dot.cx}
              cy={dot.cy}
              r={dot.r}
              fill="var(--accent)"
            />
          ))}
        </motion.svg>

        {/* CONTACT CONTENT */}
        <motion.div
          className="contact-content"
          variants={contentContainerVariants}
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

      </motion.div>
    </section>
  );
}

export default Contact;
