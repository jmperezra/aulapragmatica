/*
  TALKS. Copy a { ... } block, paste it and change the values:
    title         Title of the talk              (required)
    date          "2026-10-02", or "2026-10" if you only know the month (required)
    event         Name of the event
    place         Venue and city
    summary       One or two sentences
    image         Path: "images/talks/photo.jpg" (optional, horizontal)
    imageAlt      Short description of the photo (optional)
    url           Link to the video, the slides or the event (optional)
    urlLabel      Text of that link: "Ver el vídeo", "Ver la presentación"... (default: "Más información")

  Talks are grouped by year and sorted by date, most recent first. The order below does not matter.
*/
const TALKS = [
  {
    title: "EyeSense: comunicarse con la mirada",
    date: "2026-10-02",
    event: "FP Talks 2026",
    place: "Centro Cultural Miguel Delibes, Valladolid",
    summary: "Presentación de EyeSense en la entrega de los Premios Aulas de Emprendimiento.",
    image: "",
    url: "https://fundacionefcl.org/fundacion-empresa-familiar-de-castilla-y-leon-celebrara-la-6a-edicion-de-fp-talks-el-proximo-2-de-octubre/"
  },
  {
    title: "Alesia: asistente para la interpretación a lengua de signos con inteligencia artificial",
    date: "2026-05-21",
    event: "Jornada TICyL 26",
    place: "Centro Cultural Miguel Delibes, Valladolid",
    summary: "Cómo desarrollamos Alesia, dentro de una jornada sobre proyectos educativos con inteligencia artificial.",
    image: "images/talks/ticyl-2026.jpg",
    imageAlt: "Chema en el escenario de la jornada TICyL 26, durante la presentación del proyecto Alesia",
    url: "https://www.educa.jcyl.es/plandeseguridad/es/jornadas/jornada-ticyl-26"
  },
  {
    title: "Alesia: asistente para la interpretación a lengua de signos con inteligencia artificial",
    date: "2025-10-29",
    event: "SIMO Educación 2025",
    place: "Ifema, Madrid",
    summary: "El proyecto contado desde dos lados: el técnico y el educativo.",
    image: "",
    url: "project.html?id=alesia",
    urlLabel: "Ver el proyecto"
  },
  {
    title: "Superhéroes Digitales: ¡Construye un mundo mejor con tus ideas!",
    date: "2025-06-06",
    event: "C1b3rWall Junior",
    place: "Escuela Nacional de Policía, Ávila",
    summary: "Para 600 alumnos de Bachillerato y Formación Profesional. Una invitación a usar la tecnología que tienen en sus manos en proyectos sociales que cambien la vida de las personas.",
    image: "images/talks/c1b3rwall-junior-2025.jpg",
    imageAlt: "Chema en el escenario, en su charla «Superhéroes Digitales»"
  }
];
