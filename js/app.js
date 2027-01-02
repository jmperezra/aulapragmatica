(() => {
  "use strict";
  const page = document.body.dataset.page;
  const byId = (id) => document.getElementById(id);

  /* ---------- Helpers ---------- */

  function createElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text) element.textContent = text;
    return element;
  }

  function createLink(url, text, className) {
    const link = createElement("a", className, text);
    link.href = url;
    return link;
  }

  function openInNewTab(link) {
    link.target = "_blank";
    link.rel = "noopener";
    link.append(createElement("span", "visually-hidden", " (se abre en otra pestaña)"));
  }

  function createDate(value) {
    const monthOnly = /^\d{4}-\d{2}$/.test(value);
    const date = new Date(value + (monthOnly ? "-01" : "") + "T12:00:00");
    if (isNaN(date)) return createElement("span", "", value);
    const format = { month: "long", year: "numeric", ...(monthOnly ? {} : { day: "numeric" }) };
    const time = createElement("time", "", date.toLocaleDateString("es-ES", format));
    time.dateTime = value;
    return time;
  }

  const newestFirst = (key) => (a, b) => String(b[key] || "").localeCompare(String(a[key] || ""));
  const isWebUrl = (url) => /^https?:\/\//i.test(url || "");

  /* ---------- Header and footer ---------- */

  // Drawn with CSS from images/logo.svg, so it takes the text color in light and dark mode.
  function createLogo() {
    const logo = createElement("span", "logo");
    logo.setAttribute("aria-hidden", "true");
    return logo;
  }

  function renderLayout() {
    const bar = createElement("div", "site-bar");
    const nav = createElement("nav", "site-nav");
    nav.id = "site-nav";
    nav.setAttribute("aria-label", "Principal");
    SITE.menu.forEach(({ label, url, pages }) => {
      const link = createLink(url, label);
      if (pages.includes(page)) link.setAttribute("aria-current", pages[0] === page ? "page" : "true");
      nav.append(link);
    });

    const toggle = createElement("button", "menu-toggle", "Menú");
    toggle.type = "button";
    toggle.setAttribute("aria-controls", "site-nav");
    const setOpen = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("open", open);
    };
    setOpen(false);
    toggle.onclick = () => setOpen(toggle.getAttribute("aria-expanded") !== "true");
    bar.onkeydown = (event) => {
      if (event.key === "Escape" && nav.classList.contains("open")) {
        setOpen(false);
        toggle.focus();
      }
    };

    const home = createLink("index.html", "", "site-name");
    home.append(createLogo(), createElement("span", "", SITE.name));
    bar.append(home, toggle, nav);
    byId("site-header").append(bar);

    const footer = createElement("div", "panel");
    if (SITE.email) {
      footer.append(createElement("p", "footer-heading", "¿Hablamos?"), createLink(`mailto:${SITE.email}`, SITE.email, "footer-email"));
    }
    const about = createElement("div", "footer-about");
    about.append(createLogo(), createElement("p", "site-name", SITE.name), createElement("p", "", SITE.description));

    const social = createElement("ul", "social-links");
    SITE.social.forEach(({ label, icon, url }) => {
      const link = createLink(url, "");
      const image = createElement("span", "social-icon");
      image.style.setProperty("--icon", `url("${new URL(`images/social/${icon}.svg`, document.baseURI)}")`);
      link.append(image, createElement("span", "visually-hidden", label));
      link.title = label;
      openInNewTab(link);
      const item = createElement("li");
      item.append(link);
      social.append(item);
    });
    const networks = createElement("div");
    networks.append(createElement("p", "footer-heading", "Redes sociales"), social);

    const legal = createElement("p", "footer-legal");
    const license = createLink(SITE.license.url, SITE.license.label);
    openInNewTab(license);
    license.rel = "license noopener";
    legal.append(createLink("privacy.html", "Política de privacidad"), license);

    const columns = createElement("div", "footer-columns");
    columns.append(about, networks);
    footer.append(columns, legal);
    byId("site-footer").append(footer);
  }

  /* ---------- Cards ---------- */

  // "fallback" is the text shown when there is no image. Without it, the card has text only.
  function createMedia(className, src, fallback) {
    if (!src && !fallback) return null;
    const media = createElement("div", className);
    const showFallback = () => (fallback ? media.replaceChildren(createElement("span", "", fallback)) : media.remove());
    if (src) {
      const image = createElement("img");
      image.alt = "";
      image.onerror = showFallback;
      image.src = src;
      media.append(image);
    } else {
      showFallback();
    }
    media.setAttribute("aria-hidden", "true");
    return media;
  }

  function createCard({ url, external, image, fallback, meta, title, summary }) {
    const listItem = createElement("li");
    const link = createLink(url, "", "card");
    const media = createMedia("card-media", image, fallback);
    if (media) link.append(media);

    const content = createElement("div", "card-content");
    const metaLine = createElement("p", "card-meta");
    metaLine.append(...meta.filter(Boolean));
    if (metaLine.childNodes.length) content.append(metaLine);
    content.append(createElement("h3", "", title));
    if (summary) content.append(createElement("p", "card-summary", summary));
    link.append(content);
    if (external) openInNewTab(link);
    listItem.append(link);
    return listItem;
  }

  function renderList(elements) {
    byId("list").replaceChildren(...elements);
    byId("empty-message").hidden = elements.length > 0;
  }

  /* ---------- Filters ---------- */

  // Adds a row of buttons. Each option is { label, value }; an empty value means "no filter".
  function addButtonFilter(name, options, onChange) {
    const group = createElement("div", "filter-group");
    group.setAttribute("role", "group");
    group.setAttribute("aria-label", `Filtrar por ${name.toLowerCase()}`);
    group.append(createElement("span", "filter-name", name));
    options.forEach(({ label, value }) => {
      const button = createElement("button", "chip", label);
      button.type = "button";
      button.setAttribute("aria-pressed", String(!value));
      button.onclick = () => {
        group.querySelectorAll("button").forEach((other) => other.setAttribute("aria-pressed", String(other === button)));
        onChange(value);
      };
      group.append(button);
    });
    byId("filters").append(group);
  }

  // Adds a drop-down list. The years come from the items themselves, most recent first.
  function addYearFilter(years, onChange) {
    const label = createElement("label", "filter-group");
    const select = createElement("select", "filter-select");
    select.append(new Option("Todos", ""));
    [...new Set(years.filter(Boolean))].sort().reverse().forEach((year) => select.append(new Option(year, year)));
    select.onchange = () => onChange(select.value);
    label.append(createElement("span", "filter-name", "Año"), select);
    byId("filters").append(label);
    // Some browsers restore the last choice when going back to the page.
    window.addEventListener("pageshow", () => onChange(select.value));
  }

  /* ---------- Markdown ---------- */

  // Splits a file into its header (between the --- lines) and its Markdown body.
  function parseMarkdownFile(text) {
    const match = text.replace(/^\uFEFF/, "").match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
    if (!match) return null;
    const data = { body: match[2] };
    match[1].split(/\r?\n/).forEach((line) => {
      const field = line.match(/^(\w+)\s*:\s*(.*)$/);
      if (field) data[field[1]] = field[2].trim().replace(/^(["'])(.*)\1$/, "$2");
    });
    return data;
  }

  async function loadMarkdown(path) {
    const response = await fetch(path, { cache: "no-cache" });
    if (!response.ok) throw new Error(`${path}: ${response.status}`);
    const data = parseMarkdownFile(await response.text());
    if (!data || !data.title) throw new Error(`${path}: missing header or title`);
    return data;
  }

  const contentPath = (folder, id) => `content/${folder}/${encodeURIComponent(id)}.md`;

  // A file that fails to load is skipped, so it never breaks the whole list.
  async function loadCollection(folder, ids) {
    const results = await Promise.allSettled(
      ids.map(async (id) => ({ id, ...(await loadMarkdown(contentPath(folder, id))) }))
    );
    results.filter((result) => result.status === "rejected").forEach((result) => console.error(result.reason));
    const items = results.filter((result) => result.status === "fulfilled").map((result) => result.value);
    if (ids.length && !items.length) throw new Error(`No files loaded from content/${folder}`);
    return items;
  }

  function renderArticle(data, { back, meta = [] } = {}) {
    const article = byId("article");
    const header = createElement("header", "article-header panel");
    const intro = createElement("div");
    header.append(intro);
    if (back) intro.append(createLink(back.url, back.label, "back-link"));
    const metaLine = createElement("p", "card-meta");
    metaLine.append(...meta.filter(Boolean));
    if (metaLine.childNodes.length) intro.append(metaLine);
    intro.append(createElement("h1", "", data.title));
    if (data.summary) intro.append(createElement("p", "article-summary", data.summary));
    if (isWebUrl(data.website)) {
      const link = createLink(data.website, "Visitar la web", "button");
      openInNewTab(link);
      intro.append(link);
    }

    const body = createElement("div", "article-body");
    body.innerHTML = marked.parse(data.body);
    article.replaceChildren(header);
    if (data.image) {
      const image = createElement("img", "article-image");
      image.alt = data.imageAlt || "";
      image.onerror = () => image.remove();
      image.src = data.image;
      header.append(image);
    }
    article.append(body);
    document.title = `${data.title} · ${SITE.name}`;
    if (data.summary) document.querySelector('meta[name="description"]').content = data.summary;
  }

  // Same header as the list pages, and one row for each "##" heading: title on the left, text on the right.
  function renderSections(data) {
    const header = createElement("div", "page-header");
    header.append(createElement("h1", "", data.title));
    if (data.summary) header.append(createElement("p", "", data.summary));

    const content = createElement("div");
    content.innerHTML = marked.parse(data.body);
    const sections = createElement("div", "sections");
    let body;
    for (const node of [...content.childNodes]) {
      if (node.nodeName === "H2" || (!body && node.nodeType === Node.ELEMENT_NODE)) {
        const section = createElement("section", "section-row");
        body = createElement("div", "article-body");
        if (node.nodeName === "H2") section.append(node);
        section.append(body);
        sections.append(section);
      }
      if (node.nodeName !== "H2" && body) body.append(node);
    }
    byId("article").replaceChildren(header, sections);
    if (data.summary) document.querySelector('meta[name="description"]').content = data.summary;
  }

  /* ---------- Carousel ---------- */

  const SLIDE_SECONDS = 4;

  function startCarousel(carousel) {
    const slides = [...carousel.querySelectorAll("img")];
    if (slides.length < 2) return;
    let current = 0;
    let playing = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    let timer;

    const controls = createElement("div", "carousel-controls");
    const dots = slides.map((slide, index) => {
      const dot = createElement("button", "carousel-dot");
      dot.type = "button";
      dot.setAttribute("aria-label", `Ver la foto ${index + 1} de ${slides.length}`);
      dot.onclick = () => show(index);
      return dot;
    });
    const toggle = createElement("button", "carousel-toggle");
    toggle.type = "button";
    toggle.onclick = () => setPlaying(!playing);
    controls.append(toggle, ...dots);
    carousel.append(controls);
    carousel.classList.add("ready");

    // Each change restarts the countdown. It waits while the pointer or the focus is on the carousel.
    function schedule() {
      clearTimeout(timer);
      if (!playing) return;
      timer = setTimeout(() => {
        if (document.hidden || carousel.matches(":hover") || carousel.querySelector(":focus-visible")) schedule();
        else show(current + 1);
      }, SLIDE_SECONDS * 1000);
    }

    function show(index) {
      current = (index + slides.length) % slides.length;
      slides.forEach((slide, position) => slide.classList.toggle("current", position === current));
      dots.forEach((dot, position) => dot.setAttribute("aria-current", String(position === current)));
      schedule();
    }

    function setPlaying(value) {
      playing = value;
      toggle.classList.toggle("paused", !playing);
      toggle.setAttribute("aria-label", playing ? "Parar el carrusel" : "Reanudar el carrusel");
      schedule();
    }

    // Swipe on touch screens.
    let startX = null;
    carousel.addEventListener("touchstart", (event) => { startX = event.touches[0].clientX; }, { passive: true });
    carousel.addEventListener("touchend", (event) => {
      const distance = event.changedTouches[0].clientX - startX;
      if (Math.abs(distance) > 40) show(current + (distance < 0 ? 1 : -1));
    });

    setPlaying(playing);
    show(0);
  }

  /* ---------- Pages ---------- */

  const HOME_POSTS = 6;

  // "limit" shows only the most recent ones. Without it, all of them.
  async function renderPosts(limit) {
    const posts = (await loadCollection("posts", POSTS)).sort(newestFirst("date"));
    renderList(posts.slice(0, limit).map((post) => createCard({
      ...post,
      url: `post.html?id=${encodeURIComponent(post.id)}`,
      meta: [post.date && createDate(post.date)]
    })));
  }

  async function renderProjects() {
    const projects = (await loadCollection("projects", PROJECTS)).sort(newestFirst("year"));
    renderList(projects.map((project) => createCard({
      ...project,
      url: `project.html?id=${encodeURIComponent(project.id)}`,
      meta: [project.year && createElement("span", "", project.year)]
    })));
  }

  async function renderDetail(folder, ids, back, createMeta) {
    const id = new URLSearchParams(location.search).get("id");
    if (!ids.includes(id)) {
      const message = createElement("p", "empty-message", "Esta página no existe. ");
      message.append(createLink(back.url, back.label));
      byId("article").replaceChildren(message);
      return;
    }
    const data = await loadMarkdown(contentPath(folder, id));
    renderArticle(data, { back, meta: createMeta(data) });
  }

  // Item of the lists grouped by year: awards and talks.
  function createYearItem(data) {
    const item = createElement("li", "award");
    const content = createElement("div");
    if (data.label) {
      const label = createElement("p", "award-position");
      label.append(data.label);
      content.append(label);
    }
    content.append(createElement("h3", "", data.title));
    if (data.detail) content.append(createElement("p", "award-organization", data.detail));
    if (data.summary) content.append(createElement("p", "award-summary", data.summary));
    if (data.url) {
      const link = createLink(data.url, data.urlLabel || "Más información", "text-link");
      if (isWebUrl(data.url)) openInNewTab(link);
      content.append(link);
    }
    item.append(content);
    const media = createMedia("award-media", data.image);
    if (media) {
      if (data.imageAlt) {
        media.removeAttribute("aria-hidden");
        media.querySelector("img").alt = data.imageAlt;
      }
      item.append(media);
    }
    return item;
  }

  // Each item needs "year" (text). The order of the items is kept.
  function renderByYear(items) {
    const showYear = (selected) => {
      const visible = items.filter((item) => !selected || item.year === selected);
      const years = [...new Set(visible.map((item) => item.year))];
      renderList(years.map((year) => {
        const group = createElement("li", "award-year");
        const list = createElement("ul");
        list.append(...visible.filter((item) => item.year === year).map(createYearItem));
        group.append(createElement("h2", "", year), list);
        return group;
      }));
    };

    addYearFilter(items.map((item) => item.year), showYear);
    showYear("");
  }

  function renderAwards() {
    renderByYear(AWARDS
      .map((award) => ({
        ...award,
        label: award.position,
        detail: award.organization,
        year: String(award.year || "")
      }))
      .sort(newestFirst("year")));
  }

  function renderTalks() {
    renderByYear(TALKS
      .map((talk) => ({
        ...talk,
        label: talk.date && createDate(talk.date),
        detail: [talk.event, talk.place].filter(Boolean).join(" · "),
        year: (talk.date || "").slice(0, 4)
      }))
      .sort(newestFirst("date")));
  }

  // "label" is the button text, "value" the scope used in news.js
  const SCOPES = [
    { label: "Todas", value: "" },
    { label: "Locales", value: "local" },
    { label: "Regionales", value: "regional" },
    { label: "Nacionales", value: "national" },
    { label: "Internacionales", value: "international" }
  ];

  function renderPress() {
    const news = NEWS
      .filter((item) => item && item.title && isWebUrl(item.url))
      .map((item) => ({
        ...item,
        source: item.source || new URL(item.url).hostname.replace(/^www\./, ""),
        scope: (item.scope || "").trim().toLowerCase(),
        year: (item.date || "").slice(0, 4)
      }))
      .sort(newestFirst("date"));

    const selected = { scope: "", year: "" };
    const show = (changes) => {
      Object.assign(selected, changes);
      renderList(news
        .filter((item) => !selected.scope || item.scope === selected.scope)
        .filter((item) => !selected.year || item.year === selected.year)
        .map((item) => createCard({
          ...item,
          external: true,
          fallback: item.source,
          meta: [createElement("strong", "", item.source), item.date && createDate(item.date)]
        })));
    };

    addButtonFilter("Ámbito", SCOPES, (scope) => show({ scope }));
    addYearFilter(news.map((item) => item.year), (year) => show({ year }));
    show({});
  }

  const PAGES = {
    home: () => {
      startCarousel(byId("carousel"));
      return renderPosts(HOME_POSTS);
    },
    posts: () => renderPosts(),
    projects: renderProjects,
    awards: renderAwards,
    talks: renderTalks,
    press: renderPress,
    about: async () => renderSections(await loadMarkdown("content/about.md")),
    privacy: async () => renderArticle(await loadMarkdown("content/privacy.md")),
    post: () => renderDetail("posts", POSTS, { label: "Publicaciones", url: "posts.html" },
      (post) => [post.date && createDate(post.date)]),
    project: () => renderDetail("projects", PROJECTS, { label: "Proyectos", url: "projects.html" },
      (project) => [project.year && createElement("span", "", project.year)])
  };

  async function start() {
    renderLayout();
    try {
      await PAGES[page]();
    } catch (error) {
      console.error(error);
      const text = location.protocol === "file:"
        ? "Los ficheros Markdown solo se cargan desde un servidor web. Mira cómo verlo en tu ordenador en README.md."
        : "No se ha podido cargar el contenido. Vuelve a intentarlo en unos minutos.";
      byId("main").append(createElement("p", "empty-message", text));
    }
  }
  start();
})();
