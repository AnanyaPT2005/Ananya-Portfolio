
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import projects from '../data/projects';

function Projects() {
  return (
    <section className="section projects-section" id="projects">
      <div className="container">

        <p className="section-label">03 / SELECTED WORK</p>

        <div className="projects-heading">
          <div>
            <h2 className="section-title">
              Things I've <span className="accent-text">built.</span>
            </h2>

            <p className="section-description">
              A collection of applications and experiments
              I've worked on.
            </p>
          </div>

          <a
            href="https://github.com/AnanyaPT2005"
            target="_blank"
            rel="noreferrer"
            className="all-projects-link"
          >
            All repositories <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.id}>

              <div className="project-card-top">
                <span className="project-number">
                  {project.number} / PROJECT
                </span>

                <span className="project-status">
                  {project.demo ? 'LIVE DEMO' : 'SOURCE CODE'}
                </span>
              </div>

              <div className="project-images">
                {project.cardImages.map((image) => (
                  <img
                    src={image}
                    alt={`${project.title} interface`}
                    key={image}
                    loading="lazy"
                  />
                ))}
              </div>

              <div className="project-card-content">
                <h3>{project.title}</h3>

                <p className="project-subtitle">
                  {project.subtitle}
                </p>

                <p className="project-description">
                  {project.description}
                </p>
              </div>

              <div className="project-tags">
                {project.technologies.slice(0, 3).map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}

                {project.technologies.length > 3 && (
                  <span>+{project.technologies.length - 3}</span>
                )}
              </div>

              <div className="project-card-actions">
                <Link
                  to={`/projects/${project.id}`}
                  className="project-details-button"
                >
                  View Project <ArrowUpRight size={16} />
                </Link>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="project-github-link"
                >
                  GitHub ↗
                </a>
              </div>

            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Projects;
