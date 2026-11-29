
import { Link, useParams, Navigate } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import projects from '../data/projects';

function ProjectDetails() {
  const { projectId } = useParams();

  const project = projects.find(
    (item) => item.id === projectId
  );

  if (!project) {
    return <Navigate to="/404" replace />;
  }

  return (
    <main className="project-detail-page">

      <div className="container">

        <Link to="/#projects" className="back-link">
          <ArrowLeft size={17} />
          Back to projects
        </Link>

        {/* PROJECT HEADER */}

        <header className="project-detail-header">

          <p className="section-label">
            {project.number} / PROJECT DETAILS
          </p>

          <h1>{project.title}</h1>

          <p className="project-detail-subtitle">
            {project.subtitle}
          </p>

          <p className="project-detail-overview">
            {project.description}
          </p>

          <div className="project-detail-actions">

            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="primary-button"
            >
              View Source Code <ArrowUpRight size={17} />
            </a>

            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                className="secondary-button"
              >
                Live Demo <ArrowUpRight size={17} />
              </a>
            )}

          </div>

        </header>

        {/* TECHNOLOGIES */}

        <section className="detail-section">
          <p className="section-label">TECHNOLOGIES</p>

          <div className="modal-technologies">
            {project.technologies.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
        </section>

        {/* PROBLEM */}

        <section className="detail-section">
          <p className="section-label">01 / THE PROBLEM</p>

          <h2>The challenge.</h2>

          <p className="detail-body">
            {project.problem}
          </p>
        </section>

        {/* SOLUTION */}

        <section className="detail-section">
          <p className="section-label">02 / THE SOLUTION</p>

          <h2>How I approached it.</h2>

          <p className="detail-body">
            {project.solution}
          </p>
        </section>

        {/* FEATURES */}

        <section className="detail-section">
          <p className="section-label">03 / KEY FEATURES</p>

          <h2>What it can do.</h2>

          <div className="detail-feature-grid">
            {project.features.map((feature, index) => (
              <div className="detail-feature" key={feature}>
                <span>
                  {String(index + 1).padStart(2, '0')}
                </span>
                <p>{feature}</p>
              </div>
            ))}
          </div>
        </section>

        {/* IMPLEMENTATION */}

        <section className="detail-section">
          <p className="section-label">04 / IMPLEMENTATION</p>

          <h2>Behind the code.</h2>

          <p className="detail-body">
            {project.implementation}
          </p>
        </section>

        {/* BENEFITS */}

        <section className="detail-section">
          <p className="section-label">05 / BENEFITS</p>

          <h2>Why this project matters.</h2>

          <div className="detail-benefits">
            {project.benefits.map((benefit, index) => (
              <div className="benefit-item" key={benefit}>
                <span>↗</span>
                <p>{benefit}</p>
              </div>
            ))}
          </div>
        </section>

        {/* SCREENSHOTS */}

        <section className="detail-section">
          <p className="section-label">06 / GALLERY</p>

          <h2>Project screenshots.</h2>

          <div className="detail-gallery">
            {project.screenshots.map((image, index) => (
              <figure key={image}>
                <img
                  src={image}
                  alt={`${project.title} screenshot ${index + 1}`}
                />
                <figcaption>
                  {project.title} — Screenshot {index + 1}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* BOTTOM NAVIGATION */}

        <div className="detail-bottom">
          <Link to="/#projects" className="back-link">
            <ArrowLeft size={17} />
            Explore other projects
          </Link>

          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="project-details-button"
          >
            Explore the repository <ArrowUpRight size={17} />
          </a>
        </div>

      </div>
    </main>
  );
}

export default ProjectDetails;
