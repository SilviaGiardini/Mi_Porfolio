import { useState } from "react";
import { featuredProjects, projects } from "../../data/projects";
import SectionHeading from "../SectionHeading";
import ProjectEntry from "./ProjectEntry";
import ProjectListItem from "./ProjectListItem";
import "./Projects.css";

const filters = [
  { id: "all", label: "Todos" },
  { id: "python", label: "Python" },
  { id: "node", label: "Node" },
] as const;

type FilterId = (typeof filters)[number]["id"];

function Projects() {
  const [filter, setFilter] = useState<FilterId>("all");

  const moreProjects = projects.filter(
    (project) =>
      project.category !== "web" &&
      (filter === "all" || project.category === filter)
  );

  return (
    <section id="projects" className="section">
      <div className="page">
        <SectionHeading
          title="Proyectos"
          lead="Una selección de lo que construí, con demo y código."
        />

        <div className="projects-card">
          <div className="project-list">
            {featuredProjects.map((project) => (
              <ProjectEntry key={project.id} project={project} />
            ))}
          </div>

          <div className="more-projects">
            <div className="more-projects__header">
              <h3 className="more-projects__title">Más proyectos</h3>
              <div
                className="more-projects__filters"
                role="group"
                aria-label="Filtrar proyectos"
              >
                {filters.map(({ id, label }) => (
                  <button
                    key={id}
                    type="button"
                    className={filter === id ? "is-active" : undefined}
                    aria-pressed={filter === id}
                    onClick={() => setFilter(id)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <ul className="more-projects__list">
              {moreProjects.map((project) => (
                <ProjectListItem key={project.id} project={project} />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;
