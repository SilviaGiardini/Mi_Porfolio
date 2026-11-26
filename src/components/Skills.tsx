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
import SectionHeading from "./SectionHeading";
import "./Skills.css";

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
    <section id="skills" className="section">
      <div className="page">
        <SectionHeading
          title="Habilidades"
          lead="Las tecnologías con las que trabajo y sigo aprendiendo."
        />

        <div className="skills-card">
          <div className="skills">
            {skills.map(({ name, icon }) => {
              const Icon = skillIcons[icon];

              return (
                <div className="skill" key={name}>
                  <Icon size={22} aria-hidden="true" />
                  <span>{name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
