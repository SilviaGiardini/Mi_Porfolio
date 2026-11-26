import React from "react";
import { Container } from "react-bootstrap";
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { profile } from "../data/profile";
import "./Contact.css";

function Contact() {
  return (
    <section
      id="contact"
      className="py-4"
      style={{
        backgroundColor: "#3d3e43",
        color: "#ffffff",
        borderTop: "1px solid rgb(78, 77, 74)",
      }}
    >
      <Container>
        <h2
          className="text-white mb-4 text-center"
          style={{ fontSize: "1.20rem" }}
        >
          Contactame
        </h2>
        <ul className="contact-list d-flex justify-content-center align-items-center flex-wrap gap-4 mb-4">
          <li className="contact-item">
            <FaEnvelope className="me-2" aria-hidden="true" />
            <a
              href={`mailto:${profile.email}`}
              className="text-white text-decoration-none"
            >
              {profile.email}
            </a>
          </li>
          <li className="contact-item">
            <FaMapMarkerAlt className="me-2" aria-hidden="true" />
            <span>{profile.location}</span>
          </li>
          <li className="contact-item">
            <FaGithub className="me-2" aria-hidden="true" />
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white text-decoration-none"
            >
              GitHub
            </a>
          </li>
          <li className="contact-item">
            <FaLinkedin className="me-2" aria-hidden="true" />
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white text-decoration-none"
            >
              LinkedIn
            </a>
          </li>
        </ul>
      </Container>
    </section>
  );
}

export default Contact;
