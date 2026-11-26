import { Button } from "react-bootstrap";
import type { Project } from "../../data/projects";

type ProjectRowProps = {
  project: Project;
};

function ProjectRow({ project }: ProjectRowProps) {
  return (
    <div className="d-flex flex-column flex-sm-row justify-content-between gap-3">
      <div>
        <h4 className="h6 text-gold mb-1">{project.title}</h4>
        <p className="text-muted mb-2">{project.description}</p>
        <div className="tech-tags">
          {project.tech.map((tech) => (
            <span key={tech} className="tech-tag">
              {tech}
            </span>
          ))}
        </div>
      </div>

      {project.code && (
        <Button
          variant="outline-gold"
          href={project.code}
          target="_blank"
          rel="noopener noreferrer"
          className="align-self-start flex-shrink-0"
        >
          Código
        </Button>
      )}
    </div>
  );
}

export default ProjectRow;
