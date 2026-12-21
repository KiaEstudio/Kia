"use strict";

const whatsappNumber = "5581986394276";
const whatsappUrl = (message) => `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

// The mobile menu is part of the fixed header. It never changes body overflow.
const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

function closeMenu() {
  header.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Abrir menu");
}

menuToggle.addEventListener("click", () => {
  const opening = !header.classList.contains("is-open");
  header.classList.toggle("is-open", opening);
  menuToggle.setAttribute("aria-expanded", String(opening));
  menuToggle.setAttribute("aria-label", opening ? "Fechar menu" : "Abrir menu");
});
siteNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeMenu();
});
document.addEventListener("click", (event) => {
  if (header.classList.contains("is-open") && !header.contains(event.target)) closeMenu();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && header.classList.contains("is-open")) {
    closeMenu();
    menuToggle.focus({ preventScroll: true });
  }
});
window.matchMedia("(min-width: 1101px)").addEventListener("change", (event) => {
  if (event.matches) closeMenu();
});

// Keep the complete service content in HTML and make only the display interactive.
const tabs = [...document.querySelectorAll(".service-tab")];

function activateTab(tab, focus = false) {
  tabs.forEach((item) => {
    const active = item === tab;
    item.setAttribute("aria-selected", String(active));
    item.tabIndex = active ? 0 : -1;
    document.getElementById(item.getAttribute("aria-controls")).hidden = !active;
  });
  if (focus) {
    tab.focus({ preventScroll: true });
    tab.scrollIntoView({ block: "nearest", inline: "nearest" });
  }
}

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => activateTab(tab));
  tab.addEventListener("keydown", (event) => {
    const keys = ["ArrowRight", "ArrowLeft", "Home", "End"];
    if (!keys.includes(event.key)) return;
    event.preventDefault();
    const next = event.key === "Home" ? 0
      : event.key === "End" ? tabs.length - 1
      : (index + (event.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
    activateTab(tabs[next], true);
  });
});

// Individual service and package links work even if JavaScript is unavailable;
// JavaScript adds the selected subject to their WhatsApp message.
document.querySelectorAll("[data-wa-service]").forEach((link) => {
  link.href = whatsappUrl(`Olá, vim pelo site do Kia Estúdioo e gostaria de um orçamento para: ${link.dataset.waService}.`);
  link.target = "_blank";
  link.rel = "noopener noreferrer";
});
document.querySelectorAll("[data-wa-package]").forEach((link) => {
  link.href = whatsappUrl(`Olá, vim pelo site do Kia Estúdioo e gostaria de consultar a disponibilidade do pacote ${link.dataset.waPackage} para Pré-Wedding, Noivado ou Casamento.`);
  link.target = "_blank";
  link.rel = "noopener noreferrer";
});

// The overview shows one cover per populated folder. The URL hash identifies
// an open collection, so direct links and the browser Back button both work.
const filterButtons = [...document.querySelectorAll(".filter-button")];
const collectionLinks = [...document.querySelectorAll(".portfolio-collection")];
const collectionPanels = [...document.querySelectorAll(".collection-panel")];
const portfolioOverview = document.getElementById("portfolio-overview");
const portfolioSection = document.getElementById("portfolio");
const collectionEmpty = document.getElementById("collection-empty");
const portfolioCards = [...document.querySelectorAll(".collection-grid .portfolio-card:not(.portfolio-placeholder)")];
const videoDialog = document.getElementById("video-dialog");
const videoDialogPlayer = document.getElementById("video-dialog-player");
let previousVideoFocus = null;
const pageSize = 12;

function filterCollections(category) {
  let matches = 0;
  collectionLinks.forEach((link) => {
    link.hidden = category !== "all" && !link.dataset.category.split(/\s+/).includes(category);
    if (!link.hidden) matches += 1;
  });
  collectionEmpty.hidden = matches !== 0;
  filterButtons.forEach((button) => {
    const selected = button.dataset.filter === category;
    button.classList.toggle("is-active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
}

function showPhotos(panel, amount) {
  const photos = [...panel.querySelectorAll(".portfolio-card:not(.portfolio-placeholder)")];
  photos.forEach((photo, index) => { photo.hidden = index >= amount; });
  const shown = Math.min(amount, photos.length);
  panel.querySelector(".portfolio-count").textContent = photos.length ? `Mostrando ${shown} de ${photos.length} fotos` : "Projetos em breve.";
  panel.querySelector(".portfolio-more").hidden = shown >= photos.length;
  panel.dataset.visible = String(shown);
}

function routePortfolio(scroll = false) {
  const id = decodeURIComponent(window.location.hash.slice(1));
  const panelId = id === "colecao-aniversarios" ? "colecao-infantil-familia" : id;
  const activePanel = collectionPanels.find((panel) => panel.id === panelId);
  if (activePanel?.id !== "colecao-audiovisual" && videoDialog.open) videoDialog.close();
  portfolioOverview.hidden = Boolean(activePanel);
  collectionPanels.forEach((panel) => { panel.hidden = panel !== activePanel; });
  if (activePanel) {
    if (activePanel.querySelector(".portfolio-more")) showPhotos(activePanel, pageSize);
    activePanel.querySelector("h3").focus({ preventScroll: true });
  }
  if (scroll && (activePanel || id === "portfolio")) {
    requestAnimationFrame(() => portfolioSection.scrollIntoView({ block: "start" }));
  }
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => filterCollections(button.dataset.filter));
});
collectionPanels.forEach((panel) => {
  const moreButton = panel.querySelector(".portfolio-more");
  if (moreButton) moreButton.addEventListener("click", () => {
    showPhotos(panel, Number(panel.dataset.visible) + pageSize);
  });
});
window.addEventListener("hashchange", () => routePortfolio(true));
filterCollections("all");
routePortfolio(window.location.hash.startsWith("#colecao-"));

document.querySelectorAll(".video-preview").forEach((button) => {
  button.addEventListener("click", () => {
    previousVideoFocus = button;
    const player = document.createElement("iframe");
    player.src = button.dataset.videoSrc;
    player.title = button.dataset.videoTitle;
    player.allow = "autoplay; fullscreen";
    player.allowFullscreen = true;
    videoDialogPlayer.classList.toggle("is-vertical", button.dataset.videoOrientation === "vertical");
    videoDialogPlayer.replaceChildren(player);
    document.getElementById("video-dialog-title").textContent = button.dataset.videoTitle;
    videoDialog.showModal();
    document.body.classList.add("has-dialog");
  });
});
videoDialog.querySelector(".video-dialog-close").addEventListener("click", () => videoDialog.close());
videoDialog.addEventListener("click", (event) => { if (event.target === videoDialog) videoDialog.close(); });
videoDialog.addEventListener("close", () => {
  videoDialogPlayer.replaceChildren();
  document.body.classList.remove("has-dialog");
  previousVideoFocus?.focus();
});

// A native dialog provides Escape and keyboard focus handling. One close
// handler owns the body lock cleanup for button, backdrop, and Escape alike.
const lightbox = document.getElementById("portfolio-lightbox");
const lightboxImage = document.getElementById("lightbox-image");
let previousFocus = null;

portfolioCards.forEach((card) => {
  card.addEventListener("click", () => {
    const sourceImage = card.querySelector("img");
    if (typeof lightbox.showModal !== "function") {
      window.open(sourceImage.src, "_blank", "noopener,noreferrer");
      return;
    }
    previousFocus = card;
    lightboxImage.src = sourceImage.currentSrc || sourceImage.src;
    lightboxImage.alt = sourceImage.alt;
    document.getElementById("lightbox-title").textContent = card.dataset.title;
    document.getElementById("lightbox-caption").textContent = card.dataset.caption;
    lightbox.showModal();
    document.body.classList.add("has-dialog");
    lightbox.querySelector(".lightbox-close").focus({ preventScroll: true });
  });
});

lightbox.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});
lightbox.addEventListener("close", () => {
  document.body.classList.remove("has-dialog");
  lightboxImage.removeAttribute("src");
  if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true });
  previousFocus = null;
});

// The form sends no data to a server; it prepares a message in WhatsApp.
document.getElementById("contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const message = [
    "Olá, vim pelo site do Kia Estúdioo e gostaria de um orçamento!",
    `Nome: ${String(data.get("nome")).trim()}`,
    `Serviço de interesse: ${String(data.get("servico")).trim()}`,
    `Mensagem: ${String(data.get("mensagem")).trim()}`
  ].join("\n");
  const link = document.createElement("a");
  link.href = whatsappUrl(message);
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  document.body.append(link);
  link.click();
  link.remove();
});

// Elements remain visible without JavaScript and if observation is unsupported.
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: "0px 0px -20px 0px" });
  document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));
}

