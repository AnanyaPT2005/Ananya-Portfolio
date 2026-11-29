function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <div className="container contact-container">
        <p className="section-label">04 / CONTACT</p>

        <h2 className="section-title">
          Let's work <span className="accent-text">together.</span>
        </h2>

        <p className="contact-description">
          I'm currently looking for internship opportunities and ways to
          contribute to meaningful projects. If you'd like to connect,
          feel free to reach out. 
        </p>

        <a
          href="mailto:ananyaptmail@gmail.com"
          className="contact-button"
        >
          Get in touch ↗
        </a>

        <div className="contact-socials">
          <a
            href="https://github.com/AnanyaPT2005"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>

          <a
            href="YOUR_LINKEDIN_URL"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;