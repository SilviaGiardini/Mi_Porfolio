import { Button, Card } from "react-bootstrap";
import type { Project } from "../../data/projects";
import ProjectMedia from "./ProjectMedia";

type ProjectCardProps = {
  project: Project;
};

function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Card className="project-card h-100">
      <Card.Body className="d-flex flex-column">
        <h3 className="h5 text-gold mb-3">
          {project.year} • {project.title}
        </h3>

        <ProjectMedia project={project} />

        <p className="text-muted mb-3">{project.description}</p>

        <div className="tech-tags mb-3">
          {project.tech.map((tech) => (
            <span key={tech} className="tech-tag">
              {tech}
            </span>
          ))}
        </div>

        <div className="d-flex flex-wrap gap-2 mt-auto">
          {project.demo && (
            <Button
              variant="outline-gold"
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
            >
              Demo
            </Button>
          )}
          {project.code && (
            <Button
              variant="outline-gold"
              href={project.code}
              target="_blank"
              rel="noopener noreferrer"
            >
              Código
            </Button>
          )}
        </div>
      </Card.Body>
    </Card>
  );
}

export default ProjectCard;
