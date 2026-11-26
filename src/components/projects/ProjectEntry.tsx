import type { Project } from "../../data/projects";
import ProjectMedia from "./ProjectMedia";
import TechList from "./TechList";

type ProjectEntryProps = {
  project: Project;
};

function ProjectEntry({ project }: ProjectEntryProps) {
  return (
    <article className="project-entry">
      <div className="project-entry__copy">
        <div className="project-entry__top">
          <span className="project-entry__year">{project.year}</span>
          <div className="project-entry__links">
            {project.demo && (
              <a
                className="project-entry__link"
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
              >
                Ver demo
              </a>
            )}
            {project.code && (
              <a
                className="project-entry__link"
                href={project.code}
                target="_blank"
                rel="noopener noreferrer"
              >
                Código
              </a>
            )}
          </div>
        </div>

        <h3 className="project-entry__title">{project.title}</h3>
        <p className="project-entry__description">{project.description}</p>
        <TechList tech={project.tech} />
      </div>

      <div className="project-entry__media">
        <ProjectMedia project={project} />
      </div>
    </article>
  );
}

export default ProjectEntry;
