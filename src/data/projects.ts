import inmobiliariaMp4 from "../assets/projects/inmobiliaria.mp4";
import inmobiliariaWebm from "../assets/projects/inmobiliaria.webm";
import inmobiliariaPoster from "../assets/projects/inmobiliaria.webp";
import portfolioMp4 from "../assets/projects/portfolio.mp4";
import portfolioWebm from "../assets/projects/portfolio.webm";
import portfolioPoster from "../assets/projects/portfolio.webp";
import listaTareasMp4 from "../assets/projects/lista-tareas.mp4";
import listaTareasWebm from "../assets/projects/lista-tareas.webm";
import listaTareasPoster from "../assets/projects/lista-tareas.webp";
import agregarTareasMp4 from "../assets/projects/agregar-tareas.mp4";
import agregarTareasWebm from "../assets/projects/agregar-tareas.webm";
import agregarTareasPoster from "../assets/projects/agregar-tareas.webp";
import encriptadorMp4 from "../assets/projects/encriptador.mp4";
import encriptadorWebm from "../assets/projects/encriptador.webm";
import encriptadorPoster from "../assets/projects/encriptador.webp";
import ahorcadoWebMp4 from "../assets/projects/ahorcado-web.mp4";
import ahorcadoWebWebm from "../assets/projects/ahorcado-web.webm";
import ahorcadoWebPoster from "../assets/projects/ahorcado-web.webp";

export type ProjectCategory = "web" | "python" | "node";

export type Project = {
  id: string;
  category: ProjectCategory;
  year: string;
  title: string;
  description: string;
  tech: string[];
  image?: string;
  imageAlt?: string;
  videoMp4?: string;
  videoWebm?: string;
  demo?: string;
  code?: string;
};

export const projects: Project[] = [
  {
    id: "inmobiliaria",
    category: "web",
    year: "2024",
    title: "Inmobiliaria",
    description:
      "Sitio web responsive para una inmobiliaria, con presentación de propiedades y navegación adaptada a mobile.",
    tech: ["HTML", "JavaScript", "Bootstrap"],
    image: inmobiliariaPoster,
    videoMp4: inmobiliariaMp4,
    videoWebm: inmobiliariaWebm,
    imageAlt: "Demo del sitio de la inmobiliaria",
    demo: "https://inmoflex.netlify.app/",
    code: "https://github.com/SilviaGiardini/inmobiliaria/tree/main",
  },
  {
    id: "portfolio",
    category: "web",
    year: "2025",
    title: "Portfolio",
    description:
      "Portfolio personal construido con React, Vite y TypeScript. Reúne presentación, habilidades, proyectos y contacto.",
    tech: ["React", "TypeScript", "Vite"],
    image: portfolioPoster,
    imageAlt: "Demo del portfolio",
    videoMp4: portfolioMp4,
    videoWebm: portfolioWebm,
    demo: "https://porfolio-silviag.netlify.app/",
    code: "https://github.com/SilviaGiardini/Mi_Porfolio",
  },
  {
    id: "lista-tareas",
    category: "web",
    year: "2024",
    title: "Lista de tareas",
    description:
      "Aplicación para gestionar tareas, construida con React y TypeScript.",
    tech: ["React", "TypeScript", "Bootstrap"],
    image: listaTareasPoster,
    videoMp4: listaTareasMp4,
    videoWebm: listaTareasWebm,
    imageAlt: "Demo de la lista de tareas",
    demo: "https://task-list-react-ts-simple.netlify.app/",
    code: "https://github.com/SilviaGiardini/TaskList-react-ts-simple",
  },
  {
    id: "agregar-tareas",
    category: "web",
    year: "2023",
    title: "Agregar tareas",
    description:
      "Aplicación web responsive para agregar tareas y organizar pendientes.",
    tech: ["React", "TypeScript", "Bootstrap"],
    image: agregarTareasPoster,
    videoMp4: agregarTareasMp4,
    videoWebm: agregarTareasWebm,
    imageAlt: "Demo de la aplicación para agregar tareas",
    demo: "https://addtask-react.netlify.app/",
    code: "https://github.com/SilviaGiardini/TaskApp-ArgPrograma",
  },
  {
    id: "encriptador",
    category: "web",
    year: "2022",
    title: "Encriptador de Texto",
    description:
      "Aplicación web responsive para encriptar y desencriptar mensajes.",
    tech: ["HTML", "JavaScript", "Bootstrap"],
    image: encriptadorPoster,
    videoMp4: encriptadorMp4,
    videoWebm: encriptadorWebm,
    imageAlt: "Demo del encriptador de texto",
    demo: "https://silviagiardini.github.io/encriptador/",
    code: "https://github.com/SilviaGiardini/encriptador",
  },
  {
    id: "ahorcado-web",
    category: "web",
    year: "2022",
    title: "Ahorcado",
    description: "Juego del ahorcado con JavaScript.",
    tech: ["HTML", "JavaScript", "Bootstrap"],
    image: ahorcadoWebPoster,
    videoMp4: ahorcadoWebMp4,
    videoWebm: ahorcadoWebWebm,
    imageAlt: "Demo del juego del ahorcado",
    demo: "https://silviagiardini.github.io/ahorcado/",
    code: "https://github.com/SilviaGiardini/ahorcado",
  },
  {
    id: "conversor-medidas",
    category: "python",
    year: "2024",
    title: "Conversor de medidas",
    description: "Conversor de medidas con Pandas y OpenPyXL.",
    tech: ["Python", "Pandas", "OpenPyXL"],
    code: "https://github.com/SilviaGiardini/python_pandas_conversor_medidas",
  },
  {
    id: "adivinanza",
    category: "python",
    year: "2023",
    title: "Juego de adivinanza",
    description: "Juego de adivinanza por consola.",
    tech: ["Python"],
    code: "https://github.com/SilviaGiardini/python-juego-adivinanza",
  },
  {
    id: "ahorcado-python",
    category: "python",
    year: "2023",
    title: "Juego del ahorcado",
    description: "Juego del ahorcado por consola.",
    tech: ["Python"],
    code: "https://github.com/SilviaGiardini/python_juego_ahorcado",
  },
  {
    id: "agenda-contactos",
    category: "python",
    year: "2023",
    title: "Agenda de contactos",
    description: "Agenda de contactos por consola.",
    tech: ["Python"],
    code: "https://github.com/SilviaGiardini/python-agenda-contactos",
  },
  {
    id: "api-fastapi",
    category: "python",
    year: "2023",
    title: "API REST con FastAPI",
    description: "API REST con una base de datos en memoria.",
    tech: ["Python", "FastAPI"],
    code: "https://github.com/SilviaGiardini/python_fastAPI_APIREST",
  },
  {
    id: "api-usuarios",
    category: "node",
    year: "2024",
    title: "API REST de usuarios",
    description:
      "Sistema de autenticación y API REST de usuarios con PostgreSQL, TypeScript y Docker.",
    tech: ["Node.js", "TypeScript", "PostgreSQL", "Docker"],
    code: "https://github.com/SilviaGiardini/proyecto-node",
  },
  {
    id: "api-inmobiliaria",
    category: "node",
    year: "2024",
    title: "API REST inmobiliaria",
    description: "API REST para una inmobiliaria.",
    tech: ["Node.js", "Express"],
    code: "https://github.com/SilviaGiardini/api-rest-inmobiliaria/tree/main",
  },
  {
    id: "api-crud-mongo",
    category: "node",
    year: "2024",
    title: "API REST con MongoDB y Express",
    description: "API REST con MongoDB, Express y Docker.",
    tech: ["Node.js", "Express", "MongoDB", "Docker"],
    code: "https://github.com/SilviaGiardini/proyecto-node-crud/tree/main",
  },
];

projects.sort((a, b) => Number(b.year) - Number(a.year));

export const featuredProjects = projects.filter(
  (project) => project.category === "web"
);

export const pythonProjects = projects.filter(
  (project) => project.category === "python"
);

export const nodeProjects = projects.filter(
  (project) => project.category === "node"
);
