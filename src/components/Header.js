import React from "react";
import { Button, Container } from "react-bootstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { profile } from "../data/profile";
import "../components/Header.css";

function Header() {
  return (
    <section id="home" className="sectionHeader py-5">
      <Container className="containerHeader mt-5 d-flex justify-content-center align-items-center">
        <div className="social-icons d-flex align-items-start gap-3 m-5">
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white"
            aria-label="LinkedIn de Silvia Giardini"
          >
            <FontAwesomeIcon icon={faLinkedin} size="lg" aria-hidden="true" />
          </a>
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white"
            aria-label="GitHub de Silvia Giardini"
          >
            <FontAwesomeIcon icon={faGithub} size="lg" aria-hidden="true" />
          </a>
        </div>

        <div className="nombre text-center w-100 mt-5">
          <h1 className="text-gold" style={{ fontSize: "2.5rem" }}>
            {profile.hero.title}
          </h1>
          <p className="text-muted" style={{ fontSize: "1.2rem" }}>
            {profile.hero.subtitle}
          </p>
          <p className="text-muted" style={{ fontSize: "1.1rem" }}>
            {profile.hero.description}
          </p>

          <div className="d-flex flex-wrap justify-content-center gap-2 mt-3">
            <Button variant="gold" href={profile.hero.primaryCta.href}>
              {profile.hero.primaryCta.label}
            </Button>
            <Button
              variant="outline-gold"
              href={profile.hero.secondaryCta.href}
            >
              {profile.hero.secondaryCta.label}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Header;
