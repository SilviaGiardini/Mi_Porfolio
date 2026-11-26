import React from "react";
import { Col, Container, Row } from "react-bootstrap";
import {
  featuredProjects,
  nodeProjects,
  pythonProjects,
} from "../../data/projects";
import ProjectCard from "./ProjectCard";
import ProjectGroup from "./ProjectGroup";
import "./Projects.css";

function Projects() {
  return (
    <section
      id="portfolio"
      style={{ backgroundColor: "#3d3e43", color: "#ffffff" }}
    >
      <Container className="py-5">
        <h2 className="text-white mb-4">Proyectos</h2>

        <Row className="g-4">
          {featuredProjects.map((project) => (
            <Col md={6} lg={4} key={project.id}>
              <ProjectCard project={project} />
            </Col>
          ))}
        </Row>

        <div className="mt-4">
          <ProjectGroup title="Proyectos Python" projects={pythonProjects} />
        </div>

        <div className="mt-4">
          <ProjectGroup title="Proyectos Node" projects={nodeProjects} />
        </div>
      </Container>
    </section>
  );
}

export default Projects;
