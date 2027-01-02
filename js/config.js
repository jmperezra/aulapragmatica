/* Site name, menu and footer links, shared by every page. */
const SITE = {
  name: "Aula Pragmática",
  description: "La web de Chema Pérez Ramos, profesor de Informática en Formación Profesional. Ávila.",
  menu: [
    { label: "Inicio", url: "index.html", pages: ["home"] },
    { label: "Publicaciones", url: "posts.html", pages: ["posts", "post"] },
    { label: "Proyectos", url: "projects.html", pages: ["projects", "project"] },
    { label: "Reconocimientos", url: "awards.html", pages: ["awards"] },
    { label: "Talks", url: "talks.html", pages: ["talks"] },
    { label: "Prensa", url: "press.html", pages: ["press"] },
    { label: "Sobre mí", url: "about.html", pages: ["about"] }
  ],
  // Shown large in the footer. Leave it empty to hide it.
  email: "",
  license: {
    label: "Contenido Creative Commons v4 (BY-NC-SA)",
    url: "https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es"
  },
  // "icon" is a file in images/social, without ".svg"
  social: [
    { label: "LinkedIn", icon: "linkedin", url: "https://www.linkedin.com/in/jmperezra/" },
    { label: "Instagram", icon: "instagram", url: "https://www.instagram.com/jmperezra/" },
    { label: "Facebook", icon: "facebook", url: "https://www.facebook.com/jmperezra" },
    { label: "X", icon: "x", url: "https://x.com/jmperezra" },
    { label: "GitHub", icon: "github", url: "https://github.com/jmperezra" },
    { label: "YouTube", icon: "youtube", url: "https://www.youtube.com/@jmperezra" }
  ]
};
