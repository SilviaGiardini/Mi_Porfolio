import React from "react";
import { Container } from "react-bootstrap";
import { profile } from "../data/profile";

function About() {
  return (
    <section
      id="about"
      className="py-5"
      style={{ backgroundColor: "#3d3e43", color: "#ffffff" }}
    >
      <Container>
        <h2 className="text-white mb-4">Sobre mí</h2>
        {profile.about.map((paragraph) => (
          <p className="text-muted" key={paragraph}>
            {paragraph}
          </p>
        ))}
      </Container>
    </section>
  );
}

export default About;
