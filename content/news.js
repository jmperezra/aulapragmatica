/*
  PRESS. Links to news published on other sites.

  Copy a { ... } block, paste it and change the values:
    title    Headline                           (required)
    url      Full address, including https://   (required)
    source   Newspaper or website name          (required)
    scope    "local", "regional", "national" or "international"
             (sets the filter it appears under; without it, only under "Todas")
    date     "2026-12-26", or "2026-12" if you do not know the day (optional)
    summary  One or two sentences               (optional)
    image    Path: "images/press/photo.jpg"     (optional)

  Order does not matter: the most recent item is always shown first.
  If a text contains double quotes, use « » or write \"
*/
const NEWS = [
  {
    title: "Podcast: Más de Uno Ávila, 28 de diciembre",
    url: "https://www.ondaceroavila.es/PodcastAvila?c=xc947qi&p=avilaonda",
    source: "Onda Cero Ávila",
    scope: "local",
    date: "2026-12-28",
    summary: "Mi paso por el programa de radio Más de Uno Ávila. Dura 32 minutos."
  },
  {
    title: "Un profesor nacido en Plasencia, entre los 50 candidatos al mejor docente del mundo",
    url: "https://www.hoy.es/plasencia/profesor-nacido-plasencia-candidatos-mejor-docente-mundo-20261228075543-nt.html",
    source: "HOY, Diario de Extremadura",
    scope: "regional",
    date: "2026-12-28",
    summary: "Mi candidatura, contada desde mi ciudad natal."
  },
  {
    title: "Dos profesores de FP españoles se colocan entre los finalistas de los Premios de Educación Global 2027",
    url: "https://www.elmundo.es/espana/2026/12/19/6b26647afc6c8301228b45b5.html",
    source: "El Mundo",
    scope: "national",
    date: "2026-12-19",
    summary: "Los dos finalistas españoles, uno de Ávila y otra de Málaga."
  },
  {
    title: "Un profesor de Castilla y León aspira a convertirse en el mejor docente del mundo…",
    url: "https://www.lavozdemedinadigital.com/2026/12/un-profesor-de-castilla-y-leon-aspira-a-convertirse-en-el-mejor-docente-del-mundo-y-ganar-un-millon-de-dolares/",
    source: "La Voz de Medina",
    scope: "regional",
    date: "2026-12-19",
    summary: "La selección entre los 50 finalistas del Global Teacher Prize 2027."
  },
  {
    title: "Top 50 shortlist announced for $1 million GEMS Education Global Teacher Prize 2027",
    url: "https://finance.yahoo.com/small-business/articles/top-50-shortlist-announced-1-130000061.html",
    source: "Yahoo Finance",
    scope: "international",
    date: "2026-12-08",
    summary: "Press release with the 50 finalists, including two teachers from Spain."
  },
  {
    title: "Los dos docentes españoles nominados al «Nobel de la Educación» 2027",
    url: "https://www.elespanol.com/observatorio-educacion/20261224/jose-perez-patry-santos-docentes-espanoles-nominados-nobel-educacion-premio-millon-dolares/1003744505300_0.html",
    source: "El Español",
    scope: "national",
    date: "2026-12-24",
    summary: "Los perfiles de los dos finalistas españoles, uno de Ávila y otra de Málaga."
  },
  {
    title: "Un profesor de FP de Ávila, finalista español del Global Teacher Prize 2027",
    url: "https://www.magisnet.com/2026/12/un-profesor-de-fp-de-avila-finalista-espanol-del-global-teacher-prize-2027/",
    source: "Magisnet",
    scope: "national",
    date: "2026-12-21",
    summary: "La revista educativa cuenta la candidatura al premio internacional."
  },
  {
    title: "Dos docentes españoles de Formación Profesional alcanzan la final…",
    url: "https://www.nuevaradio.org/2026/12/21/dos-docentes-espanoles-de-formacion-profesional-alcanzan-la-final-de-los-premios-de-educacion-global-2027/",
    source: "Nuevaradio",
    scope: "national",
    date: "2026-12-21",
    summary: "La FP española, representada en el Global Teacher Prize."
  },
  {
    title: "De ingeniero en cinco países a finalista del Global Teacher Prize",
    url: "https://sorianoticias.com/noticia/2026-12-20-de-ingeniero-en-cinco-paises-a-finalista-del-global-teacher-prize-140171",
    source: "SoriaNoticias",
    scope: "regional",
    date: "2026-12-20",
    summary: "Un repaso al camino desde la empresa hasta el aula."
  },
  {
    title: "Qué es lo que enseña el profesor de Ávila…",
    url: "https://www.eldebate.com/espana/castilla-y-leon/20261220/ensena-profesor-avila-esta-entre-50-mejores-docentes-mundo_493611.html",
    source: "El Debate",
    scope: "national",
    date: "2026-12-20",
    summary: "Cómo son las clases y los proyectos que hay detrás de la candidatura."
  },
  {
    title: "José María Pérez Ramos entre los 50 mejores docentes del mundo",
    url: "https://www.tribunaavila.com/noticias/471053/jose-maria-perez-ramos-entre-los-50-mejores-docentes-del-mundo",
    source: "Tribuna de Ávila",
    scope: "local",
    date: "2026-12-19",
    summary: "Los proyectos que ayudan a personas con discapacidad, en el centro de la noticia."
  },
  {
    title: "José María, el aspirante español a mejor profesor del mundo…",
    url: "https://www.elespanol.com/castilla-y-leon/region/avila/20261219/jose-maria-aspirante-espanol-mejor-profesor-mundo-ganar-eur-da-clases-informatica-avila/1003744500893_0.html",
    source: "El Español, Castilla y León",
    scope: "regional",
    date: "2026-12-19",
    summary: "De las clases de Informática en Ávila al Global Teacher Prize."
  },
  {
    title: "Un profesor de Ávila opta al Global Teacher Prize 2027",
    url: "https://ahoraleon.com/un-profesor-de-avila-opta-al-global-teacher-prize-2027/",
    source: "Ahora León",
    scope: "regional",
    date: "2026-12-19",
    summary: "La candidatura y los proyectos de tecnología accesible."
  },
  {
    title: "La innovación educativa de Castilla y León llega a la final…",
    url: "https://www.desdesoria.es/noticias/innovacion-educativa-castilla-leon-llega-final-premio-mundial-ensenanza/20261219110742945962.html",
    source: "Desde Soria",
    scope: "regional",
    date: "2026-12-19",
    summary: "El profesorado de la comunidad, en el premio mundial de la enseñanza."
  },
  {
    title: "Un profesor de Ávila se cuela entre los 50 mejores del mundo…",
    url: "https://hoydiario.es/noticias/castilla-y-leon/educacion/profesor-avila-finalista-global-teacher-prize-2027.html",
    source: "Hoy Diario",
    scope: "regional",
    date: "2026-12-19",
    summary: "Las gafas para comunicarse con la mirada, protagonistas."
  },
  {
    title: "Un profesor abulense entre los 50 mejores del mundo…",
    url: "https://www.cope.es/emisoras/castilla-y-leon/avila-provincia/avila/noticias/profesor-abulense-50-mejores-mundo-opta-global-teacher-prieze-20261210_3491472.html",
    source: "COPE Ávila",
    scope: "local",
    date: "2026-12-10",
    summary: "Entrevista en la radio sobre la forma de trabajar en clase."
  },
  {
    title: "Un profesor de Ávila, entre los 50 mejores docentes del mundo",
    url: "https://avilared.com/art/96230/profesor-avila-global-teacher-prize-2027",
    source: "Avilared",
    scope: "local",
    date: "2026-12-08",
    summary: "La noticia, el día en que se conoció la lista de finalistas."
  },
  {
    title: "National Teacher Prize Spain 2026",
    url: "https://globalteacherprize.org/news/global-teacher-prize/national-teacher-prize/2481/2481-National-Teacher-Prize-Spain-",
    source: "Global Teacher Prize",
    scope: "international",
    date: "2026-10-23",
    summary: "Meet the six teachers who won the Spanish edition."
  },
  {
    title: "Amazon y AWS forman a 280.000 estudiantes en España…",
    url: "https://www.rrhhdigital.com/secciones/formacion/803996/amazon-y-aws-forman-a-280-000-estudiantes-en-espana-para-frenar-la-escasez-de-talento-digital-y-en-ia/",
    source: "RRHH Digital",
    scope: "national",
    date: "2026-10-20",
    summary: "Incluye a los docentes premiados en los National Teacher Prize España."
  },
  {
    title: "Un profesor del Alonso de Madrigal, premiado en los National Teacher Prize España",
    url: "https://www.tribunaavila.com/noticias/462702/un-profesor-del-alonso-de-madrigal-premiado-en-los-national-teacher-prize-espana",
    source: "Tribuna de Ávila",
    scope: "local",
    date: "2026-10-15",
    summary: "El premio al mejor docente de FP llega a Ávila."
  },
  {
    title: "Un profesor del Alonso de Madrigal, elegido mejor docente de FP…",
    url: "https://avilared.com/art/95024/profesor-alonso-madrigal-premiado-proyecto-innovador-inteligencia-artificial-fp",
    source: "Avilared",
    scope: "local",
    date: "2026-10-15",
    summary: "EyeSense, el proyecto que hay detrás del premio."
  },
  {
    title: "Más de 280.000 estudiantes formados en competencias digitales…",
    url: "https://elcandelerotecnologico.com/2026/10/15/mas-de-280-000-estudiantes-formados-en-competencias-digitales-y-seis-docentes-reconocidos-a-traves-del-compromiso-de-amazon-por-la-educacion-tecnologica-en-espana/",
    source: "El Candelero Tecnológico",
    scope: "national",
    date: "2026-10-15",
    summary: "Crónica del acto en el que se entregaron los National Teacher Prize."
  },
  {
    title: "Así son las gafas con inteligencia artificial que leen emociones…",
    url: "https://www.cope.es/emisoras/castilla-y-leon/noticias/asi-son-gafas-inteligencia-artificial-leen-emociones-movimiento-ocular-traves-parametros-biometricos-capaces-detectar-emocion-usuario-20261003_3448509.html",
    source: "COPE Castilla y León",
    scope: "regional",
    date: "2026-10-03",
    summary: "Entrevista sobre EyeSense en las jornadas FP Talks de Valladolid."
  },
  {
    title: "Proyecto Alesia: IA que traduce a lengua de signos…",
    url: "https://www.educaciontrespuntocero.com/experiencias/alesia-proyecto-de-ia-para-lengua-de-signos/",
    source: "Educación 3.0",
    scope: "national",
    date: "2026-09-15",
    summary: "La historia de Alesia, contada en primera persona."
  },
  {
    title: "Un proyecto de FP crea Alesia, una IA que impulsa la inclusión…",
    url: "https://www.moncloa.com/2026/09/14/inclusion-fp-alesia-lengua-signos-3431345",
    source: "Moncloa.com",
    scope: "national",
    date: "2026-09-14",
    summary: "Cómo funciona el asistente, paso a paso."
  },
  {
    title: "Empresa Familiar reconoce la capacidad transformadora de la FP",
    url: "https://www.eldiadevalladolid.com/noticia/z3d698e09-06db-498a-94de955a7fbfd769/202606/empresa-familiar-reconoce-la-capacidad-transformadora-de-la-fp",
    source: "El Día de Valladolid",
    scope: "regional",
    date: "2026-06-30",
    summary: "EyeSense gana en la categoría de Impacto Social."
  },
  {
    title: "Fundación Empresa Familiar Castilla y León reconoce la capacidad transformadora…",
    url: "https://leonsurdigital.com/art/31453/fundacion-empresa-familiar-castilla-y-leon-reconoce-la-capacidad-transformadora-de-la-formacion-profesional-en-los-premios-aulas-de-emprendimiento-2026",
    source: "León Sur Digital",
    scope: "regional",
    date: "2026-06-30",
    summary: "Los ganadores de los Premios Aulas de Emprendimiento, con EyeSense entre ellos."
  },
  {
    title: "Dos docentes reciben premios nacionales de experiencias educativas en competencia digital",
    url: "https://avilared.com/art/90308/premios-nacionales-experiencias-educativas-competencia-digital-docentes-avila",
    source: "Avilared",
    scope: "local",
    date: "2026-03-03",
    summary: "Alesia, premiada por el Ministerio de Educación."
  },
  {
    title: "Estos son los Premios de Educación que han llegado a la provincia…",
    url: "https://avilared.com/art/88775/premios-educacion-avila-excelencia-innovacion-2024-2025",
    source: "Avilared",
    scope: "local",
    date: "2025-12-15",
    summary: "Los abulenses reconocidos en la gala de la Consejería de Educación."
  },
  {
    title: "SIMO Educación 2025 entregó los premios a las once experiencias docentes más innovadoras",
    url: "https://www.interempresas.net/Tecnologia-aulas/613184-SIMO-Educacion-2025-entrego-los-premios-a-las-once-experiencias-docentes-mas-innovadoras.html",
    source: "Interempresas",
    scope: "national",
    date: "2025-10",
    summary: "Alesia, mejor proyecto TIC de educación inclusiva."
  },
  {
    title: "SIMO Educación 2025 premia las once experiencias docentes más innovadoras",
    url: "https://www.educaciontrespuntocero.com/noticias/experiencias-docentes-ganadoras-simo-2025/",
    source: "Educación 3.0",
    scope: "national",
    date: "2025-10",
    summary: "Los once proyectos ganadores, uno a uno."
  },
  {
    title: "Premio para una aplicación que traduce voz a lengua de signos",
    url: "https://avilared.com/art/83992/este-es-el-premio-para-una-aplicacion-que-traduce-voz-a-lengua-de-signos",
    source: "Avilared",
    scope: "local",
    date: "2025-05-15",
    summary: "El primer premio autonómico para Alesia."
  },
  {
    title: "El Alonso de Madrigal, premiado en el Concurso de Investigación de Castilla y León",
    url: "https://www.tribunaavila.com/noticias/404983/el-alonso-de-madrigal-premiado-en-el-concurso-de-investigacion-de-castilla-y-leon",
    source: "Tribuna de Ávila",
    scope: "local",
    date: "2025-05-15",
    summary: "Alesia gana en la categoría de Formación Profesional."
  },
  {
    title: "González: «Tenemos que creernos que aquí se imparte la mejor educación»",
    url: "https://www.lagacetadesalamanca.es/salamanca/gonzalez-creernos-imparte-mejor-educacion-20250514175902-nt.html",
    source: "La Gaceta de Salamanca",
    scope: "regional",
    date: "2025-05-14",
    summary: "La entrega de los Premios de Investigación e Innovación, con Alesia entre los ganadores."
  },
  {
    title: "José María Pérez Ramos: «Los alumnos son la parte más importante de nuestro trabajo»",
    url: "https://avuelapluma.es/jose-maria-perez-ramos-los-alumnos-son-la-parte-mas-importante-de-nuestro-trabajo/",
    source: "Avuelapluma",
    scope: "regional",
    date: "2025-03-24",
    summary: "Entrevista en un medio extremeño tras los premios Educa Abanca."
  },
  {
    title: "Un profesor de Ávila, tercer clasificado en los goyas de la educación",
    url: "https://avilared.com/art/82709/un-profesor-de-avila-tercer-clasificado-en-los-goyas-de-la-educacion",
    source: "Avilared",
    scope: "local",
    date: "2025-03-17",
    summary: "Tercer puesto en los premios Educa Abanca."
  },
  {
    title: "José María Pérez, finalista a Mejor Docente de España 2025…",
    url: "https://fpempresa.net/noticias/jose-maria-perez-ramos-finalista-a-mejor-docente-de-espana-2025-se-necesita-la-empatia-en-las-aulas/",
    source: "FPEmpresa",
    scope: "national",
    date: "2025-01-24",
    summary: "Entrevista sobre la empatía en el aula."
  },
  {
    title: "Proyectos ganadores de los concursos de datos de Euskadi y Castilla y León",
    url: "https://datos.gob.es/es/noticias/proyectos-ganadores-de-los-concursos-de-datos-de-euskadi-y-castilla-y-leon",
    source: "datos.gob.es",
    scope: "national",
    date: "2025-01-14",
    summary: "StartUp CyL, primer premio en la categoría de Recurso Didáctico."
  },
  {
    title: "José María Pérez Ramos, finalista en los Premios a Mejor Docente de España",
    url: "https://www.tribunaavila.com/noticias/388569/jose-maria-perez-ramos-finalista-en-los-premios-a-mejor-docente-de-espana",
    source: "Tribuna de Ávila",
    scope: "local",
    date: "2024-12-16",
    summary: "Entre los diez finalistas de Formación Profesional."
  },
  {
    title: "Un profesor de Ávila, finalista a mejor docente",
    url: "https://avilared.com/art/80916/un-profesor-de-avila-finalista-y-aspirante-a-mejor-docente",
    source: "Avilared",
    scope: "local",
    date: "2024-12-16",
    summary: "Una candidatura que nació de los propios alumnos."
  },
  {
    title: "Dos abulenses más, nominados a los Premios Educa Abanca",
    url: "https://www.tribunaavila.com/noticias/381487/otros-abulenses-nominados-a-los-premios-educa-abanca",
    source: "Tribuna de Ávila",
    scope: "local",
    date: "2024-10-07",
    summary: "La nominación y los proyectos hechos en el aula."
  },
  {
    title: "El IES Alonso de Madrigal impulsa la accesibilidad digital para personas mayores…",
    url: "https://fpempresa.net/noticias/el-ies-alonso-de-madrigal-impulsa-la-accesibilidad-digital-para-personas-mayores-con-el-proyecto-rememora/",
    source: "FPEmpresa",
    scope: "national",
    date: "2024-08-14",
    summary: "Las tres fases de Rememora y sus resultados."
  },
  {
    title: "«Rememora», una aplicación para ayudar a los enfermos de Alzheimer",
    url: "https://avilared.com/art/77293/rememora-una-aplicacion-para-ayudar-a-los-enfermos-de-alzheimer",
    source: "Avilared",
    scope: "local",
    date: "2024-06-19",
    summary: "El proyecto de los alumnos para las terapias con recuerdos."
  },
  {
    title: "Conoce los proyectos ganadores del VII concurso de datos abiertos de Castilla y León",
    url: "https://datos.gob.es/es/noticias/conoce-los-proyectos-ganadores-del-vii-concurso-de-datos-abiertos-de-castilla-y-leon",
    source: "datos.gob.es",
    scope: "national",
    date: "2024-02-15",
    summary: "La aplicación del Carné Joven, premiada en la categoría de estudiantes."
  },
  {
    title: "La aplicación móvil que ayuda a localizar mascotas perdidas en Ávila",
    url: "https://avilared.com/archive/69346/la-aplicacion-movil-que-ayuda-a-localizar-mascotas-perdidas-en-avila",
    source: "Avilared",
    scope: "local",
    date: "2023-05-04",
    summary: "La aplicación de los alumnos para la protectora Huellas."
  },
  {
    title: "El Ministerio de Educación premia 20 experiencias educativas…",
    url: "https://www.educacionfpydeportes.gob.es/prensa/actualidad/2022/12/20221221-premiosexperienciasinspiradoras.html",
    source: "Ministerio de Educación",
    scope: "national",
    date: "2022-12-21",
    summary: "Ávila en Tapas, entre los proyectos premiados."
  },
  {
    title: "La Junta entrega los Premios de Educación 2022…",
    url: "https://comunicacion.jcyl.es/web/jcyl/Comunicacion/es/Plantilla100Detalle/1284877983892/NotaPrensa/1285228858153/Comunicacion",
    source: "Junta de Castilla y León",
    scope: "regional",
    date: "2022-12-20",
    summary: "Reconocimiento al instituto por el premio nacional de Ávila en Tapas."
  },
  {
    title: "Ávila en Tapas contará con 33 propuestas elaboradas por diferentes establecimientos hosteleros",
    url: "https://www.tribunaavila.com/noticias/152574/avila-en-tapas-contara-con-33-propuestas-elaboradas-por-diferentes-establecimientos-hosteleros",
    source: "Tribuna de Ávila",
    scope: "local",
    date: "2022-06-08",
    summary: "La aplicación de los alumnos servirá para votar la mejor tapa."
  },
  {
    title: "El I Premio de Transferencia de Conocimiento de la FP descubre brillantes ideas…",
    url: "https://fpempresa.net/noticias/el-i-premio-de-transferencia-de-conocimiento-de-la-fp-descubre-brillantes-ideas-para-alcanzar-los-ods/",
    source: "FPEmpresa",
    scope: "national",
    date: "2022-05-25",
    summary: "SmartPlant consigue el segundo puesto."
  },
  {
    title: "Los abulenses votarán la mejor tapa a través de un aplicación…",
    url: "https://www.cope.es/emisoras/castilla-y-leon/avila-provincia/noticias/los-abulenses-votaran-mejor-tapa-traves-aplicacion-desarrollada-por-alumnos-del-alonso-madrigal-20220525_2103519",
    source: "COPE Ávila",
    scope: "local",
    date: "2022-05-25",
    summary: "La presentación de la aplicación Ávila en Tapas."
  },
  {
    title: "«Ávila en tapas» cuenta con una aplicación creada por alumnos del Alonso de Madrigal…",
    url: "https://avilared.com/art/62414/avila-en-tapas-cuenta-con-una-aplicacion-creada-por-alumnos-del-alonso-de-madrigal-para-la-votacion-popular",
    source: "Avilared",
    scope: "local",
    date: "2022-05-25",
    summary: "El concurso estrena votación desde el móvil."
  },
  {
    title: "Ávila en Tapas prepara su regreso con novedades",
    url: "https://www.diariodeavila.es/Noticia/ZCA713DB9-E728-E150-E1EB591E927170A4/202205/Avila-en-Tapas-prepara-su-regreso-con-novedades",
    source: "Diario de Ávila",
    scope: "local",
    date: "2022-05",
    summary: "La nueva aplicación, entre las novedades del concurso."
  },
  {
    title: "Azote a las enfermedades de la tierra",
    url: "https://www.diariodecastillayleon.es/innovadores/211027/14562/azote-enfermedades-tierra.html",
    source: "Diario de Castilla y León",
    scope: "regional",
    date: "2021-10-27",
    summary: "Plagrícola avisa al agricultor en el móvil cuando se detecta una plaga."
  },
  {
    title: "Premiada la aplicación «Plagrícola», que avisa de plagas agrarias…",
    url: "https://avilared.com/archive/57595/premiada-la-aplicacion-plagricola-que-avisa-de-plagas-agrarias-creada-por-un-profesor-de-avila",
    source: "Avilared",
    scope: "local",
    date: "2021-10-07",
    summary: "Segundo premio en el concurso de Datos Abiertos de Castilla y León."
  }
];
