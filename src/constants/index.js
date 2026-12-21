import {
  backend,
  cidenet,
  creator,
  astro,
  django,
  flask,
  githubactions,
  mobile,
  mysql,
  politecnico,
  postgresql,
  python,
  web,
  css,
  git,
  html,
  javascript,
  reactjs,
  typescript,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "Sobre mí",
  },
  {
    id: "projects",
    title: "Proyectos",
  },
  {
    id: "contact",
    title: "Contacto",
  },
];

const services = [
  {
    title: "Backend",
    icon: backend,
  },
  {
    title: "Frontend",
    icon: web,
  },
  {
    title: "Integraciones y automatización",
    icon: creator,
  },
  {
    title: "Calidad de código",
    icon: mobile,
  },
];

const technologies = [
  {
    name: "HTML",
    icon: html,
  },
  {
    name: "CSS",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React",
    icon: reactjs,
  },
  {
    name: "Astro",
    icon: astro,
  },
  {
    name: "Python",
    icon: python,
  },
  {
    name: "Django",
    icon: django,
  },
  {
    name: "Flask",
    icon: flask,
  },
  {
    name: "MySQL",
    icon: mysql,
  },
  {
    name: "PostgreSQL",
    icon: postgresql,
  },
  {
    name: "Git",
    icon: git,
  },
  {
    name: "GitHub Actions",
    icon: githubactions,
  },
];

const experiences = [
  {
    title: "Practicante de desarrollo",
    company_name: "Cidenet",
    icon: cidenet,
    iconBg: "#1b2541",
    date: "Marzo – septiembre de 2026",
    points: [
      "Participación en proyectos de backend y frontend.",
      "Trabajo con metodologías ágiles y BMAD-METHOD.",
      "Integración de agentes de inteligencia artificial y MCP.",
      "Control de calidad de código con ESLint y SonarQube.",
      "Creación y mantenimiento de pipelines con GitHub Actions.",
    ],
  },
  {
    title: "Técnico Asistente en Desarrollo de Software",
    company_name: "Politécnico de Colombia",
    icon: politecnico,
    iconBg: "#1b2541",
    date: "Febrero de 2025 – diciembre de 2026",
    points: [],
  },
];

const projects = [
  {
    name: "Samuelé Repostería",
    description:
      "Catálogo público de pasteles y postres con un panel privado donde la administradora publica, edita y retira sus trabajos. Primera fase en producción.",
    tags: ["Astro", "TypeScript", "Cloudflare Workers", "D1", "R2"],
    image: "/projects/samuele-reposteria.png",
    source_code_link: "https://github.com/Juan-Diego22/SamuelE",
    demo_link: "https://samuele-reposteria.samuele-re.workers.dev/",
    featured: true,
  },
  {
    name: "Dreamer Translator",
    description:
      "Aplicación de traducción con React y Vite, usando la API de MyMemory.",
    tags: ["React", "Vite"],
    image: "/projects/dreamer-translator.png",
    source_code_link: "https://github.com/Juan-Diego22/Dreamer",
    demo_link: "https://dreamer-seven.vercel.app/",
  },
  {
    name: "Portafolio Terminal",
    description:
      "Sitio que simula una terminal de comandos con estética Matrix.",
    tags: ["React"],
    image: "/projects/portafolio-terminal.png",
    source_code_link: "https://github.com/Juan-Diego22/Portafolio-Terminal",
    demo_link: "https://portafolio-terminal2203.vercel.app/",
  },
  {
    name: "Clon de Netflix",
    description: "Aplicación tipo streaming con Django y MySQL.",
    tags: ["Django", "MySQL"],
    image: "/projects/clon-netflix.png",
    source_code_link: "https://github.com/Juan-Diego22/NetflixDjango",
  },
  {
    name: "Hotel Eterna Primavera",
    description: "Web estática y responsive para un hotel ficticio.",
    tags: ["HTML", "CSS", "JavaScript"],
    image: "/projects/hotel-eterna-primavera.png",
    source_code_link: "https://github.com/Juan-Diego22/SitioWeb-hotel",
    demo_link: "https://juan-diego22.github.io/SitioWeb-hotel/",
  },
];

export { services, technologies, experiences, projects };
