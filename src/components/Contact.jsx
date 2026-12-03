
import { motion } from 'motion/react';

function Contact() {
  return (
    <section className="section contact-section" id="contact">

      {/* Animated background blobs */}
      <div className="contact-blobs" aria-hidden="true">
        <motion.span
          className="contact-blob contact-blob-one"
          animate={{
  x: [0, 120, -80, 0],
  y: [0, -90, 100, 0],
  scale: [1, 1.15, 0.9, 1],
}}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        <motion.span
          className="contact-blob contact-blob-two"
          animate={{
  x: [0, -130, 90, 0],
  y: [0, 100, -80, 0],
  scale: [1, 0.9, 1.1, 1],
}}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      {/* Glass contact panel */}
      <motion.div
        className="container contact-container contact-glass"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <div className="contact-content">
          <p className="section-label">04 / CONTACT</p>

          <h2 className="section-title">
            Let's work <span className="accent-text">together.</span>
          </h2>

          <p className="contact-description">
            I'm currently looking for internship opportunities and ways to
            contribute to meaningful projects. If you'd like to connect,
            feel free to reach out.
          </p>

          <div className="contact-links">
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=ananyaptmail@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-button"
            >
              Email ↗
            </a>

            <a
              href="https://github.com/AnanyaPT2005"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-button"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/ananyatemkar"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-button"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default Contact;
