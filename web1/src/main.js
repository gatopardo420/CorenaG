const header = document.querySelector("[data-header]");
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".site-nav");
const routeLinks = [...document.querySelectorAll("[data-route]")];
const navLinks = [...document.querySelectorAll(".site-nav [data-route]")];
const views = [...document.querySelectorAll("[data-view]")];

const routeNames = new Set(views.map((view) => view.dataset.view));

function setRoute(routeName, shouldPush = true) {
  const route = routeNames.has(routeName) ? routeName : "landing";

  views.forEach((view) => {
    view.classList.toggle("is-active", view.dataset.view === route);
  });

  navLinks.forEach((link) => {
    link.classList.toggle("is-active", link.dataset.route === route);
  });

  nav.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");

  if (!shouldPush && window.location.hash && window.location.hash !== `#${route}`) {
    history.replaceState({ route }, "", `#${route}`);
  }

  if (shouldPush && window.location.hash !== `#${route}`) {
    history.pushState({ route }, "", `#${route}`);
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

routeLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const route = link.dataset.route;
    if (!route) return;
    event.preventDefault();
    setRoute(route);
  });
});

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

window.addEventListener("popstate", () => {
  setRoute(window.location.hash.replace("#", ""), false);
});

setRoute(window.location.hash.replace("#", ""), false);

const filterButtons = [...document.querySelectorAll("[data-filter]")];
const solutionCards = [...document.querySelectorAll("[data-category]")];

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.toggle("is-active", item === button));
    solutionCards.forEach((card) => {
      card.classList.toggle("is-hidden", filter !== "all" && card.dataset.category !== filter);
    });
  });
});

const diagnosticCopy = {
  entrada:
    "Ruta sugerida: Diagnostico de Estructura Empresarial 360. Primero conviene leer el caso, priorizar riesgos y decidir si procede implementacion.",
  contratos:
    "Ruta sugerida: Blindaje Contractual Comercial. El frente visible esta en contratos, anexos, soportes y reglas de cierre.",
  datos:
    "Ruta sugerida: Privacidad y Cumplimiento Preventivo. La prioridad es reducir exposicion, regularizar lo proporcional y alinear la practica con lo exigible.",
  corporativo:
    "Ruta sugerida: Proveedor Corporativo Ready. El objetivo es fortalecer la preparacion frente a onboarding, compliance y filtros de comprador.",
  legal:
    "Ruta sugerida: Unidad juridica selectiva. El asunto debe pasar filtro de valor economico, capacidad tecnica y conveniencia estrategica.",
};

const diagnostic = document.querySelector("[data-diagnostic]");
const diagnosticResult = document.querySelector("[data-diagnostic-result] p");

if (diagnostic && diagnosticResult) {
  diagnostic.addEventListener("click", (event) => {
    const button = event.target.closest("[data-answer]");
    if (!button) return;

    diagnostic.querySelectorAll("[data-answer]").forEach((item) => {
      item.classList.toggle("is-selected", item === button);
    });

    diagnosticResult.textContent = diagnosticCopy[button.dataset.answer];
  });
}

const intake = document.querySelector("[data-intake]");
const intakeOutput = document.querySelector("[data-intake-output]");
const whatsappLink = document.querySelector("[data-whatsapp-link]");

if (intake && intakeOutput && whatsappLink) {
  intake.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(intake);
    const need = data.get("need");
    const urgency = data.get("urgency");
    const summary = String(data.get("summary") || "").trim();
    const fallback = "Quiero orientar mi caso y definir la ruta correcta dentro de Corena G.";
    const message = [
      "Hola, Corena G.",
      `Necesidad: ${need}.`,
      `Urgencia: ${urgency}.`,
      `Resumen: ${summary || fallback}`,
    ].join("\\n");

    intakeOutput.textContent = message;
    whatsappLink.href = `https://wa.me/573054685862?text=${encodeURIComponent(message)}`;
  });
}

const videoCarousel = document.querySelector("[data-video-carousel]");

if (videoCarousel) {
  const videos = [...videoCarousel.querySelectorAll("video")];
  const status = videoCarousel.querySelector("[data-video-status]");
  const prev = videoCarousel.querySelector("[data-video-prev]");
  const next = videoCarousel.querySelector("[data-video-next]");
  let activeVideo = 0;

  const setActiveVideo = (index) => {
    videos[activeVideo].pause();
    videos[activeVideo].classList.remove("is-active");
    activeVideo = (index + videos.length) % videos.length;
    videos[activeVideo].classList.add("is-active");
    status.textContent = `${activeVideo + 1} / ${videos.length}`;
  };

  prev.addEventListener("click", () => setActiveVideo(activeVideo - 1));
  next.addEventListener("click", () => setActiveVideo(activeVideo + 1));
}
