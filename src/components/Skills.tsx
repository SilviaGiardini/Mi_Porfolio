import { Col, Container, Row } from "react-bootstrap";
import {
  FaBootstrap,
  FaDatabase,
  FaGit,
  FaHtml5,
  FaJava,
  FaJs,
  FaNodeJs,
  FaPython,
  FaReact,
} from "react-icons/fa";
import { SiTailwindcss } from "react-icons/si";
import type { IconType } from "react-icons";
import { skills, type SkillIcon } from "../data/skills";

const skillIcons: Record<SkillIcon, IconType> = {
  git: FaGit,
  database: FaDatabase,
  javascript: FaJs,
  html: FaHtml5,
  bootstrap: FaBootstrap,
  tailwind: SiTailwindcss,
  node: FaNodeJs,
  python: FaPython,
  java: FaJava,
  react: FaReact,
};

function Skills() {
  return (
    <section
      id="skills"
      className="py-5"
      style={{ backgroundColor: "#3d3e43", color: "#ffffff" }}
    >
      <Container>
        <h2 className="text-white mb-4">Habilidades</h2>
        <Row className="justify-content-center gap-3">
          {skills.map(({ name, icon }) => {
            const Icon = skillIcons[icon];

            return (
              <Col xs={3} md={2} className="text-center skill-box" key={name}>
                <Icon className="text-gold" size={40} aria-hidden="true" />
                <p className="text-muted mt-2 mb-0">{name}</p>
              </Col>
            );
          })}
        </Row>
      </Container>
    </section>
  );
}

export default Skills;
