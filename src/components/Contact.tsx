import { FaEnvelope, FaGithub, FaLinkedin, FaMapMarkerAlt } from "react-icons/fa";
import { profile } from "../data/profile";
import SectionHeading from "./SectionHeading";
import "./Contact.css";

function Contact() {
  return (
    <section id="contact" className="section">
      <div className="page">
        <SectionHeading title="Contactame" />

        <div className="contact-card">
          <a
            className="contact-card__mail"
            href={`mailto:${profile.email}`}
          >
            <FaEnvelope size={18} aria-hidden="true" />
            <span>Contactame</span>
          </a>

          <div className="contact-card__meta">
            <span>
              <FaMapMarkerAlt size={14} aria-hidden="true" />
              {profile.location}
            </span>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub size={14} aria-hidden="true" />
              GitHub
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedin size={14} aria-hidden="true" />
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
