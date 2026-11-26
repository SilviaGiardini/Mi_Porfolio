import { Fragment } from "react";
import { Card, CardBody } from "react-bootstrap";
import type { Project } from "../../data/projects";
import ProjectRow from "./ProjectRow";

type ProjectGroupProps = {
  title: string;
  projects: Project[];
};

function ProjectGroup({ title, projects }: ProjectGroupProps) {
  return (
    <Card className="project-group h-100">
      <Card.Title className="d-flex flex-column">
        <h3 className="h5 text-gold m-3">{title}</h3>
      </Card.Title>
      <CardBody className="pt-0">
        {projects.map((project, index) => (
          <Fragment key={project.id}>
            {index > 0 && <hr />}
            <ProjectRow project={project} />
          </Fragment>
        ))}
      </CardBody>
    </Card>
  );
}

export default ProjectGroup;
