/* Site name, menu and footer links, shared by every page. */
const SITE = {
  name: "Aula Pragmática",
  description: "La web de Chema Pérez Ramos, profesor de Informática en Formación Profesional. Ávila.",
  menu: [
    { label: "Inicio", url: "index.html", pages: ["home", "post"] },
    { label: "Proyectos", url: "projects.html", pages: ["projects", "project"] },
    { label: "Reconocimientos", url: "awards.html", pages: ["awards"] },
    { label: "Prensa", url: "press.html", pages: ["press"] },
    { label: "Sobre mí", url: "about.html", pages: ["about"] }
  ],
  // Shown large in the footer. Leave it empty to hide it.
  email: "",
  // Add more like this: { label: "LinkedIn", url: "https://..." }
  social: [
    { label: "GitHub", url: "https://github.com/jmperezra" }
  ]
};
