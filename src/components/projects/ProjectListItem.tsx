import type { Project } from "../../data/projects";
import TechList from "./TechList";

type ProjectListItemProps = {
  project: Project;
};

function ProjectListItem({ project }: ProjectListItemProps) {
  return (
    <li className="project-list__item">
      <span className="project-list__year">{project.year}</span>

      <div className="project-list__body">
        <h4 className="project-list__title">{project.title}</h4>
        <p className="project-list__description">{project.description}</p>
        <TechList tech={project.tech} />
      </div>

      {project.code && (
        <a
          className="project-list__link"
          href={project.code}
          target="_blank"
          rel="noopener noreferrer"
        >
          Código
        </a>
      )}
    </li>
  );
}

export default ProjectListItem;
