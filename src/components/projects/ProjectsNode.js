import React from "react";
import { Container, Row, Col, Button, Card, CardBody } from "react-bootstrap";
import { FaNodeJs, FaDocker } from "react-icons/fa";
import { SiMongodb, SiPostgresql } from "react-icons/si";
import { BiLogoTypescript } from "react-icons/bi";

function ProjectsNode() {
  return (
    <section
      className="projectsNode"
      style={{ backgroundColor: "#3d3e43", color: "#ffffff" }}
    >
      <Container>
        <Row className="g-4 d-flex">
          {/* Node */}
          {/* ----------- */}
          <Col>
            <Card
              style={{
                backgroundColor: "#3d3e43",
                border: "1px solid #d4a017",
                height: "100%", // Hace que la tarjeta ocupe toda la altura disponible
              }}
            >
              <Card.Title className="d-flex flex-column">
                <h3 className="h5 text-gold m-3">
                  Proyectos Node
                  <FaNodeJs
                    className="FaPython ms-3 text-gold"
                    size={20}
                    aria-hidden="true"
                  />
                </h3>
              </Card.Title>
              <CardBody>
                <div className="d-flex justify-content-between align-items-center ms-3 me-3 mb-3">
                  <p className="text-muted ms-3">
                    Sistema de autenticación y API REST de Users. PostgreSQL
                    como base de datos.{" "}
                    <SiPostgresql
                      className="ms-3 text-gold"
                      size={20}
                      title="PostgreSQL"
                    />{" "}
                    <FaDocker
                      className="ms-3 text-gold"
                      size={20}
                      title="Docker"
                    />
                    <BiLogoTypescript
                      className="ms-3 text-gold"
                      size={20}
                      title="TypeScript"
                    />
                  </p>

                  <Button
                    variant="outline-gold"
                    href="https://github.com/SilviaGiardini/proyecto-node" target="_blank" rel="noopener noreferrer"
                    className="ms-3 "
                  >
                    Código
                  </Button>
                </div>
                <hr />
                <div className="d-flex justify-content-between align-items-center ms-3 me-3">
                  <p className="text-muted ms-3">Api rest inmobiliaria</p>

                  <Button
                    variant="outline-gold"
                    href="https://github.com/SilviaGiardini/api-rest-inmobiliaria/tree/main" target="_blank" rel="noopener noreferrer"
                    className="ms-3 "
                  >
                    Código
                  </Button>
                </div>
                <hr/>
                <div className="d-flex justify-content-between align-items-center ms-3 me-3 mb-3">
                  <p className="text-muted ms-3">
                    Api rest utilizando mongo y express, biblioteca.{" "}
                    <SiMongodb
                      className="ms-3 text-gold"
                      size={20}
                      title="MongoDB"
                    />{" "}
                    <FaDocker
                      className="ms-3 text-gold"
                      size={20}
                      title="Docker"
                    />
                  </p>

                  <Button
                    variant="outline-gold"
                    href="https://github.com/SilviaGiardini/proyecto-node-crud/tree/main" target="_blank" rel="noopener noreferrer"
                    className="ms-3 "
                  >
                    Código
                  </Button>
                </div>
              </CardBody>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default ProjectsNode;
