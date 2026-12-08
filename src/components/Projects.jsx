import { useRef } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { projects } from '../data';

export default function Projects() {
  const dialog = useRef(null);

  const detailId = (title) => `detail-${title.replaceAll(' ', '-')}`;

  const openDialog = () => dialog.current.showModal();
  const closeDialog = () => dialog.current.close();

  const openProject = (title) => {
    openDialog();
    document
      .getElementById(detailId(title))
      ?.scrollIntoView({ block: 'nearest' });
  };

  return (
    <section className="section" id="projects">
      <div className="section-header">
        <div>
          <h2>
            <span className="slashes">//</span> Featured Projects
          </h2>
          <p>Some of the projects I’ve built and worked on.</p>
        </div>
        <button className="btn-outline" onClick={openDialog}>
          View All Projects <ArrowRight size={14} />
        </button>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.title}>
            <img
              src={project.image}
              alt={`${project.title} illustrative preview`}
              loading="lazy"
            />
            <div className="project-body">
              <h3>{project.title}</h3>
              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <p>{project.description}</p>
            </div>
            <button
              className="project-arrow"
              aria-label={`Read about ${project.title}`}
              onClick={() => openProject(project.title)}
            >
              <ArrowRight size={19} />
            </button>
          </article>
        ))}
      </div>

      <dialog
        ref={dialog}
        className="project-dialog"
        aria-labelledby="project-dialog-title"
        onClick={(event) => {
          if (event.target === dialog.current) closeDialog();
        }}
      >
        <div className="dialog-content">
          <div className="dialog-heading">
            <h2 id="project-dialog-title">My Projects</h2>
            <button
              className="icon-button"
              aria-label="Close project details"
              onClick={closeDialog}
            >
              <X />
            </button>
          </div>

          <p className="preview-note">
            Illustrative previews — actual project screenshots and links will be
            added here.
          </p>

          {projects.map((project) => (
            <article
              className="project-detail"
              id={detailId(project.title)}
              key={project.title}
            >
              <img src={project.image} alt="" />
              <h3>{project.title}</h3>
              <p>{project.detail}</p>
            </article>
          ))}
        </div>
      </dialog>
    </section>
  );
}