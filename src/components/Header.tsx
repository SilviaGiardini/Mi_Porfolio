import { FaGithub, FaLinkedin } from "react-icons/fa";
import { profile } from "../data/profile";
import "./Header.css";

function Header() {
  return (
    <section id="home" className="hero">
      <div className="page">
        <div className="hero-card">
          <div className="hero__copy">
            <h1 className="hero__title">{profile.hero.title}</h1>
            <p className="hero__role">{profile.hero.subtitle}</p>
            <p className="hero__line">{profile.hero.description}</p>

            <div className="hero__actions">
              <a
                className="button button--primary"
                href={profile.hero.primaryCta.href}
              >
                {profile.hero.primaryCta.label}
              </a>
              <a
                className="button button--ghost"
                href={profile.hero.secondaryCta.href}
              >
                {profile.hero.secondaryCta.label}
              </a>
            </div>

            <div className="hero__meta">
              <span className="hero__dot" aria-hidden="true" />
              <span>{profile.location}</span>
              <span className="hero__socials">
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub de Silvia Giardini"
                >
                  <FaGithub size={16} aria-hidden="true" />
                </a>
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn de Silvia Giardini"
                >
                  <FaLinkedin size={16} aria-hidden="true" />
                </a>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Header;
