/* =====================================================================
   CONFIGURACIÓN DEL PORTAFOLIO — KIO EDITOR PRO
   Solo edita los bloques de abajo para actualizar tus videos y LinkedIn.
   ===================================================================== */

// 1) URL oficial de LinkedIn:
const LINKEDIN_URL = "https://www.linkedin.com/in/kio-kios-corpp-072461403";

// 2) Videos del portafolio (YouTube Oculto/Público o MP4 local en ./assets/).
//    En youtubeId puedes pegar solo el ID ("dQw4w9WgXcQ") o el link completo:
//    - https://youtu.be/XXXXXXXXXXX
//    - https://www.youtube.com/watch?v=XXXXXXXXXXX
//    - https://www.youtube.com/shorts/XXXXXXXXXXX
const VIDEOS_PORTAFOLIO = [
  {
    slot: "VIDEO #01",
    youtubeId: "https://youtube.com/shorts/y7s6YJIdJnE?feature=share",
    categoria: "shorts-reels",
    categoriaLabel: "Shorts & Reels",
    formato: "9:16 SHORT",
    titulo: "Short Viral — Ritmo y Retención Bilingüe",
    resultado: "+4M vistas — Edición bilingüe para creador de +1M subs",
  },
  {
    slot: "VIDEO #02",
    youtubeId: "https://youtube.com/shorts/SZ_vZgY1uLo?feature=share",
    categoria: "shorts-reels",
    categoriaLabel: "Shorts & Reels",
    formato: "9:16 REEL",
    titulo: "Reel de Marca Personal — Gancho en 3s",
    resultado: "Alta retención — Cortes ágiles, zooms dinámicos y SFX limpios",
  },
  {
    slot: "VIDEO #03",
    youtubeId: "https://youtu.be/udlDIKyIjGo",
    categoria: "youtube-gaming",
    categoriaLabel: "YouTube & Gaming",
    formato: "16:9 YOUTUBE",
    titulo: "Gameplay Cómico — Storytelling y Comedia Visual",
    resultado: "Edición 16:9 — Memes medidos, B-roll y subtítulos seguros sobre HUD",
  },
  {
    slot: "VIDEO #04",
    youtubeId: "https://youtu.be/JknOK5D_d7s",
    categoria: "youtube-gaming",
    categoriaLabel: "YouTube & Gaming",
    formato: "16:9 YOUTUBE",
    titulo: "Video Largo YouTube — Ritmo y Diseño Sonoro",
    resultado: "Edición integral — Estructura de retención de principio a fin",
  },
  {
    slot: "VIDEO #05",
    youtubeId: "",
    localVideo: "./assets/kio_portfolio_mg_showcase_60fps.mp4",
    poster: "./assets/mg_showcase_poster.jpg",
    categoria: "ia-motion",
    categoriaLabel: "IA & Motion Graphics",
    formato: "60 FPS MG",
    titulo: "Motion Graphics Showcase — HTML/CSS + GSAP",
    resultado: "Animación 60 FPS CFR — Tarjetas UI flotantes, métricas y SFX UI/tech",
  },
  {
    slot: "VIDEO #06",
    youtubeId: "https://youtu.be/4CQ5452j27A",
    categoria: "ia-motion",
    categoriaLabel: "IA & Motion Graphics",
    formato: "FLUJO IA",
    titulo: "Pipeline Híbrido — Pre-corte Acelerado con IA",
    resultado: "Flujo híbrido — De material crudo a master final sin tiempos muertos",
  },
];

/* =====================================================================
   LÓGICA DE LA INTERFAZ (no necesitas tocar nada debajo de esta línea)
   ===================================================================== */

const portfolioGrid = document.getElementById("portfolioGrid");
const filterButtons = document.querySelectorAll(".filter-btn");
const contactModal = document.getElementById("contactModal");
const closeModalBtn = document.getElementById("closeModal");
const openContactBtns = document.querySelectorAll("[data-open-contact]");
const goToFooterLink = document.getElementById("goToFooter");
const menuToggle = document.getElementById("menuToggle");
const mobileNav = document.getElementById("mobileNav");
const toastEl = document.getElementById("toast");
const linkedinLink = document.getElementById("linkedinLink");
const currentYearEl = document.getElementById("currentYear");

let activeFilter = "todos";
let toastTimeout = null;

/**
 * Extrae el ID real de 11 caracteres de YouTube desde un ID directo o URL completa.
 * Devuelve null si aún es un placeholder.
 */
function extractYouTubeId(rawValue) {
  if (!rawValue || typeof rawValue !== "string") return null;
  const value = rawValue.trim();

  if (!value || value.startsWith("PEGA_AQUI")) {
    return null;
  }

  // Si el usuario pegó directamente el ID de 11 caracteres
  if (/^[a-zA-Z0-9_-]{11}$/.test(value)) {
    return value;
  }

  // Si pegó una URL completa (watch?v=, youtu.be/, shorts/, embed/)
  const patterns = [
    /(?:youtube\.com\/watch\?.*v=)([a-zA-Z0-9_-]{11})/,
    /(?:youtu\.be\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
  ];

  for (const regex of patterns) {
    const match = value.match(regex);
    if (match && match[1]) return match[1];
  }

  return null;
}

function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.hidden = false;

  if (toastTimeout) clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toastEl.hidden = true;
  }, 3000);
}

function createPlayIconSvg() {
  return `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <polygon points="6 4 20 12 6 20 6 4"></polygon>
    </svg>
  `;
}

function createVideoCard(item) {
  const ytId = extractYouTubeId(item.youtubeId);
  const article = document.createElement("article");
  article.className = "video-card";
  article.dataset.category = item.categoria;

  const media = document.createElement("div");
  media.className = "video-media";

  const formatBadge = document.createElement("span");
  formatBadge.className = "media-format-badge";
  formatBadge.textContent = item.formato;
  media.appendChild(formatBadge);

  if (ytId) {
    // Modo ligero: muestra miniatura y carga el iframe oficial al hacer clic
    const facadeBtn = document.createElement("button");
    facadeBtn.type = "button";
    facadeBtn.className = "yt-facade";
    facadeBtn.setAttribute("aria-label", `Reproducir video: ${item.titulo}`);

    const img = document.createElement("img");
    img.className = "yt-thumb";
    img.src = `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg`;
    img.alt = item.titulo;
    img.loading = "lazy";

    const playBtn = document.createElement("span");
    playBtn.className = "yt-play-btn";
    playBtn.innerHTML = createPlayIconSvg();

    facadeBtn.append(img, playBtn);

    facadeBtn.addEventListener("click", () => {
      const iframe = document.createElement("iframe");
      iframe.src = `https://www.youtube-nocookie.com/embed/${ytId}?autoplay=1&rel=0&modestbranding=1`;
      iframe.title = item.titulo;
      iframe.allow =
        "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      iframe.allowFullscreen = true;
      iframe.referrerPolicy = "strict-origin-when-cross-origin";

      media.innerHTML = "";
      media.appendChild(iframe);
    });

    media.appendChild(facadeBtn);
  } else if (item.localVideo) {
    // Video MP4 propio (ej. Motion Graphic Showcase 60 fps en ./assets/)
    const facadeBtn = document.createElement("button");
    facadeBtn.type = "button";
    facadeBtn.className = "yt-facade";
    facadeBtn.setAttribute("aria-label", `Reproducir video: ${item.titulo}`);

    if (item.poster) {
      const img = document.createElement("img");
      img.className = "yt-thumb";
      img.src = item.poster;
      img.alt = item.titulo;
      img.loading = "lazy";
      facadeBtn.appendChild(img);
    }

    const playBtn = document.createElement("span");
    playBtn.className = "yt-play-btn";
    playBtn.innerHTML = createPlayIconSvg();
    facadeBtn.appendChild(playBtn);

    facadeBtn.addEventListener("click", () => {
      const video = document.createElement("video");
      video.className = "local-video";
      video.src = item.localVideo;
      if (item.poster) video.poster = item.poster;
      video.controls = true;
      video.autoplay = true;
      video.playsInline = true;
      video.preload = "auto";

      media.innerHTML = "";
      media.appendChild(video);
      video.play().catch(() => {});
    });

    media.appendChild(facadeBtn);
  } else {
    // Placeholder limpio listo para recibir el ID de YouTube en app.js
    const placeholderBtn = document.createElement("button");
    placeholderBtn.type = "button";
    placeholderBtn.className = "video-placeholder";
    placeholderBtn.setAttribute("aria-label", `${item.titulo} — Pendiente de asignar ID de YouTube`);

    const playBtn = document.createElement("span");
    playBtn.className = "yt-play-btn";
    playBtn.innerHTML = createPlayIconSvg();

    const note = document.createElement("div");
    note.className = "placeholder-note";
    note.innerHTML = `
      <span class="placeholder-slot">${item.slot}</span>
      <span>Pega el ID de YouTube en app.js</span>
    `;

    placeholderBtn.append(playBtn, note);
    placeholderBtn.addEventListener("click", () => {
      showToast(`Reemplaza "${item.youtubeId}" en app.js con tu ID o enlace de YouTube.`);
    });

    media.appendChild(placeholderBtn);
  }

  const body = document.createElement("div");
  body.className = "video-body";

  const catTag = document.createElement("span");
  catTag.className = "video-category";
  catTag.textContent = item.categoriaLabel;

  const title = document.createElement("h3");
  title.className = "video-title";
  title.textContent = item.titulo;

  const result = document.createElement("p");
  result.className = "video-result";
  result.textContent = item.resultado;

  body.append(catTag, title, result);
  article.append(media, body);
  return article;
}

function updateCounts() {
  const counts = {
    todos: VIDEOS_PORTAFOLIO.length,
    "shorts-reels": 0,
    "youtube-gaming": 0,
    "ia-motion": 0,
  };

  VIDEOS_PORTAFOLIO.forEach((v) => {
    if (counts[v.categoria] !== undefined) {
      counts[v.categoria] += 1;
    }
  });

  document.querySelectorAll("[data-count]").forEach((el) => {
    const key = el.getAttribute("data-count");
    if (counts[key] !== undefined) {
      el.textContent = String(counts[key]);
    }
  });
}

function renderPortfolio(filter) {
  if (!portfolioGrid) return;
  portfolioGrid.innerHTML = "";

  const filtered =
    filter === "todos"
      ? VIDEOS_PORTAFOLIO
      : VIDEOS_PORTAFOLIO.filter((item) => item.categoria === filter);

  filtered.forEach((item, index) => {
    const card = createVideoCard(item);
    card.style.animationDelay = `${index * 45}ms`;
    portfolioGrid.appendChild(card);
  });
}

function initFilters() {
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextFilter = btn.dataset.filter || "todos";
      if (nextFilter === activeFilter) return;

      activeFilter = nextFilter;

      filterButtons.forEach((b) => {
        const isCurrent = b === btn;
        b.classList.toggle("is-active", isCurrent);
        b.setAttribute("aria-selected", String(isCurrent));
      });

      renderPortfolio(activeFilter);
    });
  });
}

function initContactModal() {
  if (!contactModal) return;

  const openModal = () => {
    contactModal.hidden = false;
    document.body.style.overflow = "hidden";
    closeModalBtn?.focus();
  };

  const closeModal = () => {
    contactModal.hidden = true;
    document.body.style.overflow = "";
  };

  openContactBtns.forEach((btn) => btn.addEventListener("click", openModal));
  closeModalBtn?.addEventListener("click", closeModal);
  goToFooterLink?.addEventListener("click", closeModal);

  contactModal.addEventListener("click", (event) => {
    if (event.target === contactModal) closeModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !contactModal.hidden) {
      closeModal();
    }
  });
}

function initMobileMenu() {
  if (!menuToggle || !mobileNav) return;

  const closeMenu = () => {
    menuToggle.setAttribute("aria-expanded", "false");
    mobileNav.hidden = true;
  };

  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    mobileNav.hidden = isExpanded;
  });

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });
}

function initCopyButtons() {
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.getAttribute("data-copy");
      if (!text) return;

      try {
        await navigator.clipboard.writeText(text);
        showToast(`Usuario de Discord copiado: ${text}`);
      } catch {
        showToast(`Discord: ${text}`);
      }
    });
  });
}

function initExternalLinks() {
  if (linkedinLink) {
    linkedinLink.href = LINKEDIN_URL;

    if (LINKEDIN_URL.includes("TU-USUARIO-LINKEDIN")) {
      linkedinLink.addEventListener("click", (event) => {
        event.preventDefault();
        showToast("Configura tu URL de LinkedIn en la línea 7 de app.js.");
      });
    }
  }

  if (currentYearEl) {
    currentYearEl.textContent = String(new Date().getFullYear());
  }
}

document.addEventListener("DOMContentLoaded", () => {
  updateCounts();
  renderPortfolio(activeFilter);
  initFilters();
  initContactModal();
  initMobileMenu();
  initCopyButtons();
  initExternalLinks();
});
