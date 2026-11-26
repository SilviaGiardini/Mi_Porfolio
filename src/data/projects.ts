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
    image:
      "https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExMHluZHFjYWVlNXU3cDBsMDl4czEzdzQ3bXI5eG5jbWFzYnZydnczeSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/P2oK9QeX4Xa3Ta3YJr/giphy.gif",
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
      "Portfolio personal construido con React y Bootstrap. Reúne presentación, habilidades, proyectos y contacto.",
    tech: ["React", "HTML", "Bootstrap"],
    image:
      "https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExN3hmczJhOGc3Nm1ydjM4enpxYjJudHJvOTByMGE1ZzVwcHpmaDRyMyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/GPUaskedbSxpvKScCI/giphy.gif",
    imageAlt: "Demo del portfolio",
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
    image:
      "https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHkxcWgxeTJsd3d1ZjNoNjdzN2pmY2tvMHVwOXBpOGIyNGhnbXlieiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/i2ZRUAFhPp1u7VRJjQ/giphy.gif",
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
    image:
      "https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExbmx4MGhwczMwZ2VzZDFxZHJweGZpMTd1NmF2d3dzOGhleXR1MHpjcyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/Eu1tfc02eJx4SrhcF6/giphy.gif",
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
    image:
      "https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExeGV2OThzY2ZtYndwZzB3aXV0M2Z4MG1rd2dpNW9ncjNodGVnZ3RqdyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/OP5enGpYV5njKCO3lu/giphy.gif",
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
    image:
      "https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExYmlwamk3eGdjOTJtNXgwYm15eXE3dm5oOWFibjBscmZ6dHQxcmQ1eCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/1jI0FuEFYf6EDGlZ3W/giphy.gif",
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

export const featuredProjects = projects.filter(
  (project) => project.category === "web"
);

export const pythonProjects = projects.filter(
  (project) => project.category === "python"
);

export const nodeProjects = projects.filter(
  (project) => project.category === "node"
);
