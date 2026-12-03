
import About from '../components/About';
import Skills from '../components/Skills';
import Projects from '../components/ProjectCard';
import Contact from '../components/Contact';
import { motion } from 'motion/react';

const heroContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const heroItem = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: 'easeOut',
    },
  },
};

function Home() {
  return (
    <main>
      <section className="hero section" id="home">

        {/* ANIMATED BACKGROUND BLOBS */}
        <div className="hero-blobs" aria-hidden="true">

  <motion.span
    className="hero-blob hero-blob-one"
    animate={{
  x: [0, 150, -100, 0],
  y: [0, 100, 150, 0],
  scale: [1, 1.25, 0.9, 1],
}}
transition={{
  duration: 6,
  repeat: Infinity,
  ease: 'easeInOut',
}}
  />

  <motion.span
    className="hero-blob hero-blob-two"
    animate={{
  x: [0, -160, 100, 0],
  y: [0, 120, -100, 0],
  scale: [1, 0.85, 1.2, 1],
}}
transition={{
  duration: 8,
  repeat: Infinity,
  ease: 'easeInOut',
}}
  />

  <motion.span
    className="hero-blob hero-blob-three"
    animate={{
  x: [0, 120, -130, 0],
  y: [0, -120, 100, 0],
  scale: [1, 1.2, 0.85, 1],
}}
transition={{
  duration: 10,
  repeat: Infinity,
  ease: 'easeInOut',
}}
  />

</div>

        {/* GLASS HERO PANEL */}
        <motion.div
          className="container hero-content hero-glass"
          variants={heroContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.p className="hero-greeting" variants={heroItem}>
            <span className="status-dot"></span>
            OPEN FOR OPPORTUNITIES
          </motion.p>

          <motion.h1 variants={heroItem}>
            Hi, I'm <span>Ananya Temkar.</span>
            <br />
          </motion.h1>

          <motion.p className="hero-description" variants={heroItem}>
            Computer Science Engineering student passionate about
            backend and fullstack development, problem-solving, and building
            software that solves real-world problems.
          </motion.p>

          <motion.div className="hero-actions" variants={heroItem}>
            <a href="#projects" className="primary-button">
              Explore my work ↗
            </a>

            <a
              href="/resume.pdf"
              className="secondary-button"
              target="_blank"
              rel="noopener noreferrer"
            >
              Resume ↓
            </a>
          </motion.div>

          <motion.div className="hero-socials" variants={heroItem}>
            <a
              href="https://github.com/AnanyaPT2005"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/ananyatemkar"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn ↗
            </a>

            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=ananyaptmail@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Email ↗
            </a>
          </motion.div>
        </motion.div>
      </section>

      <About />
      <Skills />
      <Projects />
      <Contact />
    </main>
  );
}

export default Home;
