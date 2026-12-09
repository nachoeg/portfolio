import TAGS from "./tags";

const STACK = [
  {
    group: "Frontend",
    tags: [TAGS.ANGULAR, TAGS.ANGULARJS, TAGS.TYPESCRIPT, TAGS.REACT, TAGS.ASTRO, TAGS.JS, TAGS.HTML],
  },
  {
    group: "Backend",
    tags: [TAGS.JAVA, { ...TAGS.SPRING, name: "Spring Boot" }, TAGS.REST],
  },
  {
    group: "Datos",
    tags: [TAGS.POSTGRESQL, TAGS.MYSQL, TAGS.FLYWAY, TAGS.SUPABASE],
  },
  {
    group: "Herramientas",
    tags: [TAGS.GIT, TAGS.GITLAB, TAGS.GITHUB, TAGS.DOCKER, TAGS.POSTMAN, TAGS.DBEAVER, TAGS.ECLIPSE, TAGS.LINUX],
  },
  {
    group: "Desarrollo asistido por IA",
    tags: [TAGS.CLAUDE_CODE, TAGS.CODEX, TAGS.T3, TAGS.AGENT_SKILLS, TAGS.HOOKS],
  },
  {
    group: "Estilos",
    tags: [TAGS.CSS, TAGS.TAILWIND, TAGS.BOOTSTRAP, TAGS.SHADCN],
  },
];

export default STACK;
