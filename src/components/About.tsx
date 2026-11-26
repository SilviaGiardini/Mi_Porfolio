import { FaFolderOpen, FaMapMarkerAlt } from "react-icons/fa";
import { profile } from "../data/profile";
import SectionHeading from "./SectionHeading";
import "./About.css";

function About() {
  return (
    <section id="about" className="section">
      <div className="page">
        <SectionHeading title="Sobre mí" />

        <div className="about">
          <div className="about__main">
            {profile.about.map((paragraph, index) => (
              <p key={paragraph}>
                {index === 0 ? <strong>{paragraph}</strong> : paragraph}
              </p>
            ))}
          </div>

          <div className="about__side">
            <div className="about__fact">
              <FaMapMarkerAlt size={16} aria-hidden="true" />
              <span>{profile.location}</span>
            </div>
            <div className="about__fact">
              <FaFolderOpen size={16} aria-hidden="true" />
              <span>Proyectos 2022—2026</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
