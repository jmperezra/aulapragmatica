/*
  AWARDS. Copy a { ... } block, paste it and change the values:
    title         Name of the award               (required)
    organization  Who gives it
    position      "Ganador", "Finalista"...
    year          Year
    summary       One or two sentences
    image         Path: "images/awards/photo.jpg" (optional)
    imageAlt      Short description of the photo (optional)
    url           Link to more information
    urlLabel      Text of that link               (default: "Más información")

  Awards are grouped by year, most recent first. Within a year, the order below is kept.
*/
const AWARDS = [
  {
    title: "GEMS Education Global Teacher Prize 2027",
    organization: "Fundación Varkey y UNESCO",
    position: "Finalista, Top 50 mundial",
    year: 2027,
    summary: "Uno de los dos docentes españoles seleccionados entre más de 20.000 candidaturas de 125 países.",
    image: "",
    url: "https://globalteacherprize.org/pages/2027-finalists-Globalteacherprize"
  },
  {
    title: "SIMO Educación 2026",
    organization: "SIMO Educación",
    position: "Finalista",
    year: 2026,
    summary: "EyeSense, entre las 35 experiencias educativas seleccionadas.",
    image: "",
    url: "project.html?id=eyesense",
    urlLabel: "Ver el proyecto"
  },
  {
    title: "National Teacher Prize España 2026",
    organization: "Amazon y Fundación Varkey",
    position: "Mejor docente de Formación Profesional",
    year: 2026,
    summary: "Por el trabajo con los alumnos en proyectos sociales reales como EyeSense.",
    image: "",
    url: "https://globalteacherprize.org/news/global-teacher-prize/national-teacher-prize/2481/2481-National-Teacher-Prize-Spain-"
  },
  {
    title: "IV Premios Aulas de Emprendimiento",
    organization: "Fundación Empresa Familiar de Castilla y León",
    position: "Premio Impacto Social",
    year: 2026,
    summary: "Por EyeSense, un sistema para comunicarse con la mirada.",
    image: "",
    url: "https://aulasdeemprendimientocyl.org/premios/"
  },
  {
    title: "Premios de Investigación e Innovación 2025-2026",
    organization: "Junta de Castilla y León",
    position: "Proyecto ganador en Formación Profesional",
    year: 2026,
    summary: "Por EyeSense, desarrollado con los alumnos y con ASPACE.",
    image: "",
    url: "project.html?id=eyesense",
    urlLabel: "Ver el proyecto"
  },
  {
    title: "Premios Destacando",
    organization: "Asociación Española para la Iniciativa Joven",
    position: "Ganador",
    year: 2026,
    summary: "Por EyeSense, en un acto al que nos acompañaron usuarios de ASPACE.",
    image: "",
    url: "https://destacando.es/gala-2026-2027/"
  },
  {
    title: "Premios de Educación de Castilla y León",
    organization: "Consejería de Educación, Junta de Castilla y León",
    position: "Premiado",
    year: 2025,
    summary: "Por Alesia, el asistente que traduce la voz a lengua de signos.",
    image: "",
    url: "https://avilared.com/art/88775/premios-educacion-avila-excelencia-innovacion-2024-2025"
  },
  {
    title: "I Premios Nacionales a Experiencias Educativas que fomentan la Competencia Digital",
    organization: "Ministerio de Educación (INTEF)",
    position: "Primer premio en Formación Profesional",
    year: 2025,
    summary: "Por Alesia.",
    image: "",
    url: "https://avilared.com/art/90308/premios-nacionales-experiencias-educativas-competencia-digital-docentes-avila"
  },
  {
    title: "SIMO Educación 2025",
    organization: "SIMO Educación",
    position: "Mejor Proyecto TIC en Educación Inclusiva, Igualdad y Diversidad",
    year: 2025,
    summary: "Por Alesia, una de las once experiencias premiadas ese año.",
    image: "",
    url: "https://www.interempresas.net/Tecnologia-aulas/613184-SIMO-Educacion-2025-entrego-los-premios-a-las-once-experiencias-docentes-mas-innovadoras.html"
  },
  {
    title: "III Premios Aulas de Emprendimiento",
    organization: "Fundación Empresa Familiar de Castilla y León",
    position: "Premio Innovación Tecnológica",
    year: 2025,
    summary: "Por MeCeIoT, que mejora la eficiencia energética de los centros educativos con sensores conectados.",
    image: "",
    url: "https://aulasdeemprendimientocyl.org/premios/"
  },
  {
    title: "Premios de Investigación e Innovación 2024-2025",
    organization: "Junta de Castilla y León",
    position: "Primer premio en Formación Profesional",
    year: 2025,
    summary: "Por Alesia. Era la primera vez que un centro de Ávila ganaba en esta categoría.",
    image: "",
    url: "https://avilared.com/art/83992/este-es-el-premio-para-una-aplicacion-que-traduce-voz-a-lengua-de-signos"
  },
  {
    title: "VIII Premios Educa Abanca, Mejor Docente de España",
    organization: "Educa y Abanca",
    position: "Tercer puesto en Formación Profesional",
    year: 2025,
    summary: "La candidatura empieza con los votos de los alumnos.",
    image: "",
    url: "https://avilared.com/art/82709/un-profesor-de-avila-tercer-clasificado-en-los-goyas-de-la-educacion"
  },
  {
    title: "VIII Concurso de Datos Abiertos",
    organization: "Junta de Castilla y León",
    position: "Primer premio en Recurso Didáctico",
    year: 2024,
    summary: "Por StartUp CyL, que ayuda a crear empresas con inteligencia artificial y datos abiertos.",
    image: "",
    url: "https://datosabiertos.jcyl.es/web/es/concurso-datos-abiertos/premiados-viii-concurso-datos.html"
  },
  {
    title: "VII Concurso de Datos Abiertos",
    organization: "Junta de Castilla y León",
    position: "Primer premio en Productos y Servicios, estudiantes",
    year: 2023,
    summary: "Por Carné Joven, una aplicación con las ofertas para jóvenes de la comunidad.",
    image: "",
    url: "https://datos.gob.es/es/noticias/conoce-los-proyectos-ganadores-del-vii-concurso-de-datos-abiertos-de-castilla-y-leon"
  },
  {
    title: "Premios de Educación de Castilla y León",
    organization: "Consejería de Educación, Junta de Castilla y León",
    position: "Premiado",
    year: 2022,
    summary: "Por Ávila en Tapas, la aplicación para votar en el evento gastronómico de la ciudad.",
    image: "",
    url: "https://comunicacion.jcyl.es/web/jcyl/Comunicacion/es/Plantilla100Detalle/1284877983892/NotaPrensa/1285228858153/Comunicacion"
  },
  {
    title: "I Premios Nacionales a Experiencias Educativas Inspiradoras",
    organization: "Ministerio de Educación (INTEF)",
    position: "Segundo premio en Formación Profesional",
    year: 2022,
    summary: "Por Ávila en Tapas.",
    image: "",
    url: "https://intef.es/experiencias_edu/transformacion-digital-avila-en-tapas-%F0%9F%8F%86/"
  },
  {
    title: "I Premios Transferencia de Conocimiento de la FP",
    organization: "FPEmpresa y Grupo Esprinet",
    position: "Segundo premio",
    year: 2022,
    summary: "Por SmartPlant, un proyecto ligado a los Objetivos de Desarrollo Sostenible.",
    image: "",
    url: "https://fpempresa.net/noticias/el-i-premio-de-transferencia-de-conocimiento-de-la-fp-descubre-brillantes-ideas-para-alcanzar-los-ods/"
  },
  {
    title: "V Concurso de Datos Abiertos",
    organization: "Junta de Castilla y León",
    position: "Segundo premio",
    year: 2021,
    summary: "Por Plagrícola, que avisa de plagas agrícolas.",
    image: "",
    url: "https://avilared.com/archive/57595/premiada-la-aplicacion-plagricola-que-avisa-de-plagas-agrarias-creada-por-un-profesor-de-avila"
  },
  {
    title: "Concurso +Ideas",
    organization: "Indra",
    position: "Segundo premio",
    year: 2015,
    summary: "Por RED, Repositorio Empresarial Distribuido: una idea para reunir el código de la empresa y reutilizarlo entre proyectos.",
    image: "",
    url: ""
  },
  {
    title: "NFC Forum Global Competition 2010",
    organization: "NFC Forum",
    position: "Primer premio en investigación",
    year: 2010,
    summary: "Por PharmaFabula, que lee en voz alta los prospectos de los medicamentos a personas ciegas. Un proyecto de la Universidad Pontificia de Salamanca.",
    image: "",
    url: "https://www.rfidjournal.com/news/rfid-news-roundup-607/82648/"
  }
];
