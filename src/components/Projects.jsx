import { FiArrowUpRight, FiExternalLink, FiGithub } from "react-icons/fi";

function ProjectImage({ project, index }) {
  const image = (
    <>
      <img src={project.image} alt={`${project.title} project preview`} loading="lazy" />
      {project.live && <span className="project-image-arrow"><FiArrowUpRight /></span>}
      <span className="project-number">0{index + 1}</span>
    </>
  );

  return project.live
    ? <a className="project-image" href={project.live} target="_blank" rel="noreferrer" aria-label={`View ${project.title}`}>{image}</a>
    : <div className="project-image">{image}</div>;
}

export default function Projects({ projects }) {
  return (
    <section className="section-wrap projects-section reveal" id="projects">
      <div className="section-kicker"><span>03</span><span className="kicker-rule" /><span>A few things I made</span></div>
      <div className="section-heading">
        <div><p className="eyebrow">Selected work</p><h2>Made with<br /><em>intention.</em></h2></div>
        <p className="section-heading-note">A handful of experiments, ideas, and useful little things brought to life.</p>
      </div>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <article className={`project-card${index === 0 ? " project-featured" : ""}`} key={project.title}>
            <ProjectImage project={project} index={index} />
            <div className="project-content">
              <div className="project-title-line"><h3>{project.title}</h3></div>
              <p>{project.description}</p>
              <div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              <div className="project-links">
                {project.github ? <a href={project.github} target="_blank" rel="noreferrer"><FiGithub /> GitHub</a> : <span><FiGithub /> GitHub link needed</span>}
                {project.live ? <a href={project.live} target="_blank" rel="noreferrer"><FiExternalLink /> Live demo</a> : <span><FiExternalLink /> Live link needed</span>}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
